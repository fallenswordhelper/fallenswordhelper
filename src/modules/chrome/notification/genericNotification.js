import './genericNotification.css';
import sendEvent from '../../analytics/sendEvent';
import createAnchor from '../../common/cElement/createAnchor';
import createLi from '../../common/cElement/createLi';
import getElementById from '../../common/getElementById';
import insertElement from '../../common/insertElement';
import onclick from '../../common/onclick';

// The ids follow the game's notification-<name> and notification-icon-<name>
// pattern, so the icon can be styled the same way as the game's own.
export default function genericNotification(eventAction, text, url, name) {
  const li = createLi({ className: 'notification' });
  const iconId = name ? ` id="notification-icon-${name}"` : '';
  if (name) li.id = `notification-${name}`;
  const anchor = createAnchor({
    href: url,
    innerHTML: `<span${iconId} class="notification-icon"></span><p class="notification-content">${text}</p>`,
  });
  onclick(anchor, () => {
    sendEvent('notification', eventAction);
  });
  insertElement(li, anchor);
  insertElement(getElementById('notifications'), li);
}
