import indexAjaxDoc from '../ajax/indexAjaxDoc';
import sendEvent from '../analytics/sendEvent';
import cElement from '../common/cElement/cElement';
import createDiv from '../common/cElement/createDiv';
import createInput from '../common/cElement/createInput';
import getText from '../common/getText';
import interceptSubmit from '../common/interceptSubmit';
import querySelector from '../common/querySelector';
import { pcc } from '../support/layout';

const pageInputValue = () => Number(querySelector('#pCC #page').value);
let pageId = pageInputValue();

const lastPage = getText(
  querySelector('#pCC input[value=Go]').parentNode.previousElementSibling,
).replace(/\D/g, '');

const inputTr = querySelector('#pCC #page').closest('tr');

const getTarget = (context = document) =>
  querySelector('#pCC input[value=Go]', context).closest('tr');

function createSpinner() {
  const spinner = createDiv();
  spinner.style.cssText = `
    animation: fshSpinner 0.6s linear infinite;
    border: 2px solid #ccc;
    border-radius: 50%;
    border-top-color: #07d;
    height: 8px;
    width: 8px;
    margin: 0px 4px;
    display: none;
  `;
  return spinner;
}

const spinner = createSpinner();

// So that Back from a tournament returns to the same page of the list
function updateUrl() {
  const url = new URL(location.href);
  url.searchParams.set('page', pageId);
  history.replaceState(history.state, '', url);
}

async function gotoPage(page) {
  if (page === pageId) {
    return;
  }
  pageId = page;

  inputTr.querySelector('#page').value = page;
  spinner.style.display = 'inline-block';
  const doc = await indexAjaxDoc({
    cmd: 'arena',
    subcmd: 'completed',
    page: pageId,
  });
  getTarget(doc).replaceWith(inputTr);
  const newPcc = querySelector('#pCC', doc);
  querySelector('#pCC').replaceWith(newPcc);
  interceptSubmit(newPcc);
  updateUrl();
  spinner.style.display = 'none';
}

function gotoFirstPage() {
  sendEvent('arena completed', 'gotoFirstPage');
  gotoPage(1);
}

function gotoLastPage() {
  sendEvent('arena completed', 'gotoLastPage');
  gotoPage(lastPage);
}

function gotoPrevPage() {
  gotoPage(Math.max(1, pageId - 1));
}

function gotoNextPage() {
  gotoPage(Math.min(pageId + 1, lastPage));
}

function createButton(value, onclick) {
  return createInput({
    value,
    onclick,
    type: 'button',
  });
}

function createButtonsTd() {
  const inputTd = cElement('td');
  inputTd.append(
    createButton('Go', () => gotoPage(pageInputValue())),
    createButton('<<', gotoFirstPage),
    ' ',
    createButton('<', gotoPrevPage),
    ' ',
    createButton('>', gotoNextPage),
    ' ',
    createButton('>>', gotoLastPage),
  );
  return inputTd;
}

export default function completedArenas() {
  if (!pcc() || !querySelector('#page')) return;

  getTarget().children[1].replaceWith(createButtonsTd());

  const td = querySelector('#pCC #page').closest('td');
  td.insertBefore(spinner, td.firstChild);

  interceptSubmit();
}
