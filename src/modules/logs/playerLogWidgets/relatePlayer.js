import getTextTrim from '../../common/getTextTrim';
import relateName from './relateName';

export default async function relatePlayer(a) {
  return [a, await relateName(getTextTrim(a))];
}
