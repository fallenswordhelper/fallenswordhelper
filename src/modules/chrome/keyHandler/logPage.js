import navigateTo from '../../common/navigateTo';
import calf from '../../support/calf';
import { logUrl } from '../../support/constants';
import playerLog from '../pageSwitcher/loader/playerLog';
import expandMenu from './expandMenu';
import keyHandlerEvent from './keyHandlerEvent';

export default function logPage() {
  keyHandlerEvent('logPage');
  if (calf.useNewPlayerLog) {
    playerLog();
    return;
  }
  expandMenu('2');
  navigateTo(logUrl);
}
