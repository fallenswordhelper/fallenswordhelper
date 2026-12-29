<script>
  import guildStore from '../../_dataAccess/export/guildStore';
  import currentGuildId from '../../common/currentGuildId';
  import ExportButtons from './ExportButtons.svelte';
  import { itemFields, itemHeader, toCsv } from './itemCsv';

  async function getExport() {
    const json = await guildStore();
    if (!json?.items?.length) throw new Error('Invalid export data');
    return { csv: toCsv([itemHeader, ...json.items.map(itemFields)]), json };
  }
</script>

{#if !currentGuildId()}
  <p class="error">You must be in a guild to use this feature.</p>
{:else}
  <ExportButtons
    eventName="GS Export"
    filePrefix="gs_export"
    {getExport}
    loadingText="Loading guild store inventory..."
  />
{/if}

<style>
  .error {
    color: #d32f2f;
    font-weight: bold;
  }
</style>
