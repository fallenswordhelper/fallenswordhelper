export const itemHeader = [
  'item_id',
  'inv_id',
  'item_name',
  'rarity',
  'type',
  'durability',
  'max_durability',
  'guild_tag',
  'in_guide',
  'player_id',
  'equipped',
  'craft',
  'forge',
  'attack',
  'defense',
  'armor',
  'hp',
  'damage',
  'stamina',
  'min_level',
  'set_name',
];

const mainFields = (item) => [
  item.item_id,
  item.inv_id,
  item.item_name,
  item.rarity,
  item.type,
  item.durability,
  item.max_durability,
  item.guild_tag,
  String(Boolean(item.in_guide)),
  item.player_id,
  item.equipped,
  item.craft,
  item.forge,
];

const statFields = (stats) => [
  stats?.attack,
  stats?.defense,
  stats?.armor,
  stats?.hp,
  stats?.damage,
  stats?.stamina,
  stats?.min_level,
  stats?.set_name,
];

export const itemFields = (item) => [
  ...mainFields(item),
  ...statFields(item.stats),
];

function quote(value) {
  const text = String(value ?? '');
  return /[",\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

export const toCsv = (rows) =>
  rows.map((row) => `${row.map(quote).join(',')}\n`).join('');
