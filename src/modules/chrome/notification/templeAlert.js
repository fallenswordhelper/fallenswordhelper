import './templeAlert.css';
import './genericNotification.css';
import daTemplePray from '../../_dataAccess/daTemplePray';
import daTempleView from '../../_dataAccess/daTempleView';
import sendEvent from '../../analytics/sendEvent';
import getElementById from '../../common/getElementById';
import hideQTip from '../../common/hideQTip';
import insertHtmlBeforeEnd from '../../common/insertHtmlBeforeEnd';
import jQueryNotPresent from '../../common/jQueryNotPresent';
import on from '../../common/on';
import parseTemplePage from '../../common/parseTemplePage';
import calf from '../../support/calf';
import { cmdUrl } from '../../support/constants';
import { now } from '../../support/now';
import getValue from '../../system/getValue';
import setValue from '../../system/setValue';

let praying = false;

const god = (className, name, type) =>
  `<span class="${className}" data-tooltip="Pray to ${name}" ` +
  `data-praytype="${type}"></span>`;

// Same structure as the game's own notifications (li > a > icon + content),
// so the game's grid view gives it a tooltip. The four gods are the icon.
const godsNotification =
  '<li id="notification-fsh-temple" class="notification">' +
  `<a href="${cmdUrl}temple">` +
  '<span id="notification-icon-fsh-temple" class="notification-icon">' +
  `${god('fshTempleZero', 'Sahria', 0)}${god('fshTempleOne', 'Osverin', 1)}` +
  `${god('fshTempleTwo', 'Gurgriss', 2)}${god('fshTempleThree', 'Lindarsil', 3)}` +
  '</span>' +
  '<p class="notification-content">Bow down to the gods</p>' +
  '</a></li>';

function saveTempleSettings(needToPray) {
  setValue('needToPray', needToPray);
  setValue('lastTempleCheck', new Date().setUTCHours(23, 59, 59, 999) + 1); // midnight
}

async function pray(myGod) {
  const li = getElementById('notification-fsh-temple');
  const icon = getElementById('notification-icon-fsh-temple');
  praying = true;
  sendEvent('notification', 'prayToGods');
  icon.classList.add('fshSpinner');
  try {
    const json = await daTemplePray(myGod);
    if (json?.s) {
      hideQTip(li.firstElementChild);
      li.remove();
      saveTempleSettings(false);
    }
  } finally {
    icon.classList.remove('fshSpinner');
    praying = false;
  }
}

// A click on a god prays; a click anywhere else follows the link to the temple.
function prayToGods(e) {
  const myGod = e.target.dataset?.praytype;
  if (!myGod) return;
  e.preventDefault();
  if (!praying) void pray(myGod); // skipcq: JS-0098
}

function displayDisconnectedFromGodsMessage() {
  insertHtmlBeforeEnd(getElementById('notifications'), godsNotification);
  on(getElementById('notification-fsh-temple'), 'click', prayToGods);
}

export async function checkTemple() {
  if (!calf.enableTempleAlert) return;
  const response =
    calf.cmd === 'temple' ? parseTemplePage(document) : await daTempleView();
  if (!response.s) return;
  const needToPray = response.r.pray_index === -1;
  if (needToPray) displayDisconnectedFromGodsMessage();
  saveTempleSettings(needToPray);
}

function checkLastUpdate(templeAlertLastUpdate) {
  return !templeAlertLastUpdate || now() > templeAlertLastUpdate;
}

function doWeNeedToParse() {
  if (checkLastUpdate(getValue('lastTempleCheck'))) checkTemple();
  else if (getValue('needToPray')) displayDisconnectedFromGodsMessage();
}

export function injectTempleAlert() {
  // Checks to see if the temple is open for business.
  if (!calf.enableTempleAlert || calf.cmd === 'temple' || jQueryNotPresent())
    return;
  doWeNeedToParse();
}
