<script>
  import { untrack } from 'svelte';
  import sendEvent from '../../analytics/sendEvent';
  import splitTime from '../../common/splitTime';
  import toLowerCase from '../../common/toLowerCase';
  import { defSubcmd, guideUrl, guildViewUrl } from '../../support/constants';
  import devStdOut from '../../support/devStdOut';
  import { get, set } from '../../system/idb';
  import padZ from '../../system/padZ';
  import {
    defaultSort,
    givesStamGain,
    guildColumn,
    levelColumn,
    nameColumn,
    positionColumn,
    sortRelics,
    statColumns,
    timeColumn,
  } from './columns';
  import loadRelics from './loadRelics';

  let { visible } = $props();

  const storeKey = 'fsh_relicList';

  let relics = $state.raw([]);
  let loading = $state(false);
  let problem = $state('');
  let search = $state('');
  // null until the saved ones have loaded
  let options = $state.raw(null);

  const hasLevels = $derived(relics.some(levelColumn.value));

  const matches = ({ guild, name }, text) =>
    toLowerCase(name).includes(text) ||
    toLowerCase(guild?.name ?? '').includes(text);

  let shown = $derived.by(() => {
    if (!options) return [];
    const { sort, stamGainOnly, unheldOnly } = options;
    const text = toLowerCase(search.trim());
    return sortRelics(
      relics.filter(
        (relic) =>
          (!stamGainOnly || givesStamGain(relic)) &&
          (!unheldOnly || !relic.guild) &&
          matches(relic, text),
      ),
      sort,
    );
  });

  const track = (event) => sendEvent('Relic List', event);

  async function loadOptions() {
    options = {
      sort: defaultSort,
      stamGainOnly: true,
      unheldOnly: false,
      ...(await get(storeKey)),
    };
  }

  function change(event, values) {
    track(event);
    options = { ...options, ...values };
    void set(storeKey, options); // skipcq: JS-0098
  }

  async function load() {
    if (loading) return;
    loading = true;
    problem = '';
    if (!options) await loadOptions();
    try {
      relics = await loadRelics();
    } catch (e) {
      devStdOut(e);
      problem = "Couldn't load the relics.";
    }
    loading = false;
  }

  $effect(() => {
    // Untracked, or it would load again each time loading changes
    if (visible) void untrack(load); // skipcq: JS-0098
  });

  function refresh() {
    track('refresh');
    void load(); // skipcq: JS-0098
  }

  function sortBy({ desc = false, key, title, event = title }) {
    const { sort } = options;
    const reverse = key === sort.key ? !sort.reverse : desc;
    change(`sort by ${toLowerCase(event)}`, { sort: { key, reverse } });
  }

  function arrow({ key }) {
    if (key !== options?.sort.key) return '';
    return options.sort.reverse ? '\u25BC' : '\u25B2';
  }

  function heldFor({ guild, time }) {
    if (!guild) return '';
    const [day, hour, min] = splitTime(time);
    return `${day}d ${padZ(hour)}h ${padZ(min)}m`;
  }
</script>

