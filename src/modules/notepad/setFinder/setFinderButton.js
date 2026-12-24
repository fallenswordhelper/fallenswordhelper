import sendEvent from '../../analytics/sendEvent';
import createButton from '../../common/cElement/createButton';
import insertElement from '../../common/insertElement';
import onclick from '../../common/onclick';
import querySelector from '../../common/querySelector';
import mountSetFinder from './mountSetFinder.svelte';

function open() {
  sendEvent('Set Finder', 'Open');
  mountSetFinder();
}

export default function setFinderButton() {
  // Setup Combat Moves, View Completed Tournaments, Spend Arena Tokens
  const btnRow = querySelector('#pCC input.custombutton')?.parentElement;
  if (!btnRow) return;
  const btn = createButton({
    className: 'custombutton',
    textContent: 'Set Finder',
  });
  btnRow.append(' ');
  insertElement(btnRow, btn);
  onclick(btn, open);
}
