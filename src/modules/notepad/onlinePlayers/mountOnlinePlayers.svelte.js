import { mount } from 'svelte';
import OnlinePlayersModal from './OnlinePlayersModal.svelte';

const props = $state({ visible: true });
let thisModal = 0;

export default function mountOnlinePlayers() {
  if (thisModal) {
    props.visible = true;
  } else {
    thisModal = mount(OnlinePlayersModal, { props, target: document.body });
  }
}
