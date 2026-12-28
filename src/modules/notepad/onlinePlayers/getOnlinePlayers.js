import daOnlinePlayers from '../../_dataAccess/daOnlinePlayers';
import all from '../../common/all';
import isArray from '../../common/isArray';
import { realtimeSecs } from '../../support/now';

const limit = 100; // The most the game gives at a time

async function getPage(offset) {
  const json = await daOnlinePlayers(offset, limit);
  if (!isArray(json?.r?.players)) throw new Error('No online players');
  return json;
}

// t is "<seconds taken> <server time>"
const serverTime = (t) => Number(t?.split(' ')[1]) || realtimeSecs();

export default async function getOnlinePlayers() {
  const first = await getPage(0);
  const pages = Math.ceil(first.r.remaining_players / limit);
  const rest = await all(
    Array.from({ length: pages }, (_, i) => getPage((i + 1) * limit)),
  );
  const now = serverTime(first.t);
  // A player can move to another page between two requests
  const byId = new Map(
    [first, ...rest].flatMap(({ r }) => r.players).map((p) => [p.id, p]),
  );
  return [...byId.values()].map((player) => ({
    guildId: player.guild_id,
    id: player.id,
    idle: Math.max(0, now - player.last_activity),
    level: player.level,
    name: player.name,
  }));
}
