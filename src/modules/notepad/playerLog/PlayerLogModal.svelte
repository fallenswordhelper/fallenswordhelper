<script>
  import sendEvent from '../../analytics/sendEvent';
  import ModalTitled from '../../modal/ModalTitled.svelte';
  import PlayerLog from './PlayerLog.svelte';

  let { visible = $bindable(true) } = $props();

  function close() {
    sendEvent('Player Log', 'close');
    visible = false;
  }
</script>

<ModalTitled {close} {visible}>
  {#snippet title()}
    Character Log
  {/snippet}
  <PlayerLog {visible} />
</ModalTitled>
