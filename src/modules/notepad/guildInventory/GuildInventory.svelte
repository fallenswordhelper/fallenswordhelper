<script>
  import { onMount } from 'svelte';
  import { SvelteSet } from 'svelte/reactivity';
  import sendEvent from '../../analytics/sendEvent';
  import confirm from '../../modal/confirm.svelte';
  import devStdOut from '../../support/devStdOut';
  import addCommas from '../../system/addCommas';
  import {
    canBeUntagged,
    canGoToBp,
    canGoToGs,
    needsRepair,
    plans,
  } from './actions';
  import { sortItems } from './columns';
  import confirmText, { tagText } from './confirmText';
  import FilterButtons from './FilterButtons.svelte';
  import filterItems from './filterItems';
  import ItemTable from './ItemTable.svelte';
  import loadItems from './loadItems';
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
  import tagPermissions from './tagPermissions';
  import tagPrice from './tagPrice';

  let { showOld } = $props();

  let options = $state.raw(null);
  let items = $state.raw([]);
  // What the table shows. Changed items stay in it until the next search,
  // filter or sort, so that rows don't move while someone is clicking.
  let shown = $state.raw([]);
  let loading = $state(true);
  let problem = $state('');
  let status = $state('');
  let mayTag = $state(false);
  let mayUntag = $state(false);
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

  const limit = $derived(howMany > 0 ? Math.ceil(howMany) : Infinity);
  // The first ones in the list that the button can act on
  const pick = (test) => shown.filter(test).slice(0, limit);
  const forBp = $derived(pick(canGoToBp));
  const forGs = $derived(pick(canGoToGs));
  const forUntag = $derived(mayUntag ? pick(canBeUntagged) : []);
  const forRepair = $derived(items.filter(needsRepair));

  function clearMessage() {
    problem = '';
    status = '';
  }

  function show() {
    shown = sortItems(filterItems(items, options), options.sort);
  }

  function change(event, values) {
    clearMessage();
    sendEvent('Guild Inventory', event);
    options = { ...options, ...values };
    saveOptions(options);
    show();
    table?.toTop();
  }

  async function load() {
    loading = true;
    clearMessage();
    try {
      ({ ctx, items } = await loadItems());
      stale = false;
      show();
    } catch (e) {
      devStdOut(e);
      problem = "Couldn't load the inventory.";
    }
    loading = false;
  }

  onMount(async () => {
    options = await loadOptions();
    await load();
    if (ctx) ({ mayTag, mayUntag } = await tagPermissions(ctx.me));
  });

  function patch(changes) {
    const updates = new Map(changes.map(([{ key }, values]) => [key, values]));
    const update = (item) => {
      if (!updates.has(item.key)) return [item];
      const values = updates.get(item.key);
      return values ? [makeItem(ctx, { ...item, ...values })] : [];
    };
    items = items.flatMap(update);
    shown = shown.flatMap(update);
  }

  // Catches up without moving any rows
  async function catchUp() {
    const started = actions;
    try {
      const fresh = await loadItems();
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

  function enqueue(kind, targets) {
    pending += 1;
    actions += 1;
    clearMessage();
    const keys = new Set(targets.map(({ key }) => key));
    keys.forEach((key) => busy.add(key));
    queue = queue.then(async () => {
      try {
        // Looked up now, as an earlier action may have changed them
        await runSteps(plans[kind](items.filter(({ key }) => keys.has(key))));
      } catch (e) {
        devStdOut(e);
        stale = true;
        problem = 'The game did not reply. Refresh to see what changed.';
      }
      keys.forEach((key) => busy.delete(key));
      pending -= 1;
      if (stale && !pending) void catchUp(); // skipcq: JS-0098
    });
    return queue;
  }

  async function askToTag(item) {
    busy.add(item.key);
    const price = await tagPrice(item.inv_id).catch(devStdOut);
    busy.delete(item.key);
    if (price === undefined) {
      problem = `${item.item_name}: the game has no tagging price for this item.`;
      return false;
    }
    return confirm(tagText(item, price));
  }

  const questions = {
    tag: askToTag,
    untag: (item) => confirm(confirmText('untag', [item])),
  };

  async function act(kind, item) {
    clearMessage();
    if (questions[kind] && !(await questions[kind](item))) return;
    sendEvent('Guild Inventory', kind);
    await enqueue(kind, [item]);
  }

  async function actOnAll(kind, targets, event = `${kind} all`) {
    if (!(await confirm(confirmText(kind, targets)))) return;
    sendEvent('Guild Inventory', event);
    bulk = { done: 0, stopping: false, total: targets.length };
    await enqueue(kind, targets);
    const { done, total } = bulk;
    bulk = null;
    status =
      done === total
        ? `Done: ${plural(done, 'item')}.`
        : `Stopped after ${addCommas(done)} of ${plural(total, 'item')}.`;
  }

  function sortBy({ desc = false, key }) {
    const { sort } = options;
    const reverse = key === sort.key ? !sort.reverse : desc;
    change('sort', { sort: { key, reverse } });
  }

  const setChecked = (event, checkedElements) =>
    change(event, { checkedElements });
</script>

{#snippet bulkButton(label, kind, targets, event)}
  <button
    class="custombutton"
    disabled={!targets.length || pending || loading}
    onclick={() => actOnAll(kind, targets, event)}
    type="button"
  >
    {label} ({addCommas(targets.length)})
  </button>
{/snippet}

<div class="container">
  <div class="title">
    <h2>Guild Inventory <sup class="fshRed">beta</sup></h2>
    <span class="count">
      {#if items.length}
        {addCommas(shown.length)} of {addCommas(items.length)} items
      {/if}
    </span>
    <button
      class="link"
      disabled={loading || pending}
      onclick={() => {
        sendEvent('Guild Inventory', 'Refresh');
        void load(); // skipcq: JS-0098
      }}
      type="button"
    >
      Refresh
    </button>
    <button class="link" disabled={pending} onclick={showOld} type="button">
      Old version
    </button>
  </div>
  {#if options}
    <div class="row">
      <div class="search">
        <input
          aria-label="Search"
          bind:this={searchBox}
          oninput={(e) => change('Search', { search: e.currentTarget.value })}
          placeholder="Search name, set, member, type..."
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
            sendEvent('Guild Inventory', 'Stop');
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
            bind:value={howMany}
            min="1"
            onchange={() => sendEvent('Guild Inventory', 'How many')}
            placeholder="all"
            type="number"
          />
          shown:
        </label>
        {@render bulkButton('To BP', 'bp', forBp)}
        {@render bulkButton('To GS', 'gs', forGs)}
        {#if mayUntag}
          {@render bulkButton('Untag', 'untag', forUntag)}
        {/if}
        <span class="repair">
          {@render bulkButton('Take to repair', 'bp', forRepair, 'Repair')}
        </span>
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
          Loading guild items...
        </div>
      {/if}
      <ItemTable
        bind:this={table}
        {busy}
        disabled={Boolean(bulk) || loading}
        items={shown}
        {mayTag}
        {mayUntag}
        onact={act}
        onset={(name) => change('Set', { search: `"${name}"` })}
        onsort={sortBy}
        sort={options.sort}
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
  input {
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
