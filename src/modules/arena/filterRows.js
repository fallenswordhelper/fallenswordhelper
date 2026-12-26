import getText from '../common/getText';
import { lvlTest, playerLvlTest } from '../common/lvlTests';
import querySelectorArray from '../common/querySelectorArray';
import intValue from '../system/intValue';
import arenaRows from './arenaRows';
import { tableSelector } from './assets';

const levelCol = 7;

function noMatches() {
  const cell = document.createElement('td');
  cell.className = 'fshCenter';
  cell.colSpan = 10;
  cell.textContent = 'No matching tournaments';
  return cell;
}

function getFooter(table) {
  if (!table.tFoot) table.createTFoot().insertRow().append(noMatches());
  return table.tFoot;
}

function isShown(row, { hideMoves, maxLvl, minLvl }) {
  if (hideMoves && row.classList.contains('moveMax')) return false;
  const level = intValue(getText(row.cells[levelCol]));
  return lvlTest(playerLvlTest, level, minLvl, maxLvl);
}

function filterTable(opts, table) {
  const rows = arenaRows(table);
  rows.forEach((row) => {
    row.hidden = !isShown(row, opts);
  });
  getFooter(table).hidden = rows.some((row) => !row.hidden);
}

export default function filterRows(opts) {
  querySelectorArray(tableSelector).forEach((table) => {
    filterTable(opts, table);
  });
}
