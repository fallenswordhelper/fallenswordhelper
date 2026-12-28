import sendEvent from '../analytics/sendEvent';
import closest from '../common/closest';
import hideQTip from '../common/hideQTip';
import hrefIs from '../common/hrefIs';
import on from '../common/on';
import { logUrl } from '../support/constants';
import playerLog from './pageSwitcher/loader/playerLog';

const isLogLink = hrefIs(logUrl);

function handleClick(e) {
  // Leave new tab and new window clicks to the browser
  if (e.ctrlKey || e.metaKey || e.shiftKey) return;
  const anchor = closest('a', e.target);
  if (isLogLink(anchor)) {
    sendEvent('useNewPlayerLog', 'Alter Href');
    e.preventDefault();
    playerLog();
    hideQTip(anchor);
  }
}

export default function useNewPlayerLog() {
  on(document.body, 'click', handleClick);
}
