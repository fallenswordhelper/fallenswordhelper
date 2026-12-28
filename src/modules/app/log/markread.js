import log from './log';

export default function markread(ids) {
  return log({ subcmd: 'markread', id: ids });
}
