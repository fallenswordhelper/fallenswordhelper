import splitTime from '../../common/splitTime';
import { realtimeSecs } from '../../support/now';

// The two largest units, for example '3d 4h'
export default function formatIdle(lastLogin) {
  if (!lastLogin) return '30d+'; // last_login is false over 30 days
  const [days, hours, mins] = splitTime(
    Math.max(0, realtimeSecs() - lastLogin),
  );
  if (days) return `${days}d ${hours}h`;
  if (hours) return `${hours}h ${mins}m`;
  return `${mins}m`;
}
