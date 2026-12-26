import { itemType } from '../../support/constants';
import normalise from './normalise';

const bullet = /^\s*(?:\d+[.)]|[-*\u2022])\s+/u;
const slot = new RegExp(
  String.raw`^\s*(?:${itemType.slice(0, 9).join('|')})\s*:`,
  'i',
);

const clean = (line) => line.replace(bullet, '').replace(slot, '').trim();

// Names separated by commas, new lines or both
export default function parseList(text) {
  const byKey = new Map(
    text
      .split(/[\n,]/)
      .map(clean)
      .filter(Boolean)
      .map((n) => [normalise(n), n]),
  );
  return [...byKey.values()];
}
