import { tagText } from './confirmText';
import tagPrices from './tagPrices';

// The game won't tag everything, so this only offers what has a price
export default async function tagQuestion(items) {
  const prices = await tagPrices();
  const priced = items.filter(({ inv_id: id }) => prices.has(id));
  if (!priced.length) {
    const what = items.length === 1 ? items[0].item_name : 'any of these';
    return { problem: `The game won't tag ${what}.` };
  }
  const total = priced.reduce((a, { inv_id: id }) => a + prices.get(id), 0);
  return {
    items: priced,
    text: tagText(priced, total, items.length - priced.length),
  };
}
