import { mount } from 'svelte';
import jQueryNotPresent from '../../common/jQueryNotPresent';
import setInnerHtml from '../../dom/setInnerHtml';
import { pcc } from '../../support/layout';
import InventoryPage from './InventoryPage.svelte';

export default function mountPage(page) {
  if (jQueryNotPresent() || !pcc()) return;
  setInnerHtml('', pcc());
  mount(InventoryPage, { props: { page }, target: pcc() });
}
