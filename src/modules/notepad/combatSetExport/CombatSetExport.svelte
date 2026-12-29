<script>
  import ExportButtons from '../gsExport/ExportButtons.svelte';
  import MoldDownload from '../gsExport/MoldDownload.svelte';
  import getSetExport from './getSetExport';

  const eventName = 'Combat Set Export';
</script>

<div>
  <p>Export the items in your combat sets to a CSV file for analysis.</p>

  <MoldDownload {eventName} />
  <ExportButtons
    {eventName}
    filePrefix="combat_sets"
    getExport={getSetExport}
    loadingText="Loading combat sets..."
  />
</div>

<style>
  div {
    padding: 16px;
    text-align: center;
  }

  p {
    margin-bottom: 16px;
  }
</style>
