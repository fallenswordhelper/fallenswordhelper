import defaults from '../support/dataObj.json';
import { arenaFilter } from './assets';
import flagFilters from './flagFilters';
import { changeLvls, getOpts, hideMoves, resetLvls } from './setOpts';

function hideMovesCheckbox(aTable) {
  // jQuery
  const fshHideMoves = $('#fshHideMoves', aTable);
  if (getOpts()?.hideMoves != null) {
    // skipcq: JS-0050
    fshHideMoves.prop('checked', getOpts().hideMoves);
  }
  fshHideMoves.on('click', hideMoves);
}

function genericUpdate(label, aTable, optProp, defProp) {
  // jQuery
  const $thisControl = $(`#${label}`, aTable);
  $thisControl.val(getOpts()?.[optProp] ?? defaults[defProp]);
}

function minLvlValue(aTable) {
  genericUpdate('fshMinLvl', aTable, 'minLvl', 'arenaMinLvl');
}

function maxLvlValue(aTable) {
  genericUpdate('fshMaxLvl', aTable, 'maxLvl', 'arenaMaxLvl');
}

function eventHandlers(aTable) {
  $('#fshMinLvl, #fshMaxLvl', aTable).on('input', changeLvls);
  $('#fshReset', aTable).on('click', resetLvls);
}

export default function filterHeader() {
  // jQuery
  // A 20px gap above the tabs. The filters fit it, so the page doesn't move
  const theRow = $('#pCC > table > tbody > tr:nth-child(4)');
  const aTable = $(arenaFilter);
  hideMovesCheckbox(aTable);
  minLvlValue(aTable);
  maxLvlValue(aTable);
  eventHandlers(aTable);
  flagFilters($('#fshFlagFilters', aTable)[0], $('#fshReset', aTable)[0]);
  $('td', theRow).append(aTable);
}
