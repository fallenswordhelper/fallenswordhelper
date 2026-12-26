import './advisor.css';
import sendEvent from '../../analytics/sendEvent';
import alpha from '../../common/alpha';
import createButton from '../../common/cElement/createButton';
import createDiv from '../../common/cElement/createDiv';
import createTFoot from '../../common/cElement/createTFoot';
import getTextTrim from '../../common/getTextTrim';
import sortHeader from '../../common/sortHeader';
import { get, set } from '../../system/idb';
import intValue from '../../system/intValue';

const advisorKey = 'fsh_advisor';
const defaultSort = { col: 0, desc: false };
const lvlCol = 1;
const rankCol = 2;
const textCols = [0, rankCol];

const isText = (col) => textCols.includes(col);

function compare(col, a, b) {
  const [x, y] = [a, b].map((row) => getTextTrim(row.cells[col]));
  return isText(col) ? alpha(x, y) : intValue(x) - intValue(y);
}

function addColumn(list, col, title, className) {
  const cell = list.tHead.rows[0].insertCell(col);
  cell.className = 'header';
  cell.align = 'center';
  cell.innerHTML = `<font size="1"><b>${title}</b></font>`;
  [...list.tBodies[0].rows].forEach((row) => {
    const td = row.insertCell(col);
    td.align = 'center';
    td.className = 'fshXSmall';
    // Its size is set in the css, so nothing moves when it is filled in
    td.append(createDiv({ className }));
  });
}

function makeButton(cell) {
  const label = cell.lastElementChild;
  const btn = createButton();
  label.replaceWith(btn);
  btn.append(label);
}

// The game puts the header and the total in the tbody with the members
function splitTable(list) {
  const { rows } = list;
  const total = rows[rows.length - 1];
  list.createTHead().append(rows[0]);
  const tfoot = createTFoot();
  tfoot.append(total);
  list.append(tfoot);
  total.cells[0].colSpan = 3;
}

export const memberName = (row) => getTextTrim(row.cells[0]);

// Adds the level and rank columns, still empty, and makes every column sort
export async function advisorTable(list) {
  splitTable(list);
  addColumn(list, lvlCol, 'Lvl', 'fshAdvLvl');
  addColumn(list, rankCol, 'Rank', 'fshAdvRank');
  list.classList.add('fshAdvisor');
  const [header] = list.tHead.rows;
  [...header.cells].forEach(makeButton);

  const [body] = list.tBodies;

  function draw({ col, desc }) {
    const dir = desc ? -1 : 1;
    // Ties keep the order of the previous sort
    body.append(...[...body.rows].sort((a, b) => dir * compare(col, a, b)));
  }

  function save(sort) {
    sendEvent('advisor', 'sort');
    set(advisorKey, sort);
  }

  const sort = (await get(advisorKey)) ?? defaultSort;
  return sortHeader({
    descFirst: (col) => !isText(col),
    draw,
    header,
    save,
    sort,
  });
}
