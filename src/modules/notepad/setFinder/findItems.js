import { craftHash } from '../inventories/assets';
import normalise from './normalise';

const sources = ['worn', 'backpack', 'store', 'member'];

const craftIndex = ({ craft }) => craftHash[craft]?.index ?? 0;

const wornByMember = ({ equipped, source }) =>
  Number(source === 'member' && Boolean(equipped));

export const statKeys = ['attack', 'defense', 'armor', 'damage', 'hp'];

const stat = ({ stats }, key) => stats?.[key] ?? 0;
const statTotal = (item) =>
  statKeys.reduce((total, key) => total + stat(item, key), 0);

// Best quality first, then easiest to get
const byBest = (a, b) =>
  b.forge - a.forge ||
  craftIndex(b) - craftIndex(a) ||
  statTotal(b) - statTotal(a) ||
  sources.indexOf(a.source) - sources.indexOf(b.source) ||
  wornByMember(a) - wornByMember(b) ||
  b.durability - a.durability;

// The highest of each stat, but only where the copies differ
function bestStats(copies) {
  return Object.fromEntries(
    statKeys.flatMap((key) => {
      const values = copies.map((item) => stat(item, key));
      const best = Math.max(...values);
      return best > Math.min(...values) ? [[key, best]] : [];
    }),
  );
}

export default function findItems(names, items) {
  const keyed = items.map((item) => [normalise(item.item_name), item]);
  const matching = (test) =>
    keyed
      .filter(([key]) => test(key))
      .map(([, item]) => item)
      .sort(byBest);

  return names.map((name) => {
    const wanted = normalise(name);
    const exact = matching((key) => key === wanted);
    if (exact.length) return { best: bestStats(exact), copies: exact, name };
    const copies = matching((key) => key.includes(wanted));
    // These can be different items, so there is no best
    return { best: {}, copies, name, partial: copies.length > 0 };
  });
}
