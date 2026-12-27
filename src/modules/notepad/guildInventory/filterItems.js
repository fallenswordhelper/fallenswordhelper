// An empty box is null. Items without a level always show.
const inRange = (level, min, max) =>
  level === 0 || (level >= (min ?? 0) && level <= (max ?? Infinity));

// Words match in any order. "Quotes" keep words together.
function parseSearch(search) {
  return [...search.toLowerCase().matchAll(/"([^"]+)"|[^\s"]+/g)].map(
    ([word, quoted]) => quoted ?? word,
  );
}

export default function filterItems(
  items,
  { checkedElements: checked, fshMaxLvl: max, fshMinLvl: min, search },
) {
  const words = parseSearch(search);
  return items.filter(
    ({ rarity, stats, text, type }) =>
      checked[type] &&
      checked[rarity + 100] &&
      (!checked['-1'] || stats?.set_name) &&
      inRange(stats?.min_level ?? 0, min, max) &&
      words.every((word) => text.includes(word)),
  );
}
