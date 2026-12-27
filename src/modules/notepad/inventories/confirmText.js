import addCommas from '../../system/addCommas';
import plural from './plural';

const targets = { bp: 'your backpack', gs: 'the guild store' };

// Where the items are now, for example
// "600 from 12 members, 40 from the guild store"
function sources(items) {
  const inStore = items.filter((item) => item.inStore).length;
  const mine = items.filter((item) => item.isMine).length;
  const others = items.filter((item) => !item.inStore && !item.isMine);
  const members = new Set(others.map((item) => item.player_id)).size;
  return [
    [others.length, plural(members, 'member')],
    [inStore, targets.gs],
    [mine, targets.bp],
  ]
    .filter(([n]) => n)
    .map(([n, from]) => `${addCommas(n)} from ${from}`)
    .join(', ');
}

export function moveText(kind, items) {
  const worn = items.filter(({ equipped }) => equipped).length;
  const note = worn ? ` ${addCommas(worn)} of them being worn.` : '';
  return `Move ${plural(items.length, 'item')} to ${targets[kind]}? ${sources(items)}.${note}`;
}

const describe = (items) =>
  items.length === 1 ? items[0].item_name : plural(items.length, 'item');

export function untagText(items) {
  // Potions have a level, but the inventory doesn't say what it is
  const known = items.every(({ stats }) => stats?.min_level);
  const levels = items.reduce((a, { stats }) => a + (stats?.min_level ?? 0), 0);
  const cost = known ? addCommas(levels * 100) : '100 x item level in';
  return `Untag ${describe(items)}? Tagging again would cost the guild ${cost} gold.`;
}

// skipped: how many the game won't tag
export function tagText(items, price, skipped) {
  const note = skipped ? ` ${addCommas(skipped)} can't be tagged.` : '';
  return `Tag ${describe(items)}? This costs the guild ${addCommas(price)} gold.${note}`;
}

export const folderText = (items, { name }) =>
  `Move ${describe(items)} to ${name}?`;

// Warns, as this is the player's own property
export function giveText(items) {
  const own = items.filter(({ isTagged }) => !isTagged).length;
  const note = own
    ? ` ${addCommas(own)} not tagged, so any member can take and keep them.`
    : '';
  return `Move ${describe(items)} to ${targets.gs}?${note}`;
}
