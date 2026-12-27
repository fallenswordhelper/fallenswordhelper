import profile from '../../_dataAccess/export/profile';
import delay from '../../common/delay';
import { SECONDS_PER_DAY } from '../../support/constants';
import devStdOut from '../../support/devStdOut';
import { realtimeSecs } from '../../support/now';
import { getActivity } from '../guildTracker/activityStore';
import { max, utc } from '../guildTracker/indexConstants';

// All of FSH shares about five requests a second, so leave most of them free
const pauseMs = 500;

// Guild Tracker gets it from the same profiles, so use that if it is recent
async function fromTracker(members) {
  const { members: tracked } = await getActivity();
  const oldest = realtimeSecs() - SECONDS_PER_DAY;
  return members.flatMap(({ id, name }) => {
    const last = tracked[name]?.at(-1);
    return last?.[utc] > oldest && last[max] ? [[id, last[max]]] : [];
  });
}

async function fromProfile({ id, name }) {
  try {
    const prof = await profile(name, true);
    return [id, prof?.stamina];
  } catch (e) {
    devStdOut(e);
    return [id];
  }
}

// The game's member lists have no maximum stamina, or one without bonuses.
// found is called with [id, stamina] pairs as they arrive.
export default async function loadStamina(members, found, isWanted) {
  const tracked = await fromTracker(members);
  if (!isWanted()) return;
  found(tracked);
  const known = new Set(tracked.map(([id]) => id));
  const others = members.filter(({ id }) => !known.has(id));
  for (const member of others) {
    if (!isWanted()) return;
    found([await fromProfile(member)]);
    await delay(pauseMs);
  }
}
