<script>
  import LinkBtn from '../../common/LinkBtn.svelte';
  import LinkBtnBracketed from '../../common/LinkBtnBracketed.svelte';
  import { categories } from './categories';

  let {
    counts,
    hidden,
    oldLog,
    refresh,
    searchValue = $bindable(''),
    clearSearch,
    selectAll,
    selectNone,
    toggle,
  } = $props();
</script>

<div class="filter-header">
  <div class="filters">
    {#each categories as { key, label } (key)}
      <label>
        <input
          checked={!hidden.includes(key)}
          onchange={() => toggle(key)}
          type="checkbox"
        />
        {label} ({counts[key] ?? 0})
      </label>
    {/each}
  </div>
  <div class="button-row">
    <div>
      <LinkBtn onclick={oldLog}>Old Character Log</LinkBtn>
    </div>
    <div class="buttons">
      <LinkBtnBracketed onclick={selectAll}>Select All</LinkBtnBracketed>
      <LinkBtnBracketed onclick={selectNone}>Select None</LinkBtnBracketed>
      <LinkBtnBracketed onclick={refresh}>Refresh</LinkBtnBracketed>
    </div>
    <div class="search-box">
      <label>
        Search:
        <span class="search-wrapper">
          <input bind:value={searchValue} type="text" />
          <LinkBtn
            --button-deco="none"
            disabled={!searchValue}
            onclick={clearSearch}
          >
            &times;
          </LinkBtn>
        </span>
      </label>
    </div>
  </div>
</div>

<style>
  .filter-header {
    color-scheme: light;
    margin: 0 20px 4px;
  }
  .filters {
    display: grid;
    gap: 2px 8px;
    grid-template-columns: repeat(5, 1fr);
  }
  .button-row {
    --button-color: #383838;
    align-items: center;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    margin-top: 8px;
  }
  .buttons {
    display: flex;
    gap: 12px;
    justify-content: center;
    white-space: nowrap;
  }
  .search-box {
    text-align: right;
  }
  .search-wrapper {
    background-color: white;
    border: 1px solid #383838;
    border-radius: 4px;
    padding-right: 4px;
  }
  input[type='checkbox'] {
    vertical-align: middle;
  }
  input[type='text'] {
    border: none;
  }
</style>
