import daArenaPickMove from '../../_dataAccess/daArenaPickMove';
import arenaMoves from '../../_dataAccess/fallbacks/arenaMoves';
import sendEvent from '../../analytics/sendEvent';
import all from '../../common/all';
import getArrayByTagName from '../../common/getArrayByTagName';
import jQueryNotPresent from '../../common/jQueryNotPresent';
import navigateTo from '../../common/navigateTo';
import partial from '../../common/partial';
import regExpFirstCapture from '../../common/regExpFirstCapture';
import { arenaUrl, defTable, oldActionSpinner } from '../../support/constants';
import { moveRe } from '../assets';
import limitMoves from './limitMoves';
import moveOptions from './moveOptions';

const oldMoves = [];
let imgNodes = 0;
let selectRow = 0;

function doPickMove(moveId, slotId) {
  const newMoveId = moveId === 'x' ? 0 : Number(moveId) + 1;
  return daArenaPickMove(newMoveId, slotId);
}

function value(el) {
  return el.value;
}

function getAllMoves() {
  return getArrayByTagName('select', selectRow).map(value);
}

function resetMove(val, ind) {
  if (val === oldMoves[ind]) {
    return;
  }
  imgNodes.eq(ind).attr({
    src: oldActionSpinner,
    width: '25',
    height: '25',
  });
  return doPickMove('x', ind);
}

function newMove(val, ind) {
  if (val === 'x' || val === oldMoves[ind]) {
    return;
  }
  return doPickMove(val, ind);
}

function pageRefresh() {
  navigateTo(`${arenaUrl}setup`);
}

async function changeMoves(newMoves) {
  const prm = newMoves.map(newMove);
  await all(prm);
  pageRefresh();
}

async function updateMoves() {
  // jQuery
  sendEvent('arena__setup', 'updateMoves');
  const newMoves = getAllMoves();
  const prm = newMoves.map(resetMove);
  await all(prm);
  changeMoves(newMoves);
}

function updateButton(table) {
  // jQuery
  const row = $(
    '<tr><td colspan=32 align=center ' +
      'style="padding-top: 2px;padding-bottom: 2px;">' +
      '<input class="custombutton" value="Update" type="button">' +
      '</td></tr>',
  );
  $('input', row).on('click', updateMoves);
  table.append(row);
}

const getMoveCode = (e) => regExpFirstCapture(moveRe, $(e).attr('src')) ?? 'x';

function makeDropDown(row, optionsHtml, _i, e) {
  // jQuery
  const html = $(optionsHtml);
  $(`option[value=${getMoveCode(e)}]`, html).prop('selected', true);
  // Not the move code: if it has no option, Update must leave the slot alone
  oldMoves.push($('select', html).val());
  row.append(html);
}

function pickerRow(table, moves) {
  // jQuery
  const row = $('<tr/>');
  selectRow = row.get(0);
  row.append('<td/>');
  imgNodes.each(partial(makeDropDown, row, moveOptions(moves)));
  table.append(row);
  limitMoves(selectRow);
  row.on('change', () => limitMoves(selectRow));
}

function getTable() {
  // jQuery
  return imgNodes.eq(0).closest(defTable).parent().closest(defTable);
}

async function selectMoves(evt) {
  // jQuery
  sendEvent('arena__setup', 'setupMoves');
  const node = $(evt.target).off();
  const moves = await arenaMoves();
  if (moves.length === 0) {
    node.on('click', selectMoves);
    return;
  }
  imgNodes = $('#pCC a[href*="=pickmove&"] img');
  const table = getTable();
  pickerRow(table, moves);
  $('img[src*="arena/bar_spacer."]', table).attr({ width: '15', height: '50' });
  updateButton(table);
}

export default function setupMoves() {
  // jQuery
  if (jQueryNotPresent()) {
    return;
  }
  const node = $('#pCC b:contains("Setup Combat Moves")');
  if (node.length !== 1) {
    return;
  }
  node.addClass('fshLink fshGreen');
  node.on('click', selectMoves);
}