{#snippet heading(column)}
  <th class={column.key} title={column.tip}>
    <button
      class="sort"
      disabled={!options}
      onclick={() => sortBy(column)}
      type="button"
    >
      {column.title}<span class="arrow">{arrow(column)}</span>
    </button>
  </th>
{/snippet}

<div class="relics">
  <div class="controls">
    <input
      aria-label="Search"
      onchange={() => track('search')}
      placeholder="Relic or guild name"
      type="search"
      bind:value={search}
    />
    <label>
      <input
        checked={options?.stamGainOnly}
        disabled={!options}
        onchange={(e) =>
          change('stam gain only', { stamGainOnly: e.currentTarget.checked })}
        type="checkbox"
      />
      Stamina gain only
    </label>
    <label>
      <input
        checked={options?.unheldOnly}
        disabled={!options}
        onchange={(e) =>
          change('unheld only', { unheldOnly: e.currentTarget.checked })}
        type="checkbox"
      />
      Unheld only
    </label>
    <span class="status" role="status">
      {#if problem}
        <span class="fshRed">{problem}</span>
      {:else if relics.length}
        {shown.length} of {relics.length} relics
      {/if}
    </span>
    <button
      class="custombutton"
      disabled={loading}
      onclick={refresh}
      type="button"
    >
      Refresh
    </button>
  </div>
  <div class="box">
    {#if loading}
      <div class="loading-box" role="status">
        <div class="fshSpinner fshSpinner64"></div>
        Loading relics...
      </div>
    {/if}
    <div class={['list', { loading }]}>
      <table>
        <thead>
          <tr>
            {@render heading(positionColumn)}
            {#if hasLevels}{@render heading(levelColumn)}{/if}
            {@render heading(nameColumn)}
            {@render heading(guildColumn)}
            {#each statColumns as column (column.key)}
              {@render heading(column)}
            {/each}
            {@render heading(timeColumn)}
          </tr>
        </thead>
        <tbody>
          {#each shown as relic (relic.id)}
            <tr>
              <td class="num">{relic.position}</td>
              {#if hasLevels}<td class="num">
                  {levelColumn.value(relic)}
                </td>{/if}
              <td>
                <a
                  href="{guideUrl}relics{defSubcmd}view&relic_id={relic.id}"
                  onclick={() => track('view relic on UFSG')}
                  target="_blank"
                >
                  {relic.name}
                </a>
              </td>
              <td>
                {#if relic.guild}
                  <a
                    href="{guildViewUrl}{relic.guild.id}"
                    onclick={() => track('view guild')}
                  >
                    {relic.guild.name}
                  </a>
                {/if}
              </td>
              {#each statColumns as column (column.key)}
                <td class="num">{column.text(relic)}</td>
              {/each}
              <td class="num">{heldFor(relic)}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  </div>
</div>

<style>
  .relics {
    color: #222;
    color-scheme: light;
    font-size: 12px;
    text-align: left;
    width: 870px;
  }
  .controls {
    align-items: center;
    display: flex;
    gap: 10px;
    padding: 2px 4px 6px;
  }
  .controls label {
    align-items: center;
    display: flex;
    gap: 3px;
  }
  .controls input[type='checkbox'] {
    margin: 0;
  }
  .controls input[type='search'] {
    font: inherit;
    width: 170px;
  }
  .status {
    flex: 1;
    text-align: right;
  }
  .box {
    position: relative;
  }
  /* A set height, so the window doesn't jump when the list changes */
  .list {
    height: calc(100vh - 12em);
    overflow-y: scroll;
  }
  .loading {
    opacity: 0.3;
  }
  table {
    border-collapse: collapse;
    table-layout: fixed;
    width: 100%;
  }
  thead {
    background-color: #d9c9a0;
    position: sticky;
    top: 0;
  }
  th,
  td {
    padding: 4px 10px 4px 2px; /* Room for the arrow */
  }
  th {
    text-align: right;
    vertical-align: bottom;
    width: 32px;
  }
  th.level {
    width: 38px;
  }
  th.name,
  th.guild {
    text-align: left;
    width: auto;
  }
  th.time {
    width: 80px;
  }
  .num {
    text-align: right;
    white-space: nowrap;
  }
  tbody tr {
    border-bottom: 1px solid rgba(0, 0, 0, 0.25);
  }
  tbody tr:hover {
    background-color: rgba(255, 255, 255, 0.35);
  }
  a {
    color: #383838;
  }
  .sort {
    background: none;
    border: 0;
    color: inherit;
    cursor: pointer;
    font: inherit;
    font-weight: bold;
    padding: 0;
    position: relative;
    text-align: inherit;
    text-decoration: underline;
  }
  .arrow {
    bottom: 2px;
    font-size: 7px;
    left: calc(100% + 1px);
    position: absolute;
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
