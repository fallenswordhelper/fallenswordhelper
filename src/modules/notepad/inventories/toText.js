import { itemType } from '../../support/constants';
import { tagText } from './cells';
import { columns, tagColumn } from './columns';

const header = [...columns, tagColumn].map(({ title }) => title);

// In the same order as the columns, and showing the same as the table
const fields = (item) => [
  item.item_name,
  item.stats?.min_level,
  item.where,
  itemType[item.type],
  item.stats?.attack,
  item.stats?.defense,
  item.stats?.armor,
  item.stats?.damage,
  item.stats?.hp,
  item.forged,
  item.craftAbbr,
  item.dur,
  tagText(item).label,
];

// Tabs between the columns, so that it pastes into a spreadsheet
export default function toText(items) {
  return [header, ...items.map(fields)].map((x) => x.join('\t')).join('\n');
}
