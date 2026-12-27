import isBoolean from '../common/isBoolean';
import isString from '../common/isString';
import { GMSTORAGE_PATH } from '../support/constants';
import devStdOut from '../support/devStdOut';

function storItem(name, type, value) {
  try {
    window.localStorage.setItem(GMSTORAGE_PATH + name, type + value);
  } catch (e) {
    // Usually the player's storage is full, which FSH can't do anything about
    devStdOut(e);
  }
}

const cold = [
  [
    isString,
    (name, value) => {
      storItem(name, 'S]', value);
    },
  ],
  [
    (e) => typeof e === 'number',
    (name, value) => {
      if (value.toString().indexOf('.') < 0) {
        storItem(name, 'N]', value);
      }
    },
  ],
  [
    isBoolean,
    (name, value) => {
      storItem(name, 'B]', value);
    },
  ],
];

export default function setValue(name, value) {
  const storType = cold.find((pair) => pair[0](value));
  if (storType) storType[1](name, value);
}
