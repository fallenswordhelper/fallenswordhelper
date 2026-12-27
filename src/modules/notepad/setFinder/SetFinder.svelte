<script>
  import equipItem from '../../ajax/equipItem';
  import { queueRecallItem, queueTakeItem } from '../../ajaxQueue/queue';
  import sendEvent from '../../analytics/sendEvent';
  import LinkBtn from '../../common/LinkBtn.svelte';
  import { rarity } from '../../support/constants';
  import { craftHash } from '../inventories/assets';
  import findItems, { statKeys } from './findItems';
  import getItems from './getItems';
  import parseList from './parseList';

  const maxCopies = 3;

  let text = $state('');
  let prm = $state.raw(null);
  let expanded = $state({});
  let done = $state({});
  // One action at a time: a recall & wear equips the last item in the backpack
  let busy = $state(0);

  const names = $derived(parseList(text));

  const found = (results) =>
    results.filter((r) => r.copies.length && !r.partial).length;
  const isGear = ({ type }) => type < 9;
  const durability = ({ durability: dur, max_durability: max }) =>
    max > 0 ? `${Math.floor((dur / max) * 100)}%` : '';

  async function search(wanted) {
    return findItems(wanted, await getItems());
  }

  function find() {
    sendEvent('Set Finder', 'Find');
    expanded = {};
    done = {};
    prm = search(names);
  }

  function send(item, wear) {
    const { inv_id: invId, player_id: pid, source } = item;
    if (source === 'store') return queueTakeItem(invId, wear ? 'wear' : 'take');
    if (source === 'member') {
      return queueRecallItem(invId, pid, 0, wear ? 'wear' : 'recall');
    }
    return equipItem(invId);
  }

  async function act(item, wear) {
    sendEvent('Set Finder', wear ? 'Wear' : 'BP');
    busy = item.inv_id;
    try {
      const json = await send(item, wear);
      if (json?.r === 0) done[item.inv_id] = true;
    } finally {
      busy = 0;
    }
  }

  function showAll(name) {
    sendEvent('Set Finder', 'Show all');
    expanded[name] = true;
  }
</script>

<div class="container">
  <label for="fshSetFinder">
    Paste item names, separated by commas or one per line:
  </label>
  <textarea id="fshSetFinder" bind:value={text} rows="9"></textarea>
  <div class="bar">
    <button
      class="custombutton"
      disabled={!names.length || busy}
      onclick={find}
      type="button"
    >
      Find
    </button>
    {names.length} items
  </div>
  {#if prm}
    {#await prm}
      <p>Getting inventory data...</p>
    {:then results}
      <p>Found {found(results)} of {results.length}</p>
      <table>
        <thead>
          <tr>
            <th>Item</th>
            <th>Level</th>
            <th class="num">Att</th>
            <th class="num">Def</th>
            <th class="num">Arm</th>
            <th class="num">Dam</th>
            <th class="num">HP</th>
            <th>Where</th>
            <th>Idle</th>
            <th>Craft</th>
            <th>Forge</th>
            <th>Dur</th>
            <th>Actions</th>
          </tr>
        </thead>
        {#each results as { best, copies, name, partial } (name)}
          <tbody>
            {#if !copies.length || partial}
              <tr>
                <td class="note" colspan="13">
                  {name}:
                  {partial ? 'no exact match, similar names' : 'not found'}
                </td>
              </tr>
            {/if}
            {#each expanded[name] ? copies : copies.slice(0, maxCopies) as item (item.inv_id)}
              <tr>
                <td>
                  <span
                    class="tip-dynamic {rarity[item.rarity]?.clas}"
                    data-tipped={item.tip}
                  >
                    {item.item_name}
                  </span>
                </td>
                <td>{item.stats?.min_level}</td>
                {#each statKeys as key (key)}
                  <td
                    class={[
                      'num',
                      { best: best[key] && item.stats?.[key] === best[key] },
                    ]}
                  >
                    {item.stats?.[key] || ''}
                  </td>
                {/each}
                <td>{item.where}</td>
                <td class="idle">{item.idle}</td>
                <td>{craftHash[item.craft]?.abbr}</td>
                <td>{item.forge}</td>
                <td>{durability(item)}</td>
                <td class="actions">
                  {#if done[item.inv_id]}
                    <span class="fshGreen">Done</span>
                  {:else if busy === item.inv_id}
                    <span class="fshSpinner fshSpin12"></span>
                  {:else}
                    {#if item.source === 'store' || item.source === 'member'}
                      <LinkBtn disabled={busy} onclick={() => act(item, false)}>
                        BP
                      </LinkBtn>
                    {/if}
                    {#if item.source !== 'worn' && isGear(item)}
                      <LinkBtn disabled={busy} onclick={() => act(item, true)}>
                        Wear
                      </LinkBtn>
                    {/if}
                  {/if}
                </td>
              </tr>
            {/each}
            {#if copies.length > maxCopies && !expanded[name]}
              <tr>
                <td colspan="13">
                  <LinkBtn onclick={() => showAll(name)}>
                    {copies.length - maxCopies} more
                  </LinkBtn>
                </td>
              </tr>
            {/if}
          </tbody>
        {/each}
      </table>
    {:catch error}
      <p class="fshRed">{error.message}</p>
    {/await}
  {/if}
</div>

<style>
  .container {
    color-scheme: light;
    font-size: 12px;
    padding: 4px;
    width: 800px;
  }
  textarea {
    box-sizing: border-box;
    display: block;
    margin: 4px 0;
    width: 100%;
  }
  button {
    font-family: inherit;
    font-size: inherit;
  }
  table {
    border-collapse: collapse;
    width: 100%;
  }
  th {
    background-color: #cd9e4b;
    text-align: left;
  }
  th,
  td {
    padding: 2px 4px;
  }
  tbody {
    border-bottom: 1px solid #cd9e4b;
  }
  .num {
    text-align: right;
  }
  .best {
    background-color: #b9dba0;
    font-weight: bold;
  }
  .note {
    font-style: italic;
  }
  .idle {
    white-space: nowrap;
  }
  .actions {
    position: relative;
    white-space: nowrap;
    width: 70px;
  }
</style>
