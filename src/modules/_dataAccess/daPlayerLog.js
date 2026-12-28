import load from '../app/log/load';

const limit = 1000;

// Each chunk is oldest first. remaining_logs is 0 even when there are older
// entries, so a short chunk is the only sign of the end.
export default async function daPlayerLog(id = -1, latest = 1, acc = []) {
  const json = await load(id, latest, limit);
  if (!json?.s) return;
  const { logs } = json.r;
  const newAcc = logs.concat(acc);
  if (logs.length < limit) return newAcc;
  return daPlayerLog(logs[0].id, 0, newAcc);
}
