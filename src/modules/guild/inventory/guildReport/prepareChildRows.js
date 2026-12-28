import batch from '../../../common/batch';
import insertElement from '../../../common/insertElement';
import querySelectorAll from '../../../common/querySelectorAll';
import { pcc } from '../../../support/layout';
import makeFastRecall from './makeFastRecall';

const addFastRecall = (el) => insertElement(el, makeFastRecall(el));

export default function prepareChildRows() {
  if (!pcc()) {
    return;
  }
  const cells = querySelectorAll(
    '#pCC table table tr:not(.fshHide) td:nth-of-type(3n)',
  );
  void batch(cells, addFastRecall); // skipcq: JS-0098
}
