import log from './log';

export default function load(id, latest, limit) {
  return log({ subcmd: 'load', id, latest, limit });
}
