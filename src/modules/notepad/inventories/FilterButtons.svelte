<script>
  import { itemType } from '../../support/constants';

  let { checked, onchange } = $props();

  const types = (ids) => ids.map((id) => [id, itemType[id]]);

  const rows = [
    ['Gear', types([0, 1, 2, 3, 4, 5, 6, 7, 8])],
    ['Other', types([9, 10, 12, 13, 14, 15, 16])],
    [
      'Rarity',
      [
        [100, 'Common'],
        [101, 'Rare'],
        [102, 'Unique'],
        [103, 'Legendary'],
        [104, 'Super Elite'],
        [105, 'Crystalline'],
        [106, 'Epic'],
      ],
    ],
    ['Sets', [[-1, 'Sets only']]],
  ];

  function toggle(id) {
    const { [id]: was, ...rest } = checked;
    onchange(was ? rest : { ...rest, [id]: 1 });
  }
</script>

{#each rows as [title, buttons] (title)}
  <div aria-label={title} class="row" role="group">
    <span class="title">{title}</span>
    {#each buttons as [id, label] (id)}
      <button
        aria-pressed={Boolean(checked[id])}
        onclick={() => toggle(id)}
        type="button"
      >
        {label}
      </button>
    {/each}
  </div>
{/each}

<style>
  .row {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
  }
  .title {
    font-weight: bold;
    width: 44px;
  }
  button {
    background: transparent;
    border: 1px solid #8b7a55;
    border-radius: 3px;
    color: #444;
    cursor: pointer;
    font: inherit;
    padding: 1px 6px;
  }
  button[aria-pressed='true'] {
    background: #cd9e4b;
    border-color: #6b5426;
    color: #000;
  }
</style>
