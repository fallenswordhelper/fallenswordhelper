<script>
  import { untrack } from 'svelte';
  import sendEvent from '../../analytics/sendEvent';
  import alpha from '../../common/alpha';
  import currentGuildId from '../../common/currentGuildId';
  import {
    getLowerPvpLevel,
    getUpperPvpLevel,
  } from '../../common/levelHighlight';
  import { guildViewUrl, playerIdUrl } from '../../support/constants';
  import defaults from '../../support/dataObj.json';
  import addCommas from '../../system/addCommas';
  import getValue from '../../system/getValue';
  import setValue from '../../system/setValue';
  import { cdn } from '../../system/system';
  import getOnlinePlayers from './getOnlinePlayers';

  let { visible } = $props();

  // The first click on a heading sorts this way round. desc: high to low
  const columns = [
    { compare: (a, b) => alpha(a.name, b.name), key: 'name', title: 'Name' },
    {
      compare: (a, b) => b.level - a.level,
      desc: true,
      key: 'level',
      title: 'Level',
    },
    {
      compare: (a, b) => a.idle - b.idle,
      key: 'idle',
      title: 'Last Seen',
    },
  ];

  let players = $state.raw([]);
  let status = $state('');
  let loading = $state(false);
  let minLvl = $state(getValue('onlinePlayerMinLvl'));
  let maxLvl = $state(getValue('onlinePlayerMaxLvl'));
  let sort = $state.raw({ key: 'idle', reverse: false });

  const highlight = getValue('highlightPlayersNearMyLvl');

  // An empty box is null, which means no limit
  let shown = $derived.by(() => {
    const { compare } = columns.find(({ key }) => key === sort.key);
    const dir = sort.reverse ? -1 : 1;
    return players
      .filter(
        ({ level }) =>
          level >= (minLvl ?? 0) && level <= (maxLvl ?? Number.MAX_VALUE),
      )
      .sort((a, b) => dir * compare(a, b) || alpha(a.name, b.name));
  });

  async function load() {
    if (loading) return;
    loading = true;
    status = 'Loading...';
    try {
      players = await getOnlinePlayers();
      status = '';
    } catch {
      status = "Couldn't load the online players.";
    }
    loading = false;
  }

  $effect(() => {
    // Untracked, or it would load again each time loading changes
    if (visible) void untrack(load); // skipcq: JS-0098
  });

  function refresh() {
    sendEvent('OnlinePlayers', 'refreshEvt');
    void load(); // skipcq: JS-0098
  }

  function saveLevels() {
    sendEvent('OnlinePlayers', 'changeLvl');
    setValue('onlinePlayerMinLvl', minLvl ?? defaults.onlinePlayerMinLvl);
    setValue('onlinePlayerMaxLvl', maxLvl ?? defaults.onlinePlayerMaxLvl);
  }

  function reset() {
    sendEvent('OnlinePlayers', 'resetEvt');
    minLvl = defaults.onlinePlayerMinLvl;
    maxLvl = defaults.onlinePlayerMaxLvl;
    setValue('onlinePlayerMinLvl', minLvl);
    setValue('onlinePlayerMaxLvl', maxLvl);
  }

  function sortBy(key) {
    sendEvent('OnlinePlayers', 'sorting');
    sort = { key, reverse: key === sort.key && !sort.reverse };
  }

  function arrow({ desc = false, key }) {
    if (key !== sort.key) return '';
    return desc === sort.reverse ? '\u25B2' : '\u25BC';
  }

  const nearMyLevel = ({ guildId, level }) =>
    highlight &&
    guildId !== currentGuildId() &&
    level >= getLowerPvpLevel() &&
    level <= getUpperPvpLevel();

  function lastSeen(idle) {
    const minutes = Math.floor(idle / 60);
    if (minutes < 1) return '< 1m';
    if (minutes < 60) return `${minutes}m`;
    return `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
  }
</script>

<div class="controls">
  <span class="status" role="status">
    {#if status}
      {status}
    {:else if shown.length === players.length}
      {players.length} players
    {:else}
      {shown.length} of {players.length} players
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
  <label>
    Min lvl:
    <input min="0" oninput={saveLevels} type="number" bind:value={minLvl} />
  </label>
  <label>
    Max lvl:
    <input min="0" oninput={saveLevels} type="number" bind:value={maxLvl} />
  </label>
  <button class="custombutton" onclick={reset} type="button">Reset</button>
</div>
<div class={['list', { loading }]}>
  <table>
    <thead>
      <tr>
        <td class="guild header">Guild</td>
        {#each columns as column (column.key)}
          <td class="header">
            <button
              class="sort"
              onclick={() => sortBy(column.key)}
              type="button"
            >
              {column.title}<span class="arrow">{arrow(column)}</span>
            </button>
          </td>
        {/each}
      </tr>
    </thead>
    <tbody>
      {#each shown as player (player.id)}
        <tr>
          <td>
            {#if player.guildId}
              <a
                href="{guildViewUrl}{player.guildId}"
                onclick={() => sendEvent('OnlinePlayers', 'guild click')}
              >
                <img
                  alt="Guild"
                  height="16"
                  src="{cdn}guilds/{player.guildId}_mini.png"
                  width="16"
                />
              </a>
            {/if}
          </td>
          <td>
            <a
              href="{playerIdUrl}{player.id}"
              onclick={() => sendEvent('OnlinePlayers', 'player click')}
            >
              {player.name}
            </a>
          </td>
          <td class={{ lvlHighlight: nearMyLevel(player) }}>
            {addCommas(player.level)}
          </td>
          <td>{lastSeen(player.idle)}</td>
        </tr>
      {/each}
    </tbody>
  </table>
</div>

<style>
  .controls {
    align-items: center;
    display: flex;
    gap: 10px;
    padding-bottom: 8px;
    width: 560px;
  }
  .status {
    flex: 1;
  }
  input {
    color-scheme: light;
    width: 60px;
  }
  /* A set height, so the dialog doesn't jump when the list changes */
  .list {
    height: calc(100vh - 16em);
    overflow-y: scroll;
  }
  .loading {
    opacity: 0.5;
  }
  table {
    border-collapse: collapse;
    table-layout: fixed;
    width: 100%;
  }
  thead {
    background-color: #17120a; /* The headings are see-through */
    position: sticky;
    top: 0;
  }
  td {
    padding: 3px;
    text-align: center;
  }
  tbody tr {
    border-bottom: 1px solid rgba(205, 158, 75, 0.16);
  }
  tbody tr:hover {
    background-color: rgba(205, 158, 75, 0.12);
  }
  .guild {
    width: 50px;
  }
  img {
    display: block;
    margin: 0 auto;
  }
  .sort {
    background: none;
    border: 0;
    color: inherit;
    cursor: pointer;
    font: inherit;
    padding: 0;
    position: relative;
    text-decoration: underline;
  }
  .arrow {
    font-size: 8px;
    left: calc(100% + 2px);
    position: absolute;
    top: 3px;
  }
</style>
