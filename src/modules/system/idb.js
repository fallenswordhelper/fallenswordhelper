import { openDB } from 'idb';
import devStdOut from '../support/devStdOut';

let dbPrm = Promise.resolve();
let initDb = false;

function getDb() {
  if (!initDb) {
    dbPrm = openDB('keyval-store', 1, {
      upgrade(db) {
        db.createObjectStore('keyval');
      },
    });
    initDb = true;
  }
  return dbPrm;
}

// Our own transaction, not db.get: when a read fails, the transaction aborts
// and idb's tx.done rejects. db.get never awaits tx.done, so that rejection
// would go unhandled.
export async function get(key) {
  try {
    const tx = (await getDb()).transaction('keyval');
    const [val] = await Promise.all([tx.store.get(key), tx.done]);
    return val;
  } catch (e) {
    devStdOut(e);
  }
}

export async function set(key, val) {
  try {
    return await (await getDb()).put('keyval', val, key);
  } catch (e) {
    devStdOut(e);
  }
}

// Nothing else can write in between, not even another tab. fn can't be async.
export async function update(key, fn) {
  try {
    const tx = (await getDb()).transaction('keyval', 'readwrite');
    const change = async () => tx.store.put(fn(await tx.store.get(key)), key);
    await Promise.all([change(), tx.done]);
  } catch (e) {
    devStdOut(e);
  }
}

export async function del(key) {
  try {
    return await (await getDb()).delete('keyval', key);
  } catch (e) {
    devStdOut(e);
  }
}
