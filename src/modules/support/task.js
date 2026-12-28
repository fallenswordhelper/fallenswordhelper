import Honeybadger from '@honeybadger-io/js';

const queue = [];
const { port1, port2 } = new MessageChannel();

// One message per task, so the browser can paint or handle input between them
port1.onmessage = () => {
  try {
    queue.shift()();
  } catch (e) {
    Honeybadger.notify(e, 'taskFailure');
  }
};

// Runs fn in a later turn of the event loop. Tasks run in the order added.
export default function task(fn, ...args) {
  queue.push(() => fn(...args));
  port2.postMessage(0);
}
