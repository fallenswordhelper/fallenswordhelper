import markread from '../app/log/markread';

const maxIds = 100; // The most the API takes at a time

export default async function daPlayerLogRead(ids) {
  if (!ids.length) return true;
  const json = await markread(ids.slice(0, maxIds));
  if (!json?.s) return false;
  return daPlayerLogRead(ids.slice(maxIds));
}
