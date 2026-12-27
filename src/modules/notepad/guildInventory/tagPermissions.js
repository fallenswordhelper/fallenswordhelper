import daRanksView from '../../_dataAccess/daRanksView';
import bitwiseAnd from '../../common/bitwiseAnd';
import devStdOut from '../../support/devStdOut';

const tag = 0x4000; // Can Tag Items
const untag = 0x10000; // Can Un-Tag Items

async function myPermissions(me) {
  try {
    const ranks = await daRanksView();
    const myRank = ranks?.r?.find((rank) =>
      rank?.members?.some(({ id }) => id === me),
    );
    return myRank?.permissions ?? 0;
  } catch (e) {
    devStdOut(e);
    return 0;
  }
}

export default async function tagPermissions(me) {
  const permissions = await myPermissions(me);
  return {
    mayTag: bitwiseAnd(permissions, tag) !== 0,
    mayUntag: bitwiseAnd(permissions, untag) !== 0,
  };
}
