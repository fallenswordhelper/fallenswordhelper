import './accordion.css';
import domReady from '../../common/domReady';
import fromEntries from '../../common/fromEntries';
import getElementById from '../../common/getElementById';
import jQueryNotPresent from '../../common/jQueryNotPresent';
import getValue from '../../system/getValue';
import isHuntMode from '../lookForHcsData/isHuntMode';
import { adjustHeight, injectItems } from './injectItems';
import theLinks from './leftHandLinks.json';
import navMenu from './navMenu';
import preFlight from './preFlight';

function updateQuestLink() {
  const lastActiveQuestPage = getValue('lastActiveQuestPage');
  if (getValue('storeLastQuestPage') && lastActiveQuestPage.length > 0) {
    getElementById('nav-character-questbook').href = lastActiveQuestPage;
  }
}

function updateScavLink() {
  const lastScavPage = getValue('lastScavPage');
  if (getValue('storeLastScavPage') && lastScavPage.length > 0) {
    getElementById('nav-actions-artisanship-scavenging').href = lastScavPage;
  }
}

function updateLinks() {
  updateQuestLink();
  updateScavLink();
}

function addLinks() {
  const linkConfig = theLinks.map((c) => [c, getValue(c)]);
  const hasLinks = linkConfig.some(([, b]) => b);
  if (hasLinks) injectItems(fromEntries(linkConfig));
  return hasLinks;
}

export default async function injectMenu() {
  // The menu and the guild id must both be on the page
  await domReady();
  if (!getElementById('nav') || jQueryNotPresent() || isHuntMode()) return;
  updateLinks();
  const hasLinks = addLinks();
  // The game measures the menu when it creates the widget. If that has already
  // happened, the heights need correcting for the added links.
  const { theNav, myNav } = await preFlight();
  if (theNav && myNav) {
    if (hasLinks) adjustHeight(theNav, myNav);
    navMenu(myNav);
  }
}
