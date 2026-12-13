import defaults from '../../support/dataObj.json';
import fallback from '../../system/fallback';
import getValue from '../../system/getValue';

export const minInterval = 1;

// SE log poll interval in seconds, from the pref in minutes
export default function seInterval() {
  const mins = fallback(
    getValue('seTrackerInterval'),
    defaults.seTrackerInterval,
  );
  return Math.max(minInterval, mins) * 60;
}
