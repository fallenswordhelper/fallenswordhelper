<script>
  import getCombat from '../../logs/playerLogWidgets/getCombat';
  import addCommas from '../../system/addCommas';

  let { combatId, time, won } = $props();

  const stats = [
    ['xp_gain', 'XP stolen'],
    ['gold_gain', 'Gold lost'],
    ['gold_stolen', 'Gold stolen'],
    ['pvp_prestige_gain', 'Prestige gain'],
    ['pvp_rating_change', 'PvP change'],
  ];

  const specials = {
    18: ([player, buff]) => `${player} leeched the buff '${buff}'.`,
    21: ([player, buff]) =>
      `${player} was mesmerized by Spell Breaker, losing the '${buff}' buff.`,
    31: ([player]) => `${player} activated Fist Fight.`,
  };
</script>

{#await getCombat(time, combatId) then json}
  {#if json?.s}
    {@const combat = json.r.combat}
    <div>
      {#each stats.filter(([key]) => combat[key]) as [key, label] (key)}
        <span class="stat">
          {label}:<span class={won ? 'won' : 'lost'}>
            {addCommas(combat[key])}
          </span>
        </span>{/each}
    </div>
    {#each combat.specials?.filter(({ id }) => specials[id]) ?? [] as { id, params }, i (i)}
      <div class="lost">{specials[id](params)}</div>
    {/each}
  {/if}
{/await}

<style>
  .won {
    color: #004d00;
    font-weight: bold;
  }
  .lost {
    color: #990000;
    font-weight: bold;
  }
  .stat {
    margin-right: 4px;
  }
</style>
