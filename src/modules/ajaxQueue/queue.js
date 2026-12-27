import pipeRecallToQueue from './pipeRecallToQueue';
import pipeTakeToQueue from './pipeTakeToQueue';

let dfr = Promise.resolve();

async function previous(prm) {
  try {
    await prm;
  } catch {
    // Whoever queued it handles the failure. The next action still runs.
  }
}

export function queueTakeItem(invId, action) {
  // You have to chain them because they could be modifying the backpack
  dfr = pipeTakeToQueue(invId, action, previous(dfr));
  return dfr;
}

export function queueRecallItem(invId, playerId, mode, action) {
  // You have to chain them because they could be modifying the backpack
  dfr = pipeRecallToQueue([invId, playerId, mode, action, previous(dfr)]);
  return dfr;
}
