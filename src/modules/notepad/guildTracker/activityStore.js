import { get, update } from '../../system/idb';
import { fshGuildActivity } from './indexConstants';

const empty = () => ({ lastUpdate: 0, members: {} });

export async function getActivity() {
  return (await get(fshGuildActivity)) ?? empty();
}

// The tracker saves in the background, maybe in another tab too, so always
// change what is stored now, not a copy from earlier. fn can't be async.
export function updateActivity(fn) {
  return update(fshGuildActivity, (raw) => fn(raw ?? empty()));
}
