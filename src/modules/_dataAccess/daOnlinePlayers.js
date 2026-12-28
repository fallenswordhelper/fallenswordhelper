import getApp from '../app/getApp';

export default function daOnlinePlayers(offset, limit) {
  return getApp({ cmd: 'onlineplayers', limit, offset });
}
