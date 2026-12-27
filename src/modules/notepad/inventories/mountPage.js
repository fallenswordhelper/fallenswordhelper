import { mount, unmount } from 'svelte';
import sendEvent from '../../analytics/sendEvent';
import jQueryNotPresent from '../../common/jQueryNotPresent';
import runDefault from '../../common/runDefault';
import setInnerHtml from '../../dom/setInnerHtml';
import { pcc } from '../../support/layout';
import InventoryPage from './InventoryPage.svelte';

export default function mountPage(page) {
  if (jQueryNotPresent() || !pcc()) return;
  setInnerHtml('', pcc());
  const app = mount(InventoryPage, {
    props: {
      page,
      showOld() {
        sendEvent(page.title, 'Old version');
        void unmount(app); // skipcq: JS-0098
        void runDefault(import('../inventory/inventory')); // skipcq: JS-0098
      },
    },
    target: pcc(),
  });
}
