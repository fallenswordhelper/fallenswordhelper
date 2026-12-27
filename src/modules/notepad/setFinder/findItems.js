import { craftHash } from '../inventories/assets';
import normalise from './normalise';

const sources = ['worn', 'backpack', 'store', 'member'];

const craftIndex = ({ craft }) => craftHash[craft]?.index ?? 0;

const wornByMember = ({ equipped, source }) =>
  Number(source === 'member' && Boolean(equipped));

// Best quality first, then easiest to get
const byBest = (a, b) =>
  b.forge - a.forge ||
  craftIndex(b) - craftIndex(a) ||
  sources.indexOf(a.source) - sources.indexOf(b.source) ||
  wornByMember(a) - wornByMember(b) ||
  b.durability - a.durability;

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
    if (exact.length) return { copies: exact, name };
    const copies = matching((key) => key.includes(wanted));
    return { copies, name, partial: copies.length > 0 };
  });
}
