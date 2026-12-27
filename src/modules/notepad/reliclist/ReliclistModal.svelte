<script>
  import sendEvent from '../../analytics/sendEvent';
  import ModalTitled from '../../modal/ModalTitled.svelte';
  import Reliclist from './Reliclist.svelte';

  let { visible = $bindable(true) } = $props();

  function close() {
    sendEvent('Relic List', 'close');
    visible = false;
  }
</script>

<ModalTitled {close} {visible}>
  {#snippet title()}Relic List{/snippet}
  <Reliclist {visible} />
</ModalTitled>
