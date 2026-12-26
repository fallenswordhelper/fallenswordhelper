import sendEvent from '../analytics/sendEvent';
import view from '../app/arena/view';
import all from '../common/all';
import getElementById from '../common/getElementById';
import interceptSubmit from '../common/interceptSubmit';
import jQueryNotPresent from '../common/jQueryNotPresent';
import querySelectorArray from '../common/querySelectorArray';
import { get } from '../system/idb';
import arenaFull from './arenaFull';
import { fshArenaKey, tableSelector } from './assets';
import filterHeader from './filterHeader';
import filterRows from './filterRows';
import orderData from './orderData';
import participants from './participants';
import { getOpts, setOpts, storeOpts } from './setOpts';
import sortTables from './sortTables';

function removeHiddenRows() {
  const hiddenRows = querySelectorArray(
    '#arenaTypeTabs tr[style="display: none;"]',
  );
  hiddenRows.forEach((n) => n.remove());
}

function process(arenaOpts, obj) {
  removeHiddenRows();
  const tables = querySelectorArray(tableSelector);
  setOpts(arenaOpts);
  orderData(tables);
  arenaFull(obj);
  filterHeader();
  storeOpts();
  sortTables(tables);
  filterRows(getOpts());
}

async function prepare() {
  const viewPrm = view().catch(() => ({}));
  const values = await all([get(fshArenaKey), get('fsh_arenaFull')]);
  process(...values);
  // Last, so the page doesn't wait for the server
  participants(await viewPrm);
}

export default function arena() {
  // jQuery
  if (jQueryNotPresent()) {
    return;
  }
  if (getElementById('arenaTypeTabs')) {
    interceptSubmit();
    void prepare(); // skipcq: JS-0098
  } else {
    sendEvent('arena', 'Join error screen ?');
  }
}
