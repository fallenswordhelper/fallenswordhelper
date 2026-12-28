import { init as guildActivity } from '../../../notepad/guildTracker/guildActivity';
import task from '../../../support/task';
import getValue from '../../../system/getValue';
import activeWantedBounties from '../../activeWantedBounties/activeWantedBounties';
import allyEnemy from '../../allyEnemy/allyEnemy';
import injectLevelupCalculator from '../../calcs/injectLevelupCalculator';
import injectStaminaCalculator from '../../calcs/injectStaminaCalculator';
import dailyQuest from '../../dailyQuest';
import fsbox from '../../fsbox/fsbox';
import interceptQuickBuff from '../../interceptQuickBuff';
import messaging from '../../messaging/messaging';
import injectComposeAlert from '../../notification/injectComposeAlert';
import injectJoinAllLink from '../../notification/injectJoinAllLink';
import { injectTempleAlert } from '../../notification/templeAlert';
import { injectUpgradeAlert } from '../../notification/upgradeAlert';
import scoutTowerLink from '../../scoutTowerLink';
import statBarLinks from '../../statBarLinks';
import addGuildInfoWidgets from '../../widgets/addGuildInfoWidgets';
import addOnlineAlliesWidgets from '../../widgets/addOnlineAlliesWidgets';
import moveRHSBoxToLHS from './moveRHSBoxToLHS';
import moveRHSBoxUpOnRHS from './moveRHSBoxUpOnRHS';
import seTracker from './seTracker';

function doMoveGuildList() {
  if (getValue('moveGuildList')) {
    moveRHSBoxUpOnRHS('minibox-guild');
  }
}

function doMoveAllyList() {
  if (getValue('moveOnlineAlliesList')) {
    moveRHSBoxUpOnRHS('minibox-allies');
  }
}

function doMoveFsBox() {
  if (getValue('moveFSBox')) {
    moveRHSBoxToLHS('minibox-fsbox');
  }
}

function doMoveDailyQuest() {
  if (getValue('moveDailyQuest')) {
    moveRHSBoxToLHS('minibox-daily-quest');
  }
}

function doMoveXmas() {
  if (getValue('moveXmasBox')) {
    moveRHSBoxToLHS('minibox-xmas');
  }
}

// Tasks run in this order, and it decides what players see. Alerts and boxes in
// the left column are appended, so they show in this order. Boxes in the right
// column move to the top, so the last one comes first.
const p3functions = [
  allyEnemy,
  addGuildInfoWidgets,
  addOnlineAlliesWidgets,
  injectComposeAlert,
  injectUpgradeAlert,
  injectTempleAlert,
  messaging,
  statBarLinks,
  injectStaminaCalculator,
  injectLevelupCalculator,
  fsbox,
  interceptQuickBuff,
  injectJoinAllLink,
  scoutTowerLink,
  guildActivity,
  seTracker,
  dailyQuest,
  activeWantedBounties,
  doMoveFsBox,
  doMoveDailyQuest,
  doMoveXmas,
  doMoveAllyList,
  doMoveGuildList,
];

export default function priorityThree() {
  p3functions.forEach((fn) => task(fn));
}
