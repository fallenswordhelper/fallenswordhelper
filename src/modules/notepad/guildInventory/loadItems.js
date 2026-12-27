import daGuildFetchInv from '../../_dataAccess/daGuildFetchInv';
import daGuildReport from '../../_dataAccess/daGuildReport';
import guildStore from '../../_dataAccess/export/guildStore';
import getMembrList from '../../ajax/getMembrList';
import all from '../../common/all';
import isArray from '../../common/isArray';
import makeItem from './makeItem';

// The export calls every composed potion "Composing Item"
function realNames(report, store) {
  return new Map(
    [...(report?.r ?? []), ...(store?.r ?? [])]
      .filter(({ n }) => n)
      .map(({ a, n }) => [a, n]),
  );
}

const memberNames = (list) =>
  new Map(
    Object.values(list ?? {})
      .filter(({ id }) => id)
      .map(({ id, username }) => [id, username]),
  );

export default async function loadItems() {
  const [inv, report, store, list] = await all([
    guildStore(),
    daGuildReport(),
    daGuildFetchInv(),
    getMembrList(false),
  ]);
  if (!isArray(inv?.items)) throw new Error("Couldn't load the inventory.");
  const names = realNames(report, store);
  const ctx = {
    guildId: inv.guild_id,
    me: inv.current_player_id,
    members: memberNames(list),
  };
  const items = inv.items.map((item) =>
    makeItem(ctx, {
      ...item,
      item_name: names.get(item.inv_id) ?? item.item_name,
      // An item gets a new inv_id when it moves in or out of the store
      key: item.inv_id,
    }),
  );
  return { ctx, items };
}
