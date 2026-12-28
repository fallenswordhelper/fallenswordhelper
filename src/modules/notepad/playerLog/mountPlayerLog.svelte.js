import { mount } from 'svelte';
import PlayerLogModal from './PlayerLogModal.svelte';

const props = $state({ visible: true });
let thisModal = 0;

export default function mountPlayerLog() {
  if (thisModal) {
    props.visible = true;
  } else {
    thisModal = mount(PlayerLogModal, { props, target: document.body });
  }
}
