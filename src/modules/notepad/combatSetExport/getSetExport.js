import daViewCombatSet from '../../_dataAccess/daViewCombatSet';
import inventory from '../../_dataAccess/export/inventory';
import all from '../../common/all';
import { itemFields, itemHeader, toCsv } from '../gsExport/itemCsv';

const header = [
  'combat_set_id',
  'combat_set_name',
  ...itemHeader,
  'set_id',
  'enhancements',
];

// Name:value pairs, separated by semicolons
const enhancementList = (stats) =>
  Object.entries(stats?.enhancements ?? {})
    .map(([name, value]) => `${name}:${value}`)
    .join(';');

const itemRow = (set, item) => [
  set.id,
  set.name,
  ...itemFields(item),
  item.stats?.set_id,
  enhancementList(item.stats),
];

// The combat set data only has item ids, so the rest comes from the inventory
// export.
const addItems = (sets, invItems) =>
  sets.map(({ id, items, name }) => ({
    id,
    items: items.map(
      ({ a, b }) => invItems.get(a) ?? { inv_id: a, item_id: b },
    ),
    name,
  }));

export default async function getSetExport() {
  const [combatSets, inv] = await all([daViewCombatSet(), inventory()]);
  if (!combatSets?.r?.length || !inv?.items) {
    throw new Error('Invalid export data');
  }
  const invItems = new Map(inv.items.map((item) => [item.inv_id, item]));
  const json = addItems(combatSets.r, invItems);
  const rows = json.flatMap((set) =>
    set.items.map((item) => itemRow(set, item)),
  );
  return { csv: toCsv([header, ...rows]), json };
}
