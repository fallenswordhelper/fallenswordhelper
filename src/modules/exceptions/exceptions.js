import Honeybadger from '@honeybadger-io/js';
import playerName from '../common/playerName';
import stdout from '../support/stdout';
import isString from '../common/isString';

// Checked against the message only. Errors from other scripts and from the
// game are dropped by hbBeforeNotify because FSH isn't in their stack.
const substrings = [
  'cross-origin frame',
  'dynamically imported module',
  'hcsBar',
  'layerClick',
  'MetaMask',
  'out of memory',
  'Permission denied to access object',
  'play method is not allowed',
  'provider is disconnected from all chains',
  'UnhandledPromiseRejectionWarning: 404',
  'UnhandledPromiseRejectionWarning: Unspecified reason',
  "(reading '$$')",
];

const dontSend = (msg) =>
  isString(msg) && substrings.some((ss) => msg.includes(ss));

// A frame line ends in :line:col, which the message line at the top of a
// Chrome stack usually doesn't, even when it quotes an FSH URL.
// Honeybadger has its own chunk (see vite.config.js). Its wrappers around
// other scripts' listeners and timers are served from FSH's URL, so frames
// in that chunk don't count as FSH's.
const isFshFrame = (line) =>
  line.includes('fallenswordhelper') &&
  !line.includes('/honeybadger-') &&
  /:\d+:\d+\)?$/.test(line.trim());

const hasFshFrame = (stack) =>
  isString(stack) && stack.split('\n').some(isFshFrame);

// Some errors have no stack we can use, so we can't tell whose they are and
// only the message list applies:
// - a promise rejected with something other than an Error: Honeybadger makes
//   up a stack from its own frames
// - an Error without a stack, such as an IndexedDB DOMException in Firefox:
//   Honeybadger puts in a placeholder frame
const noOwnStack = (notice) =>
  notice.name === 'window.onunhandledrejection' ||
  (isString(notice.stack) && notice.stack.includes('at ? (unknown:0)'));

function hbBeforeNotify(notice) {
  if (dontSend(notice.message)) return false;
  if (noOwnStack(notice)) return;
  if (!hasFshFrame(notice.stack)) return false;
}

function hbSetup() {
  Honeybadger.configure({
    apiKey: 'hbp_qQyOzugJoUNgE5xn8tHwTjvFuTXcB91ThqhP',
    environment: defineEnvironment,
    maxErrors: 20,
    revision: defineVersion,
  });
  const pid = playerName();
  if (pid) {
    Honeybadger.setContext({ user_id: pid });
  }
  Honeybadger.afterNotify((err) => {
    if (err) {
      return stdout(`Honeybadger notification failed: ${err}`);
    }
  });
  Honeybadger.beforeNotify(hbBeforeNotify);
}

export default function exceptions() {
  const hbEnabled = true;
  if (hbEnabled) hbSetup();
}
