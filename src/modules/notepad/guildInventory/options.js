import deepClone from '../../common/deepClone';
import { get, set } from '../../system/idb';
import { defaultOptions, inventoryCheckAll } from '../inventory/assets';

// Shared with the old page, so the filters carry over
const storeKey = 'fsh_guildinvmgr';

const extraDefaults = { search: '', sort: { key: 'name', reverse: false } };

export async function loadOptions() {
  return {
    ...deepClone(defaultOptions),
    ...extraDefaults,
    ...(await get(storeKey)),
  };
}

export function saveOptions(options) {
  void set(storeKey, options); // skipcq: JS-0098
}

const isRarity = ([id]) => Number(id) >= 100;

export const allChecked = () => ({ ...inventoryCheckAll });
export const defaultChecked = () => ({ ...defaultOptions.checkedElements });
export const noneChecked = (checked) =>
  Object.fromEntries(Object.entries(checked).filter(isRarity));
export const { fshMaxLvl: defaultMax, fshMinLvl: defaultMin } = defaultOptions;
