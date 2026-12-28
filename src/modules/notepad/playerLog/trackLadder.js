import { ladderRe } from '../../logs/playerLogWidgets/processLadder';
import { defLastLadderReset } from '../../support/constants';
import getValue from '../../system/getValue';
import setValue from '../../system/setValue';

export default function trackLadder(entries) {
  if (!getValue('trackLadderReset')) return;
  const resets = entries
    .filter(({ plain }) => ladderRe.test(plain))
    .map(({ time }) => time * 1000);
  const latest = Math.max(0, ...resets);
  if (latest > getValue(defLastLadderReset)) {
    setValue(defLastLadderReset, latest);
  }
}
