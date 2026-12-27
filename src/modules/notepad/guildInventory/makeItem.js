import { itemType } from '../../support/constants';
import { craftHash } from '../inventory/assets';

export const guildStoreId = -1;

function whereIs({ members }, playerId) {
  if (playerId === guildStoreId) return 'Guild Store';
  return members.get(playerId) ?? '???';
}

const isGear = ({ type }) => type < 9;

function percent({ durability, max_durability: max }) {
  return max > 0 ? Math.floor((durability / max) * 100) : undefined;
}

// Everything a search can match
function searchText({ craftAbbr, item, where }) {
  const { craft, item_name: name, stats, type } = item;
  return [
    name,
    stats?.set_name,
    where,
    itemType[type],
    craft,
    craftAbbr,
    stats?.min_level,
    stats?.attack,
    stats?.defense,
    stats?.armor,
    stats?.damage,
    stats?.hp,
  ]
    .join('\n')
    .toLowerCase();
}

// Adds what the table shows. Call it again whenever an item changes.
export default function makeItem(ctx, item) {
  const { player_id: pid } = item;
  const inStore = pid === guildStoreId;
  const where = whereIs(ctx, pid);
  const craftAbbr = craftHash[item.craft]?.abbr;
  return {
    ...item,
    craftAbbr,
    dur: isGear(item) ? percent(item) : undefined,
    forged: isGear(item) ? item.forge : undefined,
    inStore,
    isGear: isGear(item),
    isMine: pid === ctx.me,
    isTagged: item.guild_tag !== -1,
    text: searchText({ craftAbbr, item, where }),
    tip: `fetchitem.php?item_id=${item.item_id}&inv_id=${item.inv_id}&t=${
      inStore ? 4 : 7
    }&p=${inStore ? ctx.guildId : pid}`,
    where,
  };
}
