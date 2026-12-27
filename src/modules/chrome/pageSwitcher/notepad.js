import runDefault from '../../common/runDefault';
import getValue from '../../system/getValue';
import buffLog from './loader/buffLog';
import combatLog from './loader/combatLog';
import creatureLog from './loader/creatureLog';
import fsboxlog from './loader/fsboxlog';
import guildLog from './loader/guildLog';
import injectAuctionSearch from './loader/injectAuctionSearch';
import injectFindBuffs from './loader/injectFindBuffs';
import injectFindOther from './loader/injectFindOther';
import quickExtract from './loader/quickExtract';
import quickLinksManager from './loader/quickLinksManager';
import quickwear from './loader/quickwear';
import recipeMgr from './loader/recipeMgr';
import reliclist from './loader/reliclist';

const blank = () => {
  if (defineUserIsDev) void runDefault(import('../../notepad/blank')); // skipcq: JS-0098
};
const inventory = () => {
  runDefault(import('../../notepad/inventory/inventory'));
};
const guildInventory = () => {
  if (getValue('betaOptIn')) {
    void runDefault(import('../../notepad/inventories/guildInventory')); // skipcq: JS-0098
  } else {
    inventory();
  }
};
const inventoryManager = () => {
  if (getValue('betaOptIn')) {
    void runDefault(import('../../notepad/inventories/inventoryManager')); // skipcq: JS-0098
  } else {
    inventory();
  }
};
const load = () => {
  runDefault(import('../../settings/load'));
};

const notepad = {
  showlogs: { '-': combatLog },
  invmanagernew: { '-': inventoryManager }, // active
  guildinvmgr: { '-': guildInventory }, // active
  recipemanager: { '-': recipeMgr },
  auctionsearch: { '-': injectAuctionSearch },
  quicklinkmanager: { '-': quickLinksManager },
  monsterlog: { '-': creatureLog },
  quickextract: { '-': quickExtract },
  quickwear: { '-': quickwear },
  fsboxcontent: { '-': fsboxlog },
  bufflogcontent: { '-': buffLog },
  newguildlog: { '-': guildLog }, // deprecated
  findbuffs: { '-': injectFindBuffs },
  findother: { '-': injectFindOther },
  savesettings: { '-': load }, // active
  reliclist: { '-': reliclist },
  '-': { '-': blank },
};

export default notepad;
