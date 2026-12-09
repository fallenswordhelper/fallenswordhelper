import retryAjax from '../ajax/retryAjax';
import dynamicAlert from '../alert/dynamicAlert';
import sendEvent from '../analytics/sendEvent';
import getElementById from '../common/getElementById';
import getText from '../common/getText';
import onclick from '../common/onclick';
import confirm from '../modal/confirm.svelte';
import { indexPhp } from '../support/constants';
import createDocument from '../system/createDocument';
import getValue from '../system/getValue';

// Game 4.6 posts the re-roll from data-fs-post="index.php?fst=..&cmd=..",
// which carries the fst token and reroll_cost. Post the same data.
function postData(btn) {
  const { searchParams } = new URL(btn.dataset.fsPost, window.location.href);
  return { ...Object.fromEntries(searchParams), no_mobile: 1 };
}

async function reroll(btn) {
  const oldQuest = getElementById('minibox-daily-quest');
  if (!oldQuest) return;
  sendEvent('dailyQuest', 'reroll');
  // No retries: a repeat after a lost reply could spend FSP on a second roll
  const html = await retryAjax(
    { url: indexPhp, method: 'POST', data: postData(btn) },
    0,
  );
  if (!html) return;
  const doc = createDocument(html);
  const newQuest = getElementById('minibox-daily-quest', doc);
  if (newQuest) oldQuest.replaceWith(newQuest);
  // Game reports failures (e.g. not enough FSP) in #info-msg
  const info = doc.querySelector('#pCC #info-msg');
  if (info) dynamicAlert(getText(info));
}

async function interceptReRoll(e) {
  const btn = e.target;
  if (btn.id !== 'daily-quest-reroll-button' || !btn.dataset.fsPost) return;
  // Stop the game's own data-fs-post handler, which reloads the page
  e.stopPropagation();
  const canProceed = await confirm(
    btn.dataset.fsConfirm ||
      'Are you sure you want to re-roll the Daily Quest?',
  );
  if (canProceed) void reroll(btn); // skipcq: JS-0098
}

export default function dailyQuest() {
  if (!getValue('dailyQuestReRoll')) return;
  // Capture on document: the box may be on either side (moveDailyQuest)
  onclick(document, interceptReRoll, true);
}
