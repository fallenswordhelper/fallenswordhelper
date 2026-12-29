<script>
  import sendEvent from '../../analytics/sendEvent';
  import download from '../../common/download';

  // getExport returns { csv, json }
  let { eventName, filePrefix, getExport, loadingText } = $props();

  let exportPromise = $state(Promise.resolve(null));
  let csvData = $state(null);
  let jsonData = $state.raw(null);

  async function loadExport() {
    const { csv, json } = await getExport();
    csvData = csv;
    jsonData = json;
    return null;
  }

  function generateExport() {
    sendEvent(eventName, 'Generate');
    exportPromise = loadExport();
  }

  function save(text, type, extension) {
    const timestamp = new Date().toISOString().slice(0, 19).replace(/:/g, '-');
    download(
      new Blob([text], { type }),
      `${filePrefix}_${timestamp}.${extension}`,
    );
  }

  function downloadExport() {
    sendEvent(eventName, 'Download');
    save(csvData, 'text/csv', 'csv');
  }

  function downloadJson() {
    sendEvent(eventName, 'Download JSON');
    save(JSON.stringify(jsonData, null, 2), 'application/json', 'json');
  }
</script>

{#await exportPromise}
  <button type="button" disabled> Generating Export... </button>
  <div class="progress">
    <p>{loadingText}</p>
    <div class="spinner"></div>
  </div>
{:then}
  {#if csvData}
    <div class="export-ready">
      <p class="success">
        Export ready! Click the button below to download your file.
      </p>
      <button type="button" onclick={downloadExport}> Download CSV </button>
      <button type="button" onclick={downloadJson}> Download JSON </button>
    </div>
  {:else}
    <button type="button" onclick={generateExport}> Generate Export </button>
  {/if}
{:catch}
  <p class="error">Failed to generate export.</p>
{/await}

<style>
  .error {
    color: #d32f2f;
    font-weight: bold;
  }

  .success {
    color: #2e7d32;
    font-weight: bold;
  }

  .export-ready {
    display: flex;
    flex-direction: column;
    gap: 12px;
    align-items: center;
  }

  button {
    background-color: #fec84a;
    background-image: linear-gradient(#fedd8f, #fec94d);
    border: 1px solid #494437;
    border-radius: 4px;
    color: #494437;
    cursor: pointer;
    font-family: inherit;
    font-size: 12px;
    font-weight: bold;
    min-width: 120px;
    padding: 8px 16px;
  }

  button:hover {
    background-image: linear-gradient(#fec94d, #fedd8f);
  }

  button:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }

  .progress {
    margin-top: 16px;
    text-align: center;
  }

  .progress p {
    font-size: 12px;
    margin: 4px 0;
  }

  .spinner {
    border: 3px solid #e0e0e0;
    border-top: 3px solid #4caf50;
    border-radius: 50%;
    width: 24px;
    height: 24px;
    animation: spin 1s linear infinite;
    margin: 8px auto;
  }

  @keyframes spin {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }
</style>
