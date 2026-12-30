<script>
  import sendEvent from '../../analytics/sendEvent';
  import {
    ahSearchUrl,
    itemType,
    playerIdUrl,
    rarity,
  } from '../../support/constants';
  import { columns } from './columns';

  let {
    busy,
    cells,
    disabled,
    folders,
    items,
    may,
    onact,
    onset,
    onsort,
    sort,
    title,
  } = $props();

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
  const width = $derived(columns.length + cells.length);

  const stats = ['attack', 'defense', 'armor', 'damage', 'hp'];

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

{#snippet lastCell(content, item)}
  <td>
    {#if content?.kind}
      <button
        {disabled}
        onclick={() => onact(content.kind, item)}
        type="button"
      >
        {content.label}
      </button>
    {:else}
      {content?.label}
    {/if}
  </td>
{/snippet}

{#snippet where(item)}
  {#if folders.length && !item.equipped && !busy.has(item.key)}
    <td>
      <select
        aria-label="Folder"
        title="Move to another folder"
        {disabled}
        onchange={(e) =>
          onact('folder', item, { id: Number(e.currentTarget.value) })}
        value={item.folder_id}
      >
        {#each folders as { id, name } (id)}
          <option value={id}>{name}</option>
        {/each}
      </select><span aria-hidden="true" class="copied">{item.where}</span>
    </td>
  {:else if folders.length || item.inStore}
    <td>{item.where}</td>
  {:else}
    <td title={item.equipped ? `${item.where} is wearing it` : null}>
      <a
        href="{playerIdUrl}{item.player_id}"
        onclick={() => sendEvent(title, 'player click')}
      >
        {item.where}
      </a>
    </td>
  {/if}
{/snippet}

<div
  class="viewport"
  bind:clientHeight={height}
  bind:this={viewport}
  onscroll={() => {
    top = viewport.scrollTop;
  }}
>
  <table aria-rowcount={items.length + 1} class={{ folders: folders.length }}>
    <thead>
      <tr>
        {#each columns as col (col.key)}
          {@render heading(col)}
        {/each}
        {#each cells as col (col.key)}
          {#if col.value}
            {@render heading(col)}
          {:else}
            <th class={col.key}>{col.title}</th>
          {/if}
        {/each}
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
            <span
              class="rarity"
              style:background-color={rarity[item.rarity]?.colour}
            ></span><a
              class={[
                'name',
                'tip-dynamic',
                { 'in-set': item.stats?.set_name },
              ]}
              data-tipped={item.tip}
              href="{ahSearchUrl}{encodeURIComponent(item.item_name)}"
              onclick={() => sendEvent(title, 'AH search')}
            >
              {item.item_name}
            </a>{#if item.stats?.set_name}<button
                onclick={() => onset(item.stats.set_name)}
                title="Show the {item.stats.set_name} set"
                type="button"
              >
                set
              </button>{/if}
          </td>
          <td class="num">{item.stats?.min_level}</td>
          {@render where(item)}
          <td>{itemType[item.type]}</td>
          {#each stats as key (key)}
            <td class="num">{item.stats?.[key]}</td>
          {/each}
          <td class="num">{item.forged}</td>
          <td>{item.craftAbbr}</td>
          <td class="num">{item.dur}</td>
          {#if busy.has(item.key)}
            <td class="spin" colspan={cells.length}>
              <span class="fshSpinner fshSpinner12"></span>
            </td>
          {:else}
            {#each cells as { cell, key } (key)}
              {@render lastCell(cell(item, may), item)}
            {/each}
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
  .folders .where {
    width: 62px;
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
  .drop,
  .send {
    width: 30px;
  }
  select {
    appearance: none;
    background: transparent;
    border: 0;
    color: #00c;
    cursor: pointer;
    font: inherit;
    padding: 0;
    text-decoration: underline;
    text-overflow: ellipsis;
    width: calc(100% - 1px);
  }
  select:disabled {
    color: #777;
  }
  /* Browsers don't copy what a select shows, so this is copied instead */
  .copied {
    display: inline-block;
    opacity: 0;
    overflow: hidden;
    vertical-align: top;
    width: 1px; /* At 0 it would not be copied */
  }
  option {
    background: #fff;
    color: #000;
  }
  /* Not flex, as browsers copy each flex item as a separate line */
  .name {
    display: inline-block;
    max-width: calc(100% - 11px);
    overflow: hidden;
    text-overflow: ellipsis;
    vertical-align: middle;
  }
  .name + button {
    vertical-align: middle;
  }
  .in-set {
    margin-right: 3px;
    max-width: calc(100% - 32px);
  }
  .rarity {
    border: 1px solid #333;
    border-radius: 50%;
    display: inline-block;
    height: 6px;
    margin-right: 3px;
    vertical-align: middle;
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
    user-select: none; /* Leaves the buttons out of copied rows */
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
