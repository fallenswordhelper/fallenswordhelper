import './injectGuild.css';
import colouredDots from '../common/colouredDots';
import calf from '../support/calf';
import task from '../support/task';
import activeMembers from './activeMembers';
import compactRanks from './compactRanks/compactRanks';
import guildXPLock from './guildXPLock';
import injectViewGuild from './injectViewGuild';
import manage from './manage';

export default function injectGuild() {
  task(colouredDots);
  task(guildXPLock);
  task(activeMembers);
  task(compactRanks);

  if (['-', 'manage'].includes(calf.subcmd)) {
    manage();
  }
  if (calf.subcmd === 'view') {
    injectViewGuild();
  }
}
