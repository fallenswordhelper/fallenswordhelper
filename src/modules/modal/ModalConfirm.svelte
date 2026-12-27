<script>
  import Modal from './Modal.svelte';

  let { msg = 'Are you sure?', resolve, visible = $bindable(true) } = $props();

  function close() {
    visible = false;
    resolve(false);
  }

  function sayYes() {
    visible = false;
    resolve(true);
  }
</script>

<Modal {close} gameStyle {visible}>
  <div class="msg">{msg}</div>
  <div class="buttons">
    <button class="custombutton" onclick={sayYes} type="button">Yes</button>
    <button class="custombutton" onclick={close} type="button">No</button>
  </div>
</Modal>

<style>
  .msg {
    padding: 1em;
  }

  .buttons {
    padding-bottom: 0.8em;
    text-align: center;
  }
</style>
