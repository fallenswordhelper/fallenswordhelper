<script>
  import sendEvent from '../../analytics/sendEvent';
  import ModalTitled from '../../modal/ModalTitled.svelte';
  import SetFinder from './SetFinder.svelte';

  let { visible = $bindable(true) } = $props();

  function close() {
    sendEvent('Set Finder', 'Close');
    visible = false;
  }
</script>

<ModalTitled {close} {visible}>
  {#snippet title()}
    Set Finder <sup class="fshRed">beta</sup>
  {/snippet}
  <SetFinder />
</ModalTitled>
