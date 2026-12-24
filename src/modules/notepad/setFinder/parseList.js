import { itemType } from '../../support/constants';
import normalise from './normalise';

const bullet = /^\s*(?:\d+[.)]|[-*\u2022])\s+/;
const slot = new RegExp(`^\\s*(?:${itemType.slice(0, 9).join('|')})\\s*:`, 'i');

const clean = (line) => line.replace(bullet, '').replace(slot, '').trim();

// One name per line, or a single line separated by commas
export default function parseList(text) {
  const lines = text.trim().split(/\r?\n/);
  const names = lines.length === 1 ? lines[0].split(',') : lines;
  const byKey = new Map(
    names
      .map(clean)
      .filter(Boolean)
      .map((n) => [normalise(n), n]),
  );
  return [...byKey.values()];
}
