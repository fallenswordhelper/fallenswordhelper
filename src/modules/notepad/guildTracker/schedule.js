import {
  GUILD_ACTIVITY_RETRY_INTERVAL,
  GUILD_ACTIVITY_UPDATE_INTERVAL,
  MIN_UPDATE_INTERVAL_SECS,
  MIN_WAIT_TIME_SECS,
} from '../../support/constants';
import { realtimeSecs } from '../../support/now';
import { utc } from './indexConstants';

function dueTime({ failed, members }, name) {
  const last = members[name]?.at(-1);
  return Math.max(
    last ? last[utc] + GUILD_ACTIVITY_UPDATE_INTERVAL : 0,
    failed?.[name] ? failed[name] + GUILD_ACTIVITY_RETRY_INTERVAL : 0,
  );
}

export function getMembersNeedingUpdate(allMembers, guildData) {
  const now = realtimeSecs();
  return allMembers.filter(({ name }) => dueTime(guildData, name) <= now);
}

// How many seconds until the next batch
export function secondsToWait(guildData, allMembers) {
  const now = realtimeSecs();
  if (getMembersNeedingUpdate(allMembers, guildData).length) {
    return Math.max(0, guildData.lastUpdate + MIN_UPDATE_INTERVAL_SECS - now);
  }
  const nextDue = Math.min(
    ...allMembers.map(({ name }) => dueTime(guildData, name)),
  );
  return Math.max(MIN_WAIT_TIME_SECS, nextDue - now);
}
