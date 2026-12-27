import daLoadInventory from '../../_dataAccess/daLoadInventory';
import inventory from '../../_dataAccess/export/inventory';
import all from '../../common/all';
import isArray from '../../common/isArray';
import makeItem from './makeItem';
import realNames from './realNames';

const mainFolder = { id: -1, name: 'Main' };

const folderList = (folders) => [
  mainFolder,
  ...Object.entries(folders ?? {}).map(([id, name]) => ({
    id: Number(id),
    name,
  })),
];

export default async function loadMyItems() {
  const [inv, backpack] = await all([inventory(), daLoadInventory()]);
  if (!isArray(inv?.items)) throw new Error("Couldn't load the inventory.");
  const names = realNames(
    backpack?.r?.equipment,
    ...(backpack?.r?.inventories ?? []).map(({ items }) => items),
  );
  const ctx = { folders: folderList(inv.folders), me: inv.player_id };
  const items = inv.items.map((item) =>
    makeItem(ctx, {
      ...item,
      item_name: names.get(item.inv_id) ?? item.item_name,
      key: item.inv_id,
      player_id: inv.player_id,
    }),
  );
  return { ctx, items };
}
