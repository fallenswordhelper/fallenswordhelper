import { mount } from 'svelte';
import CombatSetExportModal from './CombatSetExportModal.svelte';

const props = $state({ visible: true });
let thisModal = 0;

export default function mountCombatSetExport() {
  if (thisModal) {
    props.visible = true;
  } else {
    thisModal = mount(CombatSetExportModal, { props, target: document.body });
  }
}
