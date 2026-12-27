import deepClone from '../../common/deepClone';
import { get, set } from '../../system/idb';
import { defaultOptions, inventoryCheckAll } from '../inventory/assets';

const extraDefaults = { search: '', sort: { key: 'name', reverse: false } };

export async function loadOptions(storeKey) {
  return {
    ...deepClone(defaultOptions),
    ...extraDefaults,
    ...(await get(storeKey)),
  };
}

export function saveOptions(storeKey, options) {
  void set(storeKey, options); // skipcq: JS-0098
}

const isRarity = ([id]) => Number(id) >= 100;

export const allChecked = () => ({ ...inventoryCheckAll });
export const defaultChecked = () => ({ ...defaultOptions.checkedElements });
export const noneChecked = (checked) =>
  Object.fromEntries(Object.entries(checked).filter(isRarity));
export const { fshMaxLvl: defaultMax, fshMinLvl: defaultMin } = defaultOptions;
