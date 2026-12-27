import { itemType } from '../../support/constants';
import { craftHash } from '../inventory/assets';

export const guildStoreId = -1;

// Where it is, and how that sorts
function whereInGuild({ members }, { player_id: pid }) {
  const where = members.get(pid) ?? '???';
  return { where, whereOrder: where };
}

function whereInBackpack({ folders }, { equipped, folder_id: folderId }) {
  if (equipped) return { where: 'Worn', whereOrder: -1 };
  const whereOrder = folders.findIndex(({ id }) => id === folderId);
  return { where: folders[whereOrder]?.name ?? '???', whereOrder };
}

function whereIs(ctx, item) {
  if (item.player_id === guildStoreId) {
    return { where: 'Guild Store', whereOrder: '~' }; // After the members
  }
  return ctx.folders ? whereInBackpack(ctx, item) : whereInGuild(ctx, item);
}

function tipType({ inStore, isTagged }) {
  if (inStore) return 4;
  return isTagged ? 7 : 1;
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
  const isTagged = item.guild_tag !== -1;
  const { where, whereOrder } = whereIs(ctx, item);
  const craftAbbr = craftHash[item.craft]?.abbr;
  return {
    ...item,
    craftAbbr,
    dur: isGear(item) ? percent(item) : undefined,
    forged: isGear(item) ? item.forge : undefined,
    inStore,
    isGear: isGear(item),
    isMine: pid === ctx.me,
    isTagged,
    text: searchText({ craftAbbr, item, where }),
    tip: `fetchitem.php?item_id=${item.item_id}&inv_id=${item.inv_id}&t=${tipType(
      { inStore, isTagged },
    )}&p=${inStore ? ctx.guildId : pid}`,
    where,
    whereOrder,
  };
}
