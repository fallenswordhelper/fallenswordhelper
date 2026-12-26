export const tableSelector = '#arenaTypeTabs table[width="635"]';
export const arenaFilter =
  '<table width="100%" style="border-spacing: 0"><tbody><tr><td>' +
  '<span class="fshBlue"><input id="fshHideMoves" type="checkbox">' +
  '&nbsp;Hide Completed Moves</span></td>' +
  '<td id="fshFlagFilters" align="center"></td><td align="right">' +
  '<span class="fshBlue">Min lvl:&nbsp;<input id="fshMinLvl" class="fshNumberInput" type="number" min="0">' +
  '&nbsp;Max lvl:&nbsp;<input id="fshMaxLvl" class="fshNumberInput" type="number" min="0">&nbsp;&nbsp;' +
  '<input id="fshReset" class="custombutton" type="button" ' +
  'value="Reset"></span></td></tr></tbody></table>';
export const fshArenaKey = 'fsh_arena';
export const moveRe = /\/arena\/(?<move>\d+)\.png/;
