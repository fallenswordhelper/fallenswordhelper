import addCommas from '../../system/addCommas';

export default function plural(n, noun) {
  return `${addCommas(n)} ${noun}${n === 1 ? '' : 's'}`;
}
