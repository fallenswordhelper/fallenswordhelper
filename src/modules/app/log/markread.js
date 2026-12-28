import log from './log';

// The API takes up to 100 ids at a time
export default function markread(ids) {
  return log({ subcmd: 'markread', id: ids });
}
