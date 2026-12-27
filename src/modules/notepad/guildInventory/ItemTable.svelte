<script>
  import sendEvent from '../../analytics/sendEvent';
  import {
    ahSearchUrl,
    itemType,
    playerIdUrl,
    rarity,
  } from '../../support/constants';
  import { canBeTagged, canBeUntagged, canGoToBp, canGoToGs } from './actions';
  import { columns, tagColumn } from './columns';

  let { busy, disabled, items, mayTag, mayUntag, onact, onset, onsort, sort } =
    $props();

  // Every row is the same height, so only the ones on screen need drawing
  const rowHeight = 20;
  const spare = 8;

  let height = $state(0);
  let top = $state(0);
  let viewport = $state();

  const start = $derived(Math.max(0, Math.floor(top / rowHeight) - spare));
  const end = $derived(
    Math.min(items.length, Math.ceil((top + height) / rowHeight) + spare),
  );
  const visible = $derived(items.slice(start, end));
  const width = columns.length + 4;

  const stats = ['attack', 'defense', 'armor', 'damage', 'hp'];
  const usable = [10, 11, 15];

  function arrow({ key }) {
    if (key !== sort.key) return '';
    return sort.reverse ? '\u25BC' : '\u25B2';
  }

  function ariaSort({ key }) {
    if (key !== sort.key) return 'none';
    return sort.reverse ? 'descending' : 'ascending';
  }

  export function toTop() {
    if (viewport) viewport.scrollTop = 0;
  }
</script>

{#snippet heading(col)}
  <th aria-sort={ariaSort(col)} class={col.key}>
    <button onclick={() => onsort(col)} type="button">
      {col.title}
    </button><span class="arrow">{arrow(col)}</span>
  </th>
{/snippet}

{#snippet action(item, kind, label)}
  <button {disabled} onclick={() => onact(kind, item)} type="button">
    {label}
  </button>
{/snippet}

<div
  class="viewport"
  bind:clientHeight={height}
  bind:this={viewport}
  onscroll={() => {
    top = viewport.scrollTop;
  }}
>
  <table aria-rowcount={items.length + 1}>
    <thead>
      <tr>
        {#each columns as col (col.key)}
          {@render heading(col)}
        {/each}
        <th class="bp">BP</th>
        <th class="gs">GS</th>
        <th class="wear">W/U</th>
        {@render heading(tagColumn)}
      </tr>
    </thead>
    <tbody>
      {#if start > 0}
        <tr aria-hidden="true" style:height="{start * rowHeight}px">
          <td colspan={width}></td>
        </tr>
      {/if}
      {#each visible as item, i (item.key)}
        <tr
          aria-rowindex={start + i + 2}
          class={['item', { odd: (start + i) % 2, worn: item.equipped }]}
        >
          <td>
            <div class="name">
              <span
                class="rarity"
                style:background-color={rarity[item.rarity]?.colour}
              ></span>
              <a
                class="tip-dynamic"
                data-tipped={item.tip}
                href="{ahSearchUrl}{encodeURIComponent(item.item_name)}"
                onclick={() => sendEvent('Guild Inventory', 'AH search')}
              >
                {item.item_name}
              </a>
              {#if item.stats?.set_name}
                <button
                  class="set"
                  onclick={() => onset(item.stats.set_name)}
                  title="Show the {item.stats.set_name} set"
                  type="button"
                >
                  set
                </button>
              {/if}
            </div>
          </td>
          <td class="num">{item.stats?.min_level}</td>
          <td title={item.equipped ? `${item.where} is wearing it` : null}>
            {#if item.inStore}
              Guild Store
            {:else}
              <a
                href="{playerIdUrl}{item.player_id}"
                onclick={() => sendEvent('Guild Inventory', 'player click')}
              >
                {item.where}
              </a>
            {/if}
          </td>
          <td>{itemType[item.type]}</td>
          {#each stats as key (key)}
            <td class="num">{item.stats?.[key]}</td>
          {/each}
          <td class="num">{item.forged}</td>
          <td>{item.craftAbbr}</td>
          <td class="num">{item.dur}</td>
          {#if busy.has(item.key)}
            <td class="spin" colspan="4">
              <span class="fshSpinner fshSpinner12"></span>
            </td>
          {:else}
            <td>
              {#if canGoToBp(item)}{@render action(item, 'bp', 'BP')}{/if}
            </td>
            <td>
              {#if canGoToGs(item)}{@render action(item, 'gs', 'GS')}{/if}
            </td>
            <td>
              {#if item.isGear && !(item.isMine && item.equipped)}
                {@render action(item, 'wear', 'Wear')}
              {:else if usable.includes(item.type)}
                {@render action(item, 'use', 'Use')}
              {/if}
            </td>
            <td>
              {#if mayUntag && canBeUntagged(item)}
                {@render action(item, 'untag', 'Untag')}
              {:else if mayTag && canBeTagged(item)}
                {@render action(item, 'tag', 'Tag')}
              {:else}
                {item.isTagged ? 'Yes' : 'No'}
              {/if}
            </td>
          {/if}
        </tr>
      {/each}
      {#if end < items.length}
        <tr
          aria-hidden="true"
          style:height="{(items.length - end) * rowHeight}px"
        >
          <td colspan={width}></td>
        </tr>
      {/if}
    </tbody>
  </table>
  {#if !items.length && !disabled}<p>Nothing matches.</p>{/if}
</div>

<style>
  .viewport {
    border: 1px solid #8b7a55;
    height: calc(100vh - 300px);
    min-height: 300px;
    overflow-anchor: none;
    overflow-y: scroll;
  }
  table {
    border-collapse: collapse;
    font-size: 10px;
    table-layout: fixed;
    width: 100%;
  }
  thead {
    background-color: #cd9e4b;
    position: sticky;
    top: 0;
    z-index: 1;
  }
  th {
    font-weight: bold;
    height: 20px;
    text-align: left;
    white-space: nowrap;
  }
  th,
  td {
    box-sizing: border-box;
    overflow: hidden;
    padding: 0 2px;
  }
  .item td {
    height: 20px;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .odd {
    background-color: rgba(0, 0, 0, 0.06);
  }
  .item:hover {
    background-color: rgba(205, 158, 75, 0.35);
  }
  .worn {
    font-weight: bold;
  }
  .num {
    text-align: right;
  }
  .level,
  .forge,
  .dur {
    width: 28px;
  }
  .where {
    width: 72px;
  }
  .type {
    width: 48px;
  }
  .attack,
  .defense,
  .armor,
  .damage,
  .hp {
    width: 29px;
  }
  .craft {
    width: 30px;
  }
  .bp,
  .gs {
    width: 20px;
  }
  .wear {
    width: 28px;
  }
  .tag {
    width: 32px;
  }
  .name {
    align-items: center;
    display: flex;
    gap: 3px;
  }
  .name a {
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .rarity {
    border: 1px solid #333;
    border-radius: 50%;
    flex: none;
    height: 6px;
    width: 6px;
  }
  a {
    color: #222;
  }
  button {
    background: none;
    border: 0;
    color: inherit;
    cursor: pointer;
    font: inherit;
    padding: 0;
    text-decoration: underline;
  }
  .item button {
    color: #00c;
  }
  .item button:disabled {
    color: #777;
    cursor: default;
  }
  .arrow {
    font-size: 7px;
  }
  .spin {
    position: relative;
  }
  p {
    padding: 1em;
    text-align: center;
  }
</style>
