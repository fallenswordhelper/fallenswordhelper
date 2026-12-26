<script>
  import sendEvent from '../../analytics/sendEvent';
  import ModalTitled from '../../modal/ModalTitled.svelte';
  import OnlinePlayers from './OnlinePlayers.svelte';

  let { visible = $bindable(true) } = $props();

  function close() {
    sendEvent('OnlinePlayers', 'close');
    visible = false;
  }
</script>

<ModalTitled {close} gameStyle {visible}>
  {#snippet title()}Online Players{/snippet}
  <OnlinePlayers {visible} />
</ModalTitled>
