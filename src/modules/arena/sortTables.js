import './sortTables.css';
import sendEvent from '../analytics/sendEvent';
import closestTd from '../common/closestTd';
import createButton from '../common/cElement/createButton';
import getText from '../common/getText';
import numberIsNaN from '../common/numberIsNaN';
import onclick from '../common/onclick';
import arenaRows from './arenaRows';
import { getOpts, storeOpts } from './setOpts';

const stateCol = 3;
const rewardCol = 8;
const defaultSort = { col: 0, desc: false };

function sortValue(row, col) {
  const cell = row.cells[col];
  const text = cell.dataset.order ?? getText(cell).replace(/[#,\s]/g, '');
  const number = Number(text);
  return numberIsNaN(number) ? text : number;
}

function compare(col, a, b) {
  const [x, y] = [sortValue(a, col), sortValue(b, col)];
  return Number(x > y) - Number(x < y);
}

// State always comes first, so tournaments in progress stay together
const byState = (a, b) => compare(stateCol, a, b);

function bySort({ col, desc }) {
  const dir = desc ? -1 : 1;
  if (col === stateCol) return (a, b) => dir * byState(a, b);
  return (a, b) => byState(a, b) || dir * compare(col, a, b);
}

function showArrow(header, { col, desc }) {
  [...header.cells].forEach((cell, i) => {
    cell.classList.toggle('fshSortAsc', i === col && !desc);
    cell.classList.toggle('fshSortDesc', i === col && desc);
  });
}

// The game has no link for sorting by reward
function addRewardSort(header) {
  const cell = header.cells[rewardCol];
  const btn = createButton({ textContent: getText(cell).trim() });
  cell.replaceChildren(btn);
}

function sortTable(table, index) {
  const [body] = table.tBodies;
  const [header] = body.rows;
  let sort = getOpts().sort?.[index] ?? defaultSort;

  function draw() {
    // Ties keep the order of the previous sort
    body.append(...arenaRows(table).sort(bySort(sort)));
    showArrow(header, sort);
  }

  function handleClick(e) {
    const cell = closestTd(e.target);
    if (!cell?.querySelector('a, button')) return;
    // The game's links still work for opening in a new tab
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    sendEvent('arena', 'sortHandler');
    const col = cell.cellIndex;
    sort = { col, desc: col !== sort.col || !sort.desc };
    getOpts().sort = { ...getOpts().sort, [index]: sort };
    storeOpts();
    draw();
  }

  table.classList.add('fshArenaTable');
  header.classList.add('fshArenaHead');
  addRewardSort(header);
  onclick(header, handleClick);
  draw();
}

export default function sortTables(tables) {
  tables.forEach(sortTable);
}
