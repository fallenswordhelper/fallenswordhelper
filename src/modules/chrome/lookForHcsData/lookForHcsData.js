import getElementById from '../../common/getElementById';
import jsonParse from '../../common/jsonParse';
import task from '../../support/task';
import getValue from '../../system/getValue';
import injectHelperMenu from '../helperMenu/injectHelperMenu';
import replaceKeyHandler from '../keyHandler/replaceKeyHandler';
import gameHelpLink from './gameHelpLink';
import startChrome from './startChrome';

function prepareEnv() {
  if (getValue('gameHelpLink')) {
    task(3, gameHelpLink);
  }
  task(3, replaceKeyHandler);
  startChrome();
  if (!getValue('hideHelperMenu')) {
    task(3, injectHelperMenu);
  }
}

function findHcsData() {
  const hcsHtml = getElementById('html');
  if (hcsHtml?.dataset) {
    return hcsHtml.dataset.hcs;
  }
}

function lookForUi(hcsData) {
  const thisJson = jsonParse(hcsData);
  if (thisJson?.['new-ui']) {
    prepareEnv();
  }
}

export default function lookForHcsData() {
  const hcsData = findHcsData();
  if (hcsData) {
    lookForUi(hcsData);
  }
}
