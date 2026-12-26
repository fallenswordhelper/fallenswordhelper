import { mount } from 'svelte';
import SetFinderModal from './SetFinderModal.svelte';

const props = $state({ visible: true });
let thisModal = 0;

export default function mountSetFinder() {
  if (thisModal) {
    props.visible = true;
  } else {
    thisModal = mount(SetFinderModal, { props, target: document.body });
  }
}
