import './injectJoinAllLink.css';
import daJoinAll from '../../_dataAccess/daJoinAll';
import daViewGroups from '../../_dataAccess/daViewGroups';
import sendEvent from '../../analytics/sendEvent';
import closest from '../../common/closest';
import on from '../../common/on';
import playerName from '../../common/playerName';
import querySelector from '../../common/querySelector';
import setText from '../../dom/setText';
import calf from '../../support/calf';
import getValue from '../../system/getValue';

let joining = false;

const smallEnough = (g) =>
  !calf.enableMaxGroupSizeToJoin || g.members.length < calf.maxGroupSizeToJoin;
const hasPlayer = (m) => m.name === playerName();
const isOpen = (g) => !g.members.find(hasPlayer);
const getId = (g) => g.id;

const underMax = () =>
  calf.enableMaxGroupSizeToJoin
    ? ` under ${calf.maxGroupSizeToJoin} members`
    : '';

function resultText(joined) {
  if (!joined) return `No open groups${underMax()}.`;
  return `Joined ${joined} group${joined === 1 ? '' : 's'}${underMax()}.`;
}

async function doJoinAll() {
  const json = await daViewGroups();
  if (!json?.s) return 'Could not load the groups.';
  const openGroups = json.r.filter(smallEnough).filter(isOpen).map(getId);
  if (openGroups.length) await daJoinAll(openGroups);
  return resultText(openGroups.length);
}

// In grid mode the game's MutationObserver copies the new text into data-tipped
// and destroys the link's qTip. It only builds another on mouseenter, so send
// one while the pointer is still there to show the new text straight away.
async function showText(text, content) {
  setText(text, content);
  await Promise.resolve(); // let the game's observer run first
  const link = content.closest('a');
  if (link?.matches(':hover')) {
    link.dispatchEvent(new MouseEvent('mouseover', { bubbles: true }));
  }
}

const isPlainClick = (e) =>
  e.button === 0 && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey;

async function handleClick(e) {
  const notification = closest('#notification-guild-group', e.target);
  if (!notification || !isPlainClick(e)) return;
  e.preventDefault();
  if (joining) return;
  joining = true;
  sendEvent('notification', 'Join All');
  const content = querySelector('.notification-content', notification);
  const icon = querySelector('.notification-icon', notification);
  icon?.classList.add('fshSpinner');
  try {
    await showText('Joining groups...', content);
    await showText(await doJoinAll(), content);
  } finally {
    icon?.classList.remove('fshSpinner');
    joining = false;
  }
}

// The game redraws the notifications every minute and can recreate the groups
// one, so leave its markup alone: take over the click, and show the size limit
// through a CSS variable that the stylesheet puts on the link as a badge.
export default function injectJoinAllLink() {
  if (!getValue('joinAllLink')) return;
  on(document.body, 'click', handleClick);
  if (calf.enableMaxGroupSizeToJoin) {
    document.documentElement.style.setProperty(
      '--fsh-join-max',
      `"<${calf.maxGroupSizeToJoin}"`,
    );
  }
}
