<script>
  import sendEvent from '../../analytics/sendEvent';
  import formatUtcTimestamp from '../../common/formatUtcTimestamp';
  import relateName from '../../logs/playerLogWidgets/relateName';
  import { COMBAT, PLAYER } from './attachmentTypes';
  import CombatSummary from './CombatSummary.svelte';
  import { combatHref } from './parseText';
  import PlayerActions from './PlayerActions.svelte';

  let { logEntry, prefs } = $props();

  const attached = (type) =>
    (logEntry.msg.attachments ?? [])
      .filter((attachment) => attachment.type === type)
      .map(({ data }) => data);
  const players = $derived(attached(PLAYER));
  const combats = $derived(attached(COMBAT));
  const outcome = $derived(
    logEntry.segments.find((segment) => segment.outcome)?.outcome,
  );
  const rowClass = $derived({ new: logEntry.new, old: logEntry.old });
</script>

{#snippet content({ bold, outcome: result, overall, text })}
  <span
    class={{
      bold,
      defeated: result === 'defeated',
      victorious: overall || result === 'victorious',
    }}
  >
    {text}
  </span>
{/snippet}

{#snippet link(segment, relation)}
  <a
    class={relation}
    href={segment.href}
    onclick={() => sendEvent('Player Log', 'link')}
  >
    {@render content(segment)}
  </a>
{/snippet}

<div class="row-container">
  <div class={rowClass}>
    <i class="fas fa-envelope" aria-hidden="true"></i>
  </div>
  <div class={rowClass}>{formatUtcTimestamp(logEntry.time)}</div>
  <div class={['message', rowClass]}>
    {#each logEntry.segments as segment, i (i)}
      {#if segment.href}
        {#if prefs.colorPlayerNames && segment.player}
          {#await relateName(segment.player.name)}
            {@render link(segment)}
          {:then relation}
            {@render link(segment, relation)}
          {/await}
        {:else}
          {@render link(segment)}
        {/if}
      {:else}
        {@render content(segment)}
      {/if}
    {/each}
    {#each players as player, i (i)}
      <PlayerActions {player} {prefs} />
    {/each}
    {#each combats as combatId (combatId)}
      <span class="action-buttons">
        [
        <a
          href={combatHref(combatId)}
          onclick={() => sendEvent('Player Log', 'combat')}
        >
          View Combat
        </a>
        ]
      </span>
      {#if prefs.showPvPSummaryInLog && players.length && outcome}
        <CombatSummary
          {combatId}
          time={logEntry.time}
          won={outcome === 'victorious'}
        />
      {/if}
    {/each}
  </div>
</div>

<style>
  .row-container {
    border-top: 1px solid #383838;
    display: grid;
    gap: 2px;
    grid-template-columns: 16px 116px 1fr;
  }
  .row-container > div {
    margin: 1px 0;
    padding: 1px 0 1px 2px;
  }
  .message {
    overflow-wrap: anywhere;
  }
  .old {
    background-color: #cd9e4b;
  }
  .new {
    background-color: #f5f298;
  }
  a {
    color: #383838;
  }
  a.guild {
    color: green;
  }
  a.ally {
    color: blue;
  }
  a.enemy {
    color: red;
  }
  .bold {
    font-weight: bold;
  }
  /* Darker than fshGreen and fshRed, to be readable on the log colors */
  .victorious {
    color: #004d00;
    font-weight: bold;
  }
  .defeated {
    color: #990000;
    font-weight: bold;
  }
  .action-buttons {
    margin-left: 4px;
    white-space: nowrap;
  }
</style>
