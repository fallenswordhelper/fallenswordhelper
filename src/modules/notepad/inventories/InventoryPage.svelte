<script>
  import { onMount } from 'svelte';
  import { SvelteSet } from 'svelte/reactivity';
  import sendEvent from '../../analytics/sendEvent';
  import confirm from '../../modal/confirm.svelte';
  import devStdOut from '../../support/devStdOut';
  import addCommas from '../../system/addCommas';
  import { plans } from './actions';
  import { sortItems } from './columns';
  import FilterButtons from './FilterButtons.svelte';
  import filterItems from './filterItems';
  import ItemTable from './ItemTable.svelte';
  import makeItem from './makeItem';
  import {
    allChecked,
    defaultChecked,
    defaultMax,
    defaultMin,
    loadOptions,
    noneChecked,
    saveOptions,
  } from './options';
  import plural from './plural';
  import toText from './toText';

  let { page } = $props();

  let options = $state.raw(null);
  let items = $state.raw([]);
  // What the table shows. Changed items stay in it until the next search,
  // filter or sort, so that rows don't move while someone is clicking.
  let shown = $state.raw([]);
  let loading = $state(true);
  let problem = $state('');
  let status = $state('');
  let folders = $state.raw([]); // Only for the player's own items
  let may = $state.raw({});
  let bulk = $state(null);
  let pending = $state(0);
  let howMany = $state(null); // An empty box means all of them
  let searchBox = $state();
  let table = $state();

  const busy = new SvelteSet();
  let ctx;
  let queue = Promise.resolve();
  let stale = false; // The game changed something it didn't tell us about
  let actions = 0;

  const limit = $derived(howMany ? Math.ceil(howMany) : Infinity);
  const pick = (test) => shown.filter(test).slice(0, limit);
  const allowed = (list) => list.filter((x) => !x.may || may[x.may]);
  const bulkButtons = $derived(
    allowed(page.bulk).map((x) => ({ ...x, targets: pick(x.can) })),
  );
  const cells = $derived(allowed(page.cells));

  const track = (event) => sendEvent(page.title, event);

  function clearMessage() {
    problem = '';
    status = '';
  }

  function show() {
    shown = sortItems(filterItems(items, options), options.sort);
  }

  function change(event, values) {
    clearMessage();
    track(event);
    options = { ...options, ...values };
    saveOptions(page.storeKey, options);
    show();
    table?.toTop();
  }

  async function load() {
    loading = true;
    clearMessage();
    try {
      ({ ctx, items } = await page.load());
      folders = ctx.folders ?? [];
      stale = false;
      show();
    } catch (e) {
      devStdOut(e);
      problem = "Couldn't load the inventory.";
    }
    loading = false;
  }

  onMount(async () => {
    options = await loadOptions(page.storeKey);
    await load();
    if (ctx) may = await page.getMay(ctx.me);
  });

  function patch(changes) {
    const updates = new Map(changes.map(([{ key }, values]) => [key, values]));
    const update = (item) => {
      if (!updates.has(item.key)) return [item];
      const values = updates.get(item.key);
      if (!values) return [];
      const changed = makeItem(ctx, { ...item, ...values });
      return page.belongs(changed) ? [changed] : [];
    };
    items = items.flatMap(update);
    shown = shown.flatMap(update);
  }

  async function catchUp() {
    const started = actions;
    try {
      const fresh = await page.load();
      // Someone clicked meanwhile, so this may be out of date already
      if (started !== actions || loading) return;
      stale = false;
      const byId = new Map(fresh.items.map((item) => [item.inv_id, item]));
      const update = (item) => {
        const now = byId.get(item.inv_id);
        return now ? [{ ...now, key: item.key }] : [];
      };
      const known = new Set(items.map(({ inv_id: id }) => id));
      items = [
        ...items.flatMap(update),
        ...fresh.items.filter(({ inv_id: id }) => !known.has(id)),
      ];
      shown = shown.flatMap(update);
    } catch (e) {
      devStdOut(e); // The next action or refresh will try again
    }
  }

  function settle() {
    pending -= 1;
    if (stale && !pending) void catchUp(); // skipcq: JS-0098
  }

  async function runSteps(steps) {
    for (const { fn, items: batch } of steps) {
      if (bulk?.stopping) return;
      // One at a time, as each one can change the backpack
      const result = await fn(ctx, batch);
      patch(result.changes);
      if (result.reload) stale = true;
      batch.forEach(({ key }) => busy.delete(key));
      if (result.error) {
        stale = true; // Most likely someone else moved it first
        problem = `${batch.length === 1 ? `${batch[0].item_name}: ` : ''}${result.error}`;
        return;
      }
      if (bulk) bulk.done += batch.length;
    }
  }

  // extra: what else the action needs, such as which folder
  function enqueue(kind, targets, extra) {
    pending += 1;
    actions += 1;
    clearMessage();
    const keys = new Set(targets.map(({ key }) => key));
    keys.forEach((key) => busy.add(key));
    queue = queue.then(async () => {
      try {
        // Looked up now, as an earlier action may have changed them
        const current = items.filter(({ key }) => keys.has(key));
        await runSteps(plans[kind](current, extra));
      } catch (e) {
        devStdOut(e);
        stale = true;
        problem = 'The game did not reply. Refresh to see what changed.';
      }
      keys.forEach((key) => busy.delete(key));
      settle();
    });
    return queue;
  }

  async function putQuestion(kind, targets, extra) {
    try {
      const question = await page.questions[kind](targets, extra);
      if (question.problem) problem = question.problem;
      else if (await confirm(question.text)) return question.items;
    } catch (e) {
      devStdOut(e);
      problem = 'The game did not reply.';
    }
    return [];
  }

  // Resolves to the items the player agreed to.
  // Nothing else can start while they are being asked.
  async function ask(kind, targets, extra) {
    clearMessage();
    pending += 1;
    targets.forEach(({ key }) => busy.add(key));
    const agreed = await putQuestion(kind, targets, extra);
    targets.forEach(({ key }) => busy.delete(key));
    settle();
    return agreed;
  }

  async function act(kind, item, extra) {
    clearMessage();
    if (page.askFirst.includes(kind)) {
      const agreed = await ask(kind, [item], extra);
      if (!agreed.length) return;
    }
    track(kind);
    await enqueue(kind, [item], extra);
  }

  async function actOnAll({ event, extra, kind, targets: offered }) {
    const targets = await ask(kind, offered, extra);
    if (!targets.length) return;
    track(event ?? `${kind} all`);
    bulk = { done: 0, stopping: false, total: targets.length };
    await enqueue(kind, targets, extra);
    const { done, total } = bulk;
    bulk = null;
    status =
      done === total
        ? `Done: ${plural(done, 'item')}.`
        : `Stopped after ${addCommas(done)} of ${plural(total, 'item')}.`;
  }

  async function allToFolder({ currentTarget: select }) {
    const folder = folders.find(({ id }) => id === Number(select.value));
    select.value = '';
    const targets = pick(
      (item) => !item.equipped && item.folder_id !== folder.id,
    );
    if (targets.length) {
      await actOnAll({ extra: folder, kind: 'folder', targets });
    } else {
      clearMessage();
      problem = `There is nothing here to move to ${folder.name}.`;
    }
  }

  async function copyShown() {
    clearMessage();
    track('Copy all shown');
    const count = shown.length;
    try {
      await navigator.clipboard.writeText(toText(shown));
      status = `Copied ${plural(count, 'item')}.`;
    } catch (e) {
      devStdOut(e);
      problem = "Couldn't copy to the clipboard.";
    }
  }

  // Stepping down from 1 empties the box, which means all
  function setHowMany({ currentTarget: box }) {
    howMany = box.valueAsNumber > 0 ? box.valueAsNumber : null;
    if (!howMany) box.value = '';
  }

  function sortBy({ desc = false, key }) {
    const { sort } = options;
    const reverse = key === sort.key ? !sort.reverse : desc;
    change('sort', { sort: { key, reverse } });
  }

  const setChecked = (event, checkedElements) =>
    change(event, { checkedElements });
