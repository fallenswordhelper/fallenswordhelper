import alpha from '../../common/alpha';
import { itemType } from '../../support/constants';
import { craftHash } from '../inventory/assets';

const stat = (key) => (item) => item.stats?.[key] ?? 0;

// desc: the first click sorts high to low
export const columns = [
  { key: 'name', title: 'Name', value: (item) => item.item_name },
  { desc: true, key: 'level', title: 'Lvl', value: stat('min_level') },
  // The guild store sorts after the members
  { key: 'where', title: 'Where', value: (i) => (i.inStore ? '~' : i.where) },
  { key: 'type', title: 'Type', value: (item) => itemType[item.type] ?? '' },
  { desc: true, key: 'attack', title: 'Att', value: stat('attack') },
  { desc: true, key: 'defense', title: 'Def', value: stat('defense') },
  { desc: true, key: 'armor', title: 'Arm', value: stat('armor') },
  { desc: true, key: 'damage', title: 'Dam', value: stat('damage') },
  { desc: true, key: 'hp', title: 'HP', value: stat('hp') },
  { desc: true, key: 'forge', title: 'Frg', value: (i) => i.forged ?? -1 },
  {
    desc: true,
    key: 'craft',
    title: 'Craft',
    value: ({ craft }) => craftHash[craft]?.index ?? 0,
  },
  { key: 'dur', title: 'Du%', value: (item) => item.dur ?? -1 },
];

// Comes after the buttons. The first click sorts untagged items to the top.
export const tagColumn = {
  key: 'tag',
  title: 'Tag',
  value: ({ isTagged }) => Number(isTagged),
};

const sortable = [...columns, tagColumn];

const compare = (a, b) => (typeof a === 'string' ? alpha(a, b) : a - b);
const byName = (a, b) => alpha(a.item_name, b.item_name);

export function sortItems(items, { key, reverse }) {
  const { value } = sortable.find((col) => col.key === key) ?? columns[0];
  const direction = reverse ? -1 : 1;
  return [...items].sort(
    (a, b) => compare(value(a), value(b)) * direction || byName(a, b),
  );
}
