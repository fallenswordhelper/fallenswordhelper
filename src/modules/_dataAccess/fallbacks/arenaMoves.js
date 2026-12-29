import indexAjaxDoc from '../../ajax/indexAjaxDoc';
import closestTd from '../../common/closestTd';
import getTextTrim from '../../common/getTextTrim';
import querySelectorArray from '../../common/querySelectorArray';
import regExpFirstCapture from '../../common/regExpFirstCapture';
import getCustomUrlParameter from '../../system/getCustomUrlParameter';

// "1 / 3" is 1 free of 3 owned. Basic Attack is "Unlimited".
const getMax = (td) =>
  Number(regExpFirstCapture(/\/\s*(?<max>\d+)$/, getTextTrim(td)) ?? Infinity);

function toMove(a) {
  const td = closestTd(a);
  return {
    id: getCustomUrlParameter(a.href, 'move_id'),
    max: getMax(td),
    name: getTextTrim(td.querySelector('b')),
  };
}

// The game's Select Move page. It lists the same moves for every slot.
export default async function arenaMoves() {
  const doc = await indexAjaxDoc({
    cmd: 'arena',
    subcmd: 'pickmove',
    slot_id: 0,
  });
  if (!doc) return [];
  return querySelectorArray('#pCC a[href*="move_id="]', doc).map(toMove);
}
