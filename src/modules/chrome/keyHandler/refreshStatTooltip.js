import indexAjaxDoc from '../../ajax/indexAjaxDoc';
import getElementById from '../../common/getElementById';
import setInnerHtml from '../../dom/setInnerHtml';

const statsId = 'statbar-character-tooltip-stats';

// fsRefreshStats leaves these out, and the creature tooltips read them
export default async function refreshStatTooltip() {
  const current = getElementById(statsId);
  if (!current) return;
  const doc = await indexAjaxDoc({ cmd: 'profile' });
  const updated = doc && getElementById(statsId, doc);
  if (updated) setInnerHtml(updated.innerHTML, current);
}
