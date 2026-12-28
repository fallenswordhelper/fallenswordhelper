import task from '../support/task';

const sliceMs = 5;

const nextTurn = () =>
  new Promise((resolve) => {
    task(resolve);
  });

// Calls doFn on every item, giving the browser a turn every few milliseconds.
// Resolves when all the items are done.
export default async function batch(items, doFn) {
  let limit = performance.now() + sliceMs;
  for (let i = 0; i < items.length; i += 1) {
    if (performance.now() >= limit) {
      await nextTurn();
      limit = performance.now() + sliceMs;
    }
    doFn(items[i], i, items);
  }
}
