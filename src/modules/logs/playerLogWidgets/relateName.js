import all from '../../common/all';
import { isAlly, isEnemy } from './isAllyEnemy';
import isGuildMate from './isGuildMate';

export default async function relateName(playerName) {
  const [guildMate, ally, enemy] = await all([
    isGuildMate(playerName),
    isAlly(playerName),
    isEnemy(playerName),
  ]);
  if (guildMate) return 'guild';
  if (ally) return 'ally';
  if (enemy) return 'enemy';
  return '';
}
