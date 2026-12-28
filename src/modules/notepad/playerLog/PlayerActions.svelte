<script>
  import sendEvent from '../../analytics/sendEvent';
  import currentGuildId from '../../common/currentGuildId';
  import LinkBtn from '../../common/LinkBtn.svelte';
  import openQuickBuffById from '../../common/openQuickBuffById';
  import {
    attackplayerUrl,
    doAddIgnore,
    secureUrl,
    tradeUrl,
  } from '../../support/constants';

  let { player, prefs } = $props();

  const guildMate = $derived(
    Boolean(currentGuildId()) && player.guild_id === currentGuildId(),
  );

  function logEvent(type) {
    sendEvent('Player Log', type);
  }

  function reply() {
    logEvent('reply');
    window.openQuickMsgDialog(player.name);
  }

  function buff() {
    logEvent('buff');
    openQuickBuffById(player.id);
  }
</script>

<span>
  [
  <LinkBtn onclick={reply}>Reply</LinkBtn>
  |
  <LinkBtn onclick={buff}>Buff</LinkBtn>
  |
  <a href="{tradeUrl}{player.name}" onclick={() => logEvent('send')}>
    {prefs.changeButtonLabels ? 'Trade' : 'Send'}
  </a>
  |
  <a href="{secureUrl}{player.name}" onclick={() => logEvent('trade')}>
    {prefs.changeButtonLabels ? 'ST' : 'Trade'}
  </a>
  {#if prefs.addAttackLinkToLog && !guildMate}
    |
    <a href="{attackplayerUrl}{player.name}" onclick={() => logEvent('attack')}>
      Attack
    </a>
  {/if}
  {#if prefs.addIgnoreLink}
    |
    <a href="{doAddIgnore}{player.name}" onclick={() => logEvent('ignore')}>
      Ignore
    </a>
  {/if}
  ]
</span>

<style>
  span {
    margin-left: 4px;
    white-space: nowrap;
  }
  a {
    color: #383838;
  }
</style>
