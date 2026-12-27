import indexAjaxDoc from '../../ajax/indexAjaxDoc';

const priceRe = /updateTagPrice\(this,\s*(\d+)\)/;

function idAndPrice(checkbox) {
  const price = priceRe.exec(checkbox.outerHTML);
  return [Number(checkbox.value), Number(price?.[1])];
}

// The game's own prices, by inventory id, from its Add Tags page.
// Items that can't be tagged aren't on the page.
export default async function tagPrices() {
  const doc = await indexAjaxDoc({
    cmd: 'guild',
    subcmd: 'inventory',
    subcmd2: 'addtags',
    type: -1, // Show All
  });
  if (!doc) throw new Error('The game did not reply.');
  return new Map(
    [...doc.querySelectorAll('input[name="tagIndex[]"]')]
      .map(idAndPrice)
      .filter(([, price]) => price),
  );
}
