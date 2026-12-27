import { mount, unmount } from 'svelte';
import sendEvent from '../../analytics/sendEvent';
import currentGuildId from '../../common/currentGuildId';
import jQueryNotPresent from '../../common/jQueryNotPresent';
import runDefault from '../../common/runDefault';
import setInnerHtml from '../../dom/setInnerHtml';
import { pcc } from '../../support/layout';
import GuildInventory from './GuildInventory.svelte';

export default function guildInventory() {
  if (jQueryNotPresent() || !pcc() || !currentGuildId()) return;
  setInnerHtml('', pcc());
  const app = mount(GuildInventory, {
    props: {
      showOld() {
        sendEvent('Guild Inventory', 'Old version');
        void unmount(app); // skipcq: JS-0098
        void runDefault(import('../inventory/inventory')); // skipcq: JS-0098
      },
    },
    target: pcc(),
  });
}
