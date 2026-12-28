import profile from '../../_dataAccess/export/profile';
import lastActivityToDays from '../../common/lastActivityToDays';
import {
  ACTIVE_PLAYER_THRESHOLD_DAYS,
  SECONDS_PER_DAY,
} from '../../support/constants';
import devStdOut from '../../support/devStdOut';
import { realtimeSecs } from '../../support/now';
import { act, created, cur, gxp, lvl, max, utc, vl } from './indexConstants';

function hasSignificantChanges(memberHistory, member, prof, daysSinceActivity) {
  if (memberHistory.length === 0) return true;

  const last = memberHistory.at(-1);
  const isActive = daysSinceActivity <= ACTIVE_PLAYER_THRESHOLD_DAYS;

  return (
    last[cur] !== prof.current_stamina ||
    last[lvl] !== member.level ||
    (isActive && last[max] !== prof.stamina) ||
    last[vl] !== member.vl ||
    last[gxp] !== (member.guild_xp || 0)
  );
}

function createMemberRecord(member, prof, daysSinceActivity) {
  const now = realtimeSecs();
  const record = [];
  record[act] = daysSinceActivity;
  record[cur] = prof.current_stamina;
  record[lvl] = member.level;
  record[max] = prof.stamina;
  record[utc] = now;
  record[vl] = member.vl;
  record[gxp] = member.guild_xp || 0;
  record[created] = now;

  return record;
}

function ensureMemberHistory(guildData, memberName) {
  if (!guildData.members[memberName]) {
    guildData.members[memberName] = [];
  }
  return guildData.members[memberName];
}

function updateExistingRecord(history, member, prof, daysSinceActivity) {
  const lastRecord = history.at(-1);
  lastRecord[act] = daysSinceActivity;
  lastRecord[cur] = prof.current_stamina;
  lastRecord[lvl] = member.level;
  lastRecord[max] = prof.stamina;
  lastRecord[utc] = realtimeSecs();
  lastRecord[vl] = member.vl;
  lastRecord[gxp] = member.guild_xp || 0;
  // Don't update [created] - keep original creation time for 24h check
}

function processMemberDataUpdate(member, prof, history) {
  const daysSinceActivity = lastActivityToDays(member.last_activity);
  const lastRecord = history.length > 0 ? history.at(-1) : null;

  const significantChanges = hasSignificantChanges(
    history,
    member,
    prof,
    daysSinceActivity,
  );

  if (!significantChanges) {
    lastRecord[utc] = realtimeSecs();
    lastRecord[act] = daysSinceActivity;
    devStdOut(
      `Guild Tracker: ${member.name} - no changes, updating check timestamp`,
    );
  } else {
    // Don't fall back to utc. Without created, treat the record as old, so that
    // a proper new one is added.
    const recordCreationTime = lastRecord?.[created];
    const recordIsOld =
      !recordCreationTime ||
      realtimeSecs() - recordCreationTime > SECONDS_PER_DAY;

    if (recordIsOld) {
      const record = createMemberRecord(member, prof, daysSinceActivity);
      history.push(record);
      devStdOut(
        `Guild Tracker: ${member.name} - significant changes + 24h elapsed, adding new record`,
      );
    } else {
      updateExistingRecord(history, member, prof, daysSinceActivity);
      devStdOut(
        `Guild Tracker: ${member.name} - significant changes, updating existing record`,
      );
    }
  }
}

async function fetchProfile({ name }) {
  try {
    const prof = await profile(name, true);
    // 0 is fine, they have just used all of their stamina
    if (Number.isFinite(prof?.current_stamina)) return prof;
    devStdOut(`Guild Tracker: No profile data for ${name}`);
  } catch (e) {
    devStdOut(`Guild Tracker: Failed to fetch ${name}: ${e.message}`);
  }
  return null;
}

export async function fetchProfiles(batch) {
  const profiles = [];
  for (const member of batch) {
    profiles.push([member, await fetchProfile(member)]);
  }
  return profiles;
}

// Members we couldn't read are noted, so they don't hold up the others
export function recordProfiles(guildData, profiles) {
  const failed = { ...guildData.failed };
  for (const [member, prof] of profiles) {
    if (prof) {
      delete failed[member.name];
      processMemberDataUpdate(
        member,
        prof,
        ensureMemberHistory(guildData, member.name),
      );
    } else {
      failed[member.name] = realtimeSecs();
    }
  }
  return { ...guildData, failed, lastUpdate: realtimeSecs() };
}
