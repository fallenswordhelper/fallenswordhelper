import './flagFilters.css';
import sendEvent from '../analytics/sendEvent';
import createButton from '../common/cElement/createButton';
import createSpan from '../common/cElement/createSpan';
import onclick from '../common/onclick';
import { getOpts, saveFilters } from './setOpts';

// Column and name. The cells hold '1' for a tick and '0' for a cross
const flags = [
  [4, 'Specials'],
  [5, 'Hell Forge'],
  [6, 'Epic'],
];

const states = [
  { text: 'any' },
  { text: 'only with', want: '1' },
  { text: 'only without', want: '0' },
];

const getState = (col) =>
  states.findIndex(({ want }) => want === getOpts().flags?.[col]);

function draw(btn, [col, name]) {
  const { text, want = '' } = states[getState(col)];
  const label = `${name}: ${text}`;
  btn.dataset.want = want;
  btn.dataset.tooltip = label;
  btn.setAttribute('aria-label', label);
}

function nextState(col) {
  const { want } = states[(getState(col) + 1) % states.length];
  saveFilters({ flags: { ...getOpts().flags, [col]: want } });
}

function makeButton(flag) {
  const btn = createButton({
    className: 'fshFlagFilter',
    textContent: flag[1],
  });
  btn.append(createSpan());
  draw(btn, flag);
  onclick(btn, () => {
    sendEvent('arena', 'flagFilter', flag[1]);
    nextState(flag[0]);
    draw(btn, flag);
  });
  return btn;
}

export default function flagFilters(target, resetBtn) {
  const buttons = flags.map(makeButton);
  target.append(...buttons);
  onclick(resetBtn, () => {
    saveFilters({ flags: {} });
    buttons.forEach((btn, i) => draw(btn, flags[i]));
  });
}
