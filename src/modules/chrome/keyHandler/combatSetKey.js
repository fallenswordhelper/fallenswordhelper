import daUseCombatSet from '../../_dataAccess/daUseCombatSet';
import daViewCombatSet from '../../_dataAccess/daViewCombatSet';
import dynamicAlert from '../../alert/dynamicAlert';
import getElementById from '../../common/getElementById';
import navigateTo from '../../common/navigateTo';
import { defSubcmd, profileUrl } from '../../support/constants';
import expandMenu from './expandMenu';
import hotkeySet from './hotkeySet';
import keyHandlerEvent from './keyHandlerEvent';
import refreshStatTooltip from './refreshStatTooltip';

const jsonTests = [
  (json) => json?.s,
  (json, itemIndex) => json.r?.length > itemIndex,
];

const goodData = (itemIndex, json) =>
  jsonTests.every((fn) => fn(json, itemIndex));

// Your own profile shows what you are wearing, so it has to reload
const onOwnProfile = () => getElementById('profileCombatSetDiv');

function useOnProfile(id) {
  expandMenu('2');
  navigateTo(
    `${profileUrl + defSubcmd}managecombatset&submit=Use&combatSetId=${id}`,
  );
}

async function useInPlace({ id, name }) {
  const json = await daUseCombatSet(id);
  if (json?.s) {
    dynamicAlert(`Now wearing: ${name ?? 'combat set'}`);
    hotkeySet.set({ id });
    await refreshStatTooltip();
  } else {
    dynamicAlert(json?.e?.message ?? 'Server Error');
  }
}

export default async function combatSetKey(itemIndex) {
  const json = await daViewCombatSet();
  if (goodData(itemIndex, json)) {
    keyHandlerEvent('changeCombatSet');
    const combatSet = json.r[itemIndex];
    if (onOwnProfile()) {
      useOnProfile(combatSet.id);
    } else {
      await useInPlace(combatSet);
    }
  }
}
