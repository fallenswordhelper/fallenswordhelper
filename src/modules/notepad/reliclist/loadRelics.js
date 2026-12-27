import reliclist from '../../app/guild/reliclist';

const pageSize = 100;

// The game sends at most 100 relics at a time
export default async function loadRelics() {
  const relics = [];
  let remaining = pageSize;
  while (remaining > 0) {
    const json = await reliclist(null, relics.length, pageSize);
    if (!json?.s || !json.r?.relics) throw new Error('No relic list');
    relics.push(...json.r.relics);
    // An empty page would never end
    remaining = json.r.relics.length ? json.r.remaining_relics : 0;
  }
  // The game lists them from the lowest realm level to the highest
  return relics.map((relic, index) => ({ ...relic, position: index + 1 }));
}
