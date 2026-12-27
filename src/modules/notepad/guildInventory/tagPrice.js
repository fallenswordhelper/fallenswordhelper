import indexAjaxDoc from '../../ajax/indexAjaxDoc';

// The game's own price for tagging an item, from its Add Tags page.
// Undefined when the item isn't on the page, so can't be tagged.
export default async function tagPrice(invId) {
  const doc = await indexAjaxDoc({
    cmd: 'guild',
    subcmd: 'inventory',
    subcmd2: 'addtags',
    type: -1, // Show All
  });
  if (!doc) throw new Error('The game did not reply.');
  const checkbox = doc.querySelector(
    `input[name="tagIndex[]"][value="${invId}"]`,
  );
  const price = checkbox?.outerHTML.match(/updateTagPrice\(this,\s*(\d+)\)/);
  return price ? Number(price[1]) : undefined;
}
