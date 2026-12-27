import { mount } from 'svelte';
import ReliclistModal from './ReliclistModal.svelte';

const props = $state({ visible: true });
let thisModal = 0;

export default function mountReliclist() {
  if (thisModal) {
    props.visible = true;
  } else {
    thisModal = mount(ReliclistModal, { props, target: document.body });
  }
}