</script>

{#snippet bulkButton(button)}
  <button
    class="custombutton"
    disabled={!button.targets.length || pending || loading}
    onclick={() => actOnAll(button)}
    type="button"
  >
    {button.label} ({addCommas(button.targets.length)})
  </button>
{/snippet}

<div class="container">
  <div class="title">
    <h2>{page.title}</h2>
    <span class="count">
      {#if items.length}
        {addCommas(shown.length)} of {addCommas(items.length)} items
      {/if}
    </span>
    <button
      class="link"
      disabled={!shown.length || loading}
      onclick={copyShown}
      type="button"
    >
      Copy all shown
    </button>
    <button
      class="link"
      disabled={loading || pending}
      onclick={() => {
        track('Refresh');
        void load(); // skipcq: JS-0098
      }}
      type="button"
    >
      Refresh
    </button>
  </div>
  {#if options}
    <div class="row">
      <div class="search">
        <input
          aria-label="Search"
          bind:this={searchBox}
          oninput={(e) => change('Search', { search: e.currentTarget.value })}
          placeholder={page.searchHint}
          type="search"
          value={options.search}
        />
        {#if options.search}
          <button
            aria-label="Clear search"
            class="clear"
            onclick={() => {
              change('Clear search', { search: '' });
              searchBox.focus();
            }}
            title="Clear search"
            type="button"
          >
            &#x2715;
          </button>
        {/if}
      </div>
      <label>
        Level
        <input
          min="0"
          oninput={(e) =>
            change('Levels', {
              fshMinLvl: e.currentTarget.valueAsNumber || null,
            })}
          type="number"
          value={options.fshMinLvl}
        />
      </label>
      <label>
        to
        <input
          min="0"
          oninput={(e) =>
            change('Levels', {
              fshMaxLvl: e.currentTarget.valueAsNumber || null,
            })}
          type="number"
          value={options.fshMaxLvl}
        />
      </label>
      <button
        class="link"
        onclick={() =>
          change('Reset levels', {
            fshMaxLvl: defaultMax,
            fshMinLvl: defaultMin,
          })}
        type="button"
      >
        Reset levels
      </button>
    </div>
    <FilterButtons
      checked={options.checkedElements}
      onchange={(checked) => setChecked('Filter', checked)}
    />
    <div class="row">
      <button
        class="link"
        onclick={() => setChecked('Select All', allChecked())}
        type="button"
      >
        Select all
      </button>
      <button
        class="link"
        onclick={() =>
          setChecked('Select None', noneChecked(options.checkedElements))}
        type="button"
      >
        Select none
      </button>
      <button
        class="link"
        onclick={() => setChecked('Defaults', defaultChecked())}
        type="button"
      >
        Defaults
      </button>
    </div>
    <div class="row bulk">
      {#if bulk}
        <span class="progress">
          {addCommas(bulk.done)} of {addCommas(bulk.total)} done
        </span>
        <button
          class="custombutton"
          disabled={bulk.stopping}
          onclick={() => {
            track('Stop');
            bulk.stopping = true;
          }}
          type="button"
        >
          {bulk.stopping ? 'Stopping...' : 'Stop'}
        </button>
      {:else}
        <label>
          First
          <input
            min="0"
            onchange={() => track('How many')}
            oninput={setHowMany}
            placeholder="all"
            type="number"
            value={howMany}
          />
          shown:
        </label>
        {#each bulkButtons as button (button.kind)}
          {@render bulkButton(button)}
        {/each}
        {#if folders.length}
          <select
            aria-label="Move all shown to a folder"
            disabled={!shown.length || pending || loading}
            onchange={allToFolder}
          >
            <option value="">To folder...</option>
            {#each folders as { id, name } (id)}
              <option value={id}>{name}</option>
            {/each}
          </select>
        {/if}
        {#if page.bulkAll}
          <span class="repair">
            {@render bulkButton({
              ...page.bulkAll,
              event: page.bulkAll.label,
              targets: items.filter(page.bulkAll.can),
            })}
          </span>
        {/if}
      {/if}
    </div>
    <div class="message" role="status">
      {#if problem}
        <span class="fshRed">{problem}</span>
      {/if}
      {status}
    </div>
    <div class={['table', { loading }]}>
      {#if loading}
        <div class="loading-box" role="status">
          <div class="fshSpinner fshSpinner64"></div>
          {page.loadingText}
        </div>
      {/if}
      <ItemTable
        bind:this={table}
        {busy}
        {cells}
        disabled={Boolean(bulk) || loading}
        {folders}
        items={shown}
        {may}
        onact={act}
        onset={(name) => change('Set', { search: `"${name}"` })}
        onsort={sortBy}
        sort={options.sort}
        title={page.title}
      />
    </div>
  {/if}
</div>

<style>
  .container {
    color: #222;
    color-scheme: light;
    display: flex;
    flex-direction: column;
    font-size: 11px;
    gap: 6px;
    text-align: left;
  }
  .title,
  .row {
    align-items: center;
    display: flex;
    gap: 8px;
  }
  h2 {
    font-size: 14px;
    margin: 0;
  }
  .count {
    flex: 1;
  }
  .search {
    flex: 1;
    position: relative;
  }
  .search input {
    box-sizing: border-box;
    padding-right: 22px;
    width: 100%;
  }
  /* Only some browsers have their own clear button */
  .search input::-webkit-search-cancel-button {
    display: none;
  }
  .clear {
    background: none;
    border: 0;
    bottom: 0;
    color: #555;
    cursor: pointer;
    padding: 0;
    position: absolute;
    right: 0;
    top: 0;
    width: 22px;
  }
  .clear:hover {
    color: #c00;
  }
  input,
  select {
    font: inherit;
  }
  input[type='number'] {
    width: 52px;
  }
  button {
    font-family: inherit;
    font-size: inherit;
  }
  .link {
    background: none;
    border: 0;
    color: #00c;
    cursor: pointer;
    padding: 0;
    text-decoration: underline;
  }
  .link:disabled {
    color: #777;
    cursor: default;
  }
  .bulk {
    min-height: 24px;
  }
  .repair {
    margin-left: auto;
  }
  .progress {
    font-weight: bold;
  }
  .message {
    min-height: 14px;
  }
  .table {
    position: relative;
  }
  .loading > :global(.viewport) {
    opacity: 0.3;
  }
  .loading-box {
    background-color: #f4ead2;
    border: 2px solid #8b7a55;
    border-radius: 6px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.5);
    font-size: 16px;
    font-weight: bold;
    left: 50%;
    padding: 16px 32px;
    position: absolute;
    text-align: center;
    top: 80px;
    transform: translateX(-50%);
    white-space: nowrap;
    z-index: 2;
  }
  .loading-box .fshSpinner {
    height: 64px;
    margin-bottom: 12px;
    position: relative;
  }
</style>
