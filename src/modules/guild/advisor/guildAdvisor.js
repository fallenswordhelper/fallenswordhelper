import getMembrList from '../../ajax/getMembrList';
import sendEvent from '../../analytics/sendEvent';
import createAnchor from '../../common/cElement/createAnchor';
import createSpan from '../../common/cElement/createSpan';
import currentGuildId from '../../common/currentGuildId';
import getElementsByTagName from '../../common/getElementsByTagName';
import interceptSubmit from '../../common/interceptSubmit';
import jQueryNotPresent from '../../common/jQueryNotPresent';
import onclick from '../../common/onclick';
import querySelector from '../../common/querySelector';
import calf from '../../support/calf';
import { cmdUrl } from '../../support/constants';
import { pcc } from '../../support/layout';
import addMembers from './addMembers';
import { advisorTable } from './advisorTable';
import lastEightDays from './lastEightDays';

function besideUpdate(el) {
  const wrapper = createSpan({ className: 'fshAdvNote' });
  wrapper.append(el);
  querySelector('.custombutton', pcc())?.after(wrapper);
}

function lastEightDaysLink() {
  const anchor = createAnchor({
    href: `${cmdUrl}guild&subcmd=advisor&subcmd2=weekly`,
    textContent: 'Last 8 Days',
  });
  onclick(anchor, () => sendEvent('advisor', 'summary'));
  besideUpdate(anchor);
}

function showLastEightDays(list) {
  const note = createSpan({ className: 'fshBold' });
  besideUpdate(note);
  return lastEightDays(list, note);
}

async function showMembers(list) {
  const membrList = await getMembrList(false);
  if (membrList) addMembers(list, membrList);
}

export default async function guildAdvisor() {
  if (jQueryNotPresent() || !currentGuildId()) return;
  const list = getElementsByTagName('table', pcc())[1];
  if (!list) return;
  interceptSubmit();
  const isWeekly = calf.subcmd2 === 'weekly';
  if (!isWeekly) lastEightDaysLink();
  const redraw = await advisorTable(list);
  await Promise.all([
    showMembers(list).then(redraw),
    isWeekly && showLastEightDays(list).then(redraw),
  ]);
}
