<script>
  import sendEvent from '../../analytics/sendEvent';
  import ModalTitled from '../../modal/ModalTitled.svelte';
  import CombatSetExport from './CombatSetExport.svelte';

  let { visible = $bindable(true) } = $props();

  function close() {
    sendEvent('Combat Set Export', 'close');
    visible = false;
  }
</script>

<ModalTitled {close} {visible}>
  {#snippet title()}
    Combat Set Export
  {/snippet}
  <CombatSetExport />
</ModalTitled>
