import getApp from '../getApp';

export default function log(data) {
  return getApp({ cmd: 'log', ...data });
}
