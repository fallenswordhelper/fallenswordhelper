import guildStore from '../../_dataAccess/export/guildStore';
import inventory from '../../_dataAccess/export/inventory';
import getMembrList from '../../ajax/getMembrList';
import all from '../../common/all';
import currentGuildId from '../../common/currentGuildId';
import fromEntries from '../../common/fromEntries';
import isArray from '../../common/isArray';

const tipUrl = ({ item_id: itemId, inv_id: invId }, t, p) =>
  `fetchitem.php?item_id=${itemId}&inv_id=${invId}&t=${t}&p=${p}`;

function ownItem({ folders, player_id: me }) {
  return (item) => ({
    ...item,
    source: item.equipped ? 'worn' : 'backpack',
    tip: tipUrl(item, item.guild_tag === -1 ? 1 : 7, me),
    where: item.equipped ? 'Worn' : (folders?.[item.folder_id] ?? 'Main'),
  });
}

function guildItem(guildId, names) {
  return (item) => {
    if (item.player_id === -1) {
      return {
        ...item,
        source: 'store',
        tip: tipUrl(item, 4, guildId),
        where: 'Guild Store',
      };
    }
    const name = names[item.player_id] ?? '???';
    return {
      ...item,
      source: 'member',
      tip: tipUrl(item, 7, item.player_id),
      where: item.equipped ? `${name} (worn)` : name,
    };
  };
}

async function guildItems() {
  const guildId = currentGuildId();
  if (!guildId) return [];
  const [store, members] = await all([guildStore(), getMembrList(false)]);
  if (!isArray(store?.items)) throw new Error('Failed to load guild inventory');
  const names = fromEntries(
    Object.values(members ?? {}).map(({ id, username }) => [id, username]),
  );
  return store.items
    .filter(({ player_id: pid }) => pid !== store.current_player_id) // in ownItems
    .map(guildItem(guildId, names));
}

async function ownItems() {
  const inv = await inventory();
  if (!isArray(inv?.items)) throw new Error('Failed to load your inventory');
  return inv.items.map(ownItem(inv));
}

export default async function getItems() {
  return (await all([ownItems(), guildItems()])).flat();
}
