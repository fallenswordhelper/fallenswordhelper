<script>
  import { onDestroy } from 'svelte';
  import daLoadInventory from '../../_dataAccess/daLoadInventory';
  import inventory from '../../_dataAccess/export/inventory';
  import daUseCombatSet from '../../_dataAccess/daUseCombatSet';
  import daViewCombatSet from '../../_dataAccess/daViewCombatSet';
  import retryAjax from '../../ajax/retryAjax';
  import hotkeySet from '../../chrome/keyHandler/hotkeySet';
  import all from '../../common/all';
  import getText from '../../common/getText';
  import querySelector from '../../common/querySelector';
  import querySelectorArray from '../../common/querySelectorArray';
  import setText from '../../dom/setText';
  import createDocument from '../../system/createDocument';
  import WearingGrid from './WearingGrid.svelte';

  let equipment = $state(0);
  let combatSets = $state(0);
  let selected = $state(0);

  const equipped = ({ a: sa }) => equipment.some(({ a: ea }) => ea === sa);
  const equippedSet = ({ items }) => items.every(equipped);

  // Add type property to equipment items using export inventory data
  const enrichEquipmentWithType = (equipmentItems, inventoryItems) => {
    if (!equipmentItems || !inventoryItems.length) return equipmentItems || [];

    return equipmentItems.map((item) => {
      const inventoryItem = inventoryItems.find((inv) => inv.inv_id === item.a);
      return {
        ...item,
        t: inventoryItem?.type,
      };
    });
  };

  async function getCombatSet() {
    const [ms, cs, inv] = await all([
      daLoadInventory(),
      daViewCombatSet(),
      inventory(),
    ]);
    if (ms?.r && cs?.r && inv?.items) {
      // Enrich equipment with type information from export inventory
      equipment = enrichEquipmentWithType(ms.r.equipment, inv.items);
      const wornSet = cs.r.find(equippedSet);
      selected = wornSet?.id ?? -1;

      // Also enrich combat sets with type information
      const enrichedCombatSets = cs.r.map((set) => ({
        ...set,
        items: enrichEquipmentWithType(set.items, inv.items),
      }));

      combatSets = [
        ...(!wornSet ? [{ id: -1, name: 'Primary', items: equipment }] : []),
        ...enrichedCombatSets,
      ];
    }
  }

  const getStatCells = (doc) =>
    querySelectorArray('table[width="300"] b', doc)
      .slice(1)
      .map((b) =>
        querySelector('td', b.parentNode.nextElementSibling.children[0]),
      );

  async function showSelected() {
    const html = await retryAjax(window.location.href);
    equipment = combatSets.find(({ id }) => id === selected).items;
    const doc = createDocument(html);
    const upd = getStatCells(doc).map((td) => getText(td));
    getStatCells().forEach((td, i) => setText(upd[i], td));
  }

  async function handleChange() {
    await daUseCombatSet(selected);
    await showSelected();
  }

  onDestroy(
    hotkeySet.subscribe((used) => {
      if (!used || !combatSets) return;
      selected = used.id;
      void showSelected(); // skipcq: JS-0098
    }),
  );
</script>

{#await getCombatSet() then}
  <div>
    <div class="innerColumnHeader">
      <div class="flex">
        Inventory
        <select bind:value={selected} onchange={handleChange}>
          {#each combatSets as { id, name } (id)}
            <option value={id} disabled={id === -1 && selected !== -1}>
              {name}
            </option>
          {/each}
        </select>
      </div>
    </div>
    <WearingGrid {equipment} />
  </div>
{/await}

<style>
  .innerColumnHeader {
    margin-left: auto;
    margin-right: auto;
    margin-top: 0.25rem;
  }
  .flex {
    align-items: center;
    display: flex;
    justify-content: space-between;
    padding-left: 0.25rem;
    padding-right: 0.25rem;
  }
  select {
    max-width: 50%;
  }
</style>
