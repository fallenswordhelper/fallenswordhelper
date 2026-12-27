import './bioWidgets.css';
import createDiv from '../../common/cElement/createDiv';
import createInput from '../../common/cElement/createInput';
import getElementById from '../../common/getElementById';
import insertElement from '../../common/insertElement';
import insertHtmlBeforeEnd from '../../common/insertHtmlBeforeEnd';
import insertTextBeforeEnd from '../../common/insertTextBeforeEnd';
import on from '../../common/on';
import onclick from '../../common/onclick';
import setInnerHtml from '../../dom/setInnerHtml';
import calf from '../../support/calf';
import { pcc } from '../../support/layout';
import getValue from '../../system/getValue';
import setValue from '../../system/setValue';
import testQuant from '../../system/testQuant';
import bioEvtHdl from './bioEvtHdl';
import render from './render';

let bioEditLines = 0;
let textArea = 0;
let previewArea = 0;
let theBox = 0;

const basicTagReplacements = [
  [/</g, '&lt'],
  [/>/g, '&gt'],
  [/\n/g, '<br>'],
  [/\[(?<type>\/?[biu])\]/g, '<$1>'],
  [/\\\\/g, '&#92'],
  [/\\/g, ''],
];

const guildTagReplacements = [
  [/\[(?<type>\/?block)\]/g, '<$1quote>'],
  [/\[list\]/g, '<ul class="list">'],
  [/\[\/list\]/g, '</ul>'],
  [/\[\*\](?<line>[^[]*)/g, '<li>$1</li>'],
];

function replaceTag(acc, re) {
  return acc.replace(re[0], re[1]);
}

function replaceTags(inputText, ary) {
  return ary.reduce(replaceTag, inputText);
}

function convertTextToHtml(inputText) {
  let ret = replaceTags(inputText, basicTagReplacements);
  if (calf.cmd === 'guild') {
    ret = replaceTags(ret, guildTagReplacements);
  }
  return ret;
}

function bioPreview() {
  let widthClass = 'fshBioProfile';
  if (calf.cmd === 'guild') {
    widthClass = calf.subcmd === 'hall' ? 'fshBioHall' : 'fshBioGuild';
  }
  const previewContainer = createDiv({
    className: `fshBioContainer ${widthClass}`,
  });
  const previewHeader = createDiv({
    className: 'fshBioHeader fshBioInner',
    // Only a td gets the heading colour of the player's theme
    innerHTML:
      '<table><tbody><tr><td class="header">Preview</td></tr></tbody></table>',
  });
  insertElement(previewContainer, previewHeader);
  previewArea = createDiv({ className: 'fshBioPreview fshBioInner' });
  insertElement(previewContainer, previewArea);
  insertElement(textArea.parentNode, previewContainer);
}

function bioWords() {
  if (calf.cmd === 'profile') {
    // Add description text for the new tags
    insertHtmlBeforeEnd(
      pcc(),
      '<div>' +
        '`~This will allow FSH Script users to select buffs from your bio~`<br>' +
        'You can use the [cmd] tag as well to determine where to put the "Ask ' +
        'For Buffs" button<br><br><blockquote><ul class="list">' +
        '<li>Note 1: The ` and ~ characters are on the same key on US QWERTY ' +
        'keyboards. ` is <b>NOT</b> an apostrophe.</li>' +
        '<li>Note 2: Inner text will not contain special characters ' +
        '(non-alphanumeric).</li>' +
        '<li>P.S. Be creative with these! Wrap your buff pack names in ' +
        'them to make buffing even easier!</li>' +
        '</ul></blockquote></div>',
    );
  }
}

function changeHeight() {
  const boxVal = testQuant(theBox.value);
  if (boxVal) {
    bioEditLines = boxVal;
    setValue('bioEditLines', boxVal);
    textArea.rows = bioEditLines;
  }
}

function bioHeight() {
  const bioEditLinesDiv = createDiv({ innerHTML: '<br>Display ' });
  theBox = createInput({
    min: 1,
    max: 99,
    type: 'number',
    value: bioEditLines,
  });
  insertElement(bioEditLinesDiv, theBox);
  insertTextBeforeEnd(bioEditLinesDiv, ' Lines ');
  const saveLines = createInput({
    className: 'custombutton',
    value: 'Update Rows To Show',
    type: 'button',
  });
  onclick(saveLines, changeHeight);
  insertElement(bioEditLinesDiv, saveLines);
  insertElement(pcc(), bioEditLinesDiv);
}

function updateBioCharacters() {
  const bioContents = convertTextToHtml(textArea.value);
  const rendered = render(bioContents);
  setInnerHtml(rendered || bioContents, previewArea);
}

export default function bioWidgets() {
  bioEditLines = getValue('bioEditLines');
  textArea = getElementById('textInputBox');
  if (!textArea) {
    return;
  }
  bioPreview();
  bioWords();
  bioHeight();
  textArea.rows = bioEditLines;
  if (calf.cmd === 'profile') {
    onclick(textArea.parentNode, bioEvtHdl);
  }
  on(textArea, 'keyup', updateBioCharacters);
  // Force the preview area to render
  updateBioCharacters();
}
