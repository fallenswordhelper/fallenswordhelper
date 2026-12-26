import getApp from '../app/getApp';

// The game gives at most 100 players at a time
export default function daOnlinePlayers(offset, limit) {
  return getApp({ cmd: 'onlineplayers', limit, offset });
}
