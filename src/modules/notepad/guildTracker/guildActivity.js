import ranksView from '../../_dataAccess/fallbacks/ranksView';
import delay from '../../common/delay';
import jQueryPresent from '../../common/jQueryPresent';
import {
  defEnableGuildActivityTracker,
  GUILD_ACTIVITY_BATCH_SIZE,
  MIN_UPDATE_INTERVAL_SECS,
  MS_PER_SECOND,
} from '../../support/constants';
import devStdOut from '../../support/devStdOut';
import { realtimeSecs } from '../../support/now';
import getValue from '../../system/getValue';
import { getActivity, updateActivity } from './activityStore';
import { fetchProfiles, recordProfiles } from './memberDataProcessor';
import { getMembersNeedingUpdate, secondsToWait } from './schedule';

const errorWait = 60;
// Long waits are split up, as timers can't be trusted in inactive tabs
const longestWait = 300;
const membersMaxAge = 300;

let controller = null;
let members = [];
let membersLoaded = 0;

const pause = (secs) => delay(Math.min(secs, longestWait) * MS_PER_SECOND);

async function loadMembers() {
  const ranks = await ranksView();
  if (!ranks.s) throw new Error('Failed to get guild members');
  members = ranks.r.flatMap((rank) => rank.members);
  membersLoaded = realtimeSecs();
}

async function collect(signal) {
  // Levels and guild XP come from here, so they need to be recent
  if (realtimeSecs() - membersLoaded > membersMaxAge) await loadMembers();
  const batch = getMembersNeedingUpdate(members, await getActivity()).slice(
    0,
    GUILD_ACTIVITY_BATCH_SIZE,
  );
  if (!batch.length) return;
  devStdOut(`Guild Tracker: checking ${batch.map(({ name }) => name)}`);
  const profiles = await fetchProfiles(batch);
  if (signal.aborted) return;
  await updateActivity((guildData) => recordProfiles(guildData, profiles));
}

async function nextStep(signal) {
  if (!membersLoaded) await loadMembers();
  // Read each time, as a purge, an import or another tab may have changed it
  const wait = secondsToWait(await getActivity(), members);
  if (wait > 0) {
    await pause(wait);
  } else if (!signal.aborted) {
    await collect(signal);
    await pause(MIN_UPDATE_INTERVAL_SECS);
  }
}

async function run(signal) {
  while (!signal.aborted) {
    try {
      await nextStep(signal);
    } catch (e) {
      devStdOut(`Guild Tracker: ${e.message}`);
      await pause(errorWait);
    }
  }
}

export function start() {
  if (controller || !jQueryPresent()) return;
  devStdOut('Guild Tracker: starting');
  // Each run has its own signal, so an old one can't carry on after a restart
  controller = new AbortController();
  void run(controller.signal); // skipcq: JS-0098
}

export function stop() {
  devStdOut('Guild Tracker: stopping');
  controller?.abort();
  controller = null;
}

export function init() {
  if (getValue(defEnableGuildActivityTracker)) start();
}
