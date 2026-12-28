<script>
  import daPlayerLog from '../../_dataAccess/daPlayerLog';
  import daPlayerLogRead from '../../_dataAccess/daPlayerLogRead';
  import sendEvent from '../../analytics/sendEvent';
  import getElementById from '../../common/getElementById';
  import navigateTo from '../../common/navigateTo';
  import VirtualScrollFiltered from '../../common/VirtualScrollFiltered.svelte';
  import { logUrl } from '../../support/constants';
  import getValue from '../../system/getValue';
  import { get, set } from '../../system/idb';
  import setValue from '../../system/setValue';
  import { categories, categoryOf } from './categories';
  import FilterHeader from './FilterHeader.svelte';
  import LogItem from './LogItem.svelte';
  import parseText from './parseText';
  import trackLadder from './trackLadder';

  let { visible } = $props();

  // The categories switched off, so that a new category starts switched on
  const hiddenKey = 'fsh_playerLogHidden';
  const prefNames = [
    'addAttackLinkToLog',
    'addIgnoreLink',
    'changeButtonLabels',
    'colorPlayerNames',
    'showPvPSummaryInLog',
  ];

  let entries = $state.raw([]);
  let hidden = $state.raw([]);
  let prefs = $state.raw({});
  let prm = $state.raw(Promise.resolve());
  let searchValue = $state('');

  let loaded = false;
  let unread = [];

  const counts = $derived(
    entries.reduce(
      (acc, { category }) => ({ ...acc, [category]: (acc[category] ?? 0) + 1 }),
      {},
    ),
  );
  const filterFn = $derived.by(() => {
    const off = hidden;
    const search = searchValue.toLowerCase();
    return ({ category, searchable }) =>
      !off.includes(category) && searchable.includes(search);
  });
  const filterKey = $derived(`${hidden.join()}|${searchValue}`);
  const getKey = ({ id }) => id;

  function logEvent(type) {
    sendEvent('Player Log', type);
  }

  // Only the categories that are switched on, so that nothing is marked as read
  // without having been shown. The game's notification stays for the rest.
  async function markRead() {
    if (!loaded) return;
    const ids = unread
      .filter(({ category }) => !hidden.includes(category))
      .map(({ id }) => id);
    if (!(await daPlayerLogRead(ids))) return;
    unread = unread.filter(({ id }) => !ids.includes(id));
    if (!unread.length) getElementById('notification-log')?.remove();
  }

  function setHidden(keys) {
    hidden = keys;
    set(hiddenKey, keys);
    void markRead(); // skipcq: JS-0098
  }

  function toggle(key) {
    logEvent(`toggle ${key}`);
    setHidden(
      hidden.includes(key)
        ? hidden.filter((other) => other !== key)
        : [...hidden, key],
    );
  }

  function selectAll() {
    logEvent('selectAll');
    setHidden([]);
  }

  function selectNone() {
    logEvent('selectNone');
    setHidden(categories.map(({ key }) => key));
  }

  function clearSearch() {
    logEvent('clearSearch');
    searchValue = '';
  }

  function oldLog() {
    logEvent('oldLog');
    navigateTo(logUrl);
  }

  // Yellow for new since the last look, brown for seen and over 20 minutes old
  function getColoring() {
    const nowSecs = Math.floor(Date.now() / 60000) * 60;
    const lastCheck = getValue('lastModalPlayerLogCheck') || nowSecs;
    setValue('lastModalPlayerLogCheck', nowSecs);
    if (!getValue('enableLogColoring')) return () => ({});
    return (time) => ({
      new: time > lastCheck,
      old: time <= lastCheck && nowSecs - time > 20 * 60,
    });
  }

  function decorate(coloring, entry) {
    const segments = parseText(entry.msg);
    const plain = segments.map(({ text }) => text).join('');
    return {
      ...entry,
      ...coloring(entry.time),
      category: categoryOf(entry.type, plain),
      plain,
      searchable: plain.toLowerCase(),
      segments,
    };
  }

  async function load() {
    prefs = Object.fromEntries(prefNames.map((name) => [name, getValue(name)]));
    hidden = (await get(hiddenKey)) ?? [];
    const logs = await daPlayerLog();
    if (!logs) throw new Error('Server Error.');
    const coloring = getColoring();
    entries = logs
      .toSorted((a, b) => b.time - a.time || b.id - a.id)
      .map((entry) => decorate(coloring, entry));
    trackLadder(entries);
    loaded = true;
    // Unread entries have no read property
    unread = entries.filter(({ read }) => !read);
    void markRead(); // skipcq: JS-0098
  }

  function refresh() {
    logEvent('refresh');
    prm = load();
  }

  $effect(() => {
    if (visible) prm = load();
  });
</script>

<div class="fsh-player-log">
  <FilterHeader
    bind:searchValue
    {clearSearch}
    {counts}
    {hidden}
    {oldLog}
    {refresh}
    {selectAll}
    {selectNone}
    {toggle}
  />
  <div class="column-headers">
    <div class="innerColumnHeader">&nbsp;</div>
    <div class="innerColumnHeader">Date</div>
    <div class="innerColumnHeader">Message</div>
  </div>
  {#await prm}
    Loading...
  {:then}
    <div class="vs">
      <VirtualScrollFiltered
        items={entries}
        filter={filterFn}
        {filterKey}
        {getKey}
        debounceMs={50}
        overscan={20}
        estimatedHeight={22}
      >
        {#snippet children({ item: logEntry })}
          <LogItem {logEntry} {prefs} />
        {/snippet}
      </VirtualScrollFiltered>
    </div>
  {:catch error}
    {error.message}
  {/await}
</div>

<style>
  .fsh-player-log {
    font-size: 12px;
    width: 800px;
  }
  .column-headers {
    display: grid;
    gap: 2px;
    grid-template-columns: 16px 116px 1fr;
  }
  .column-headers > div {
    margin-top: 2px;
    padding: 1px 0 1px 2px;
    width: auto;
  }
  .vs {
    --button-color: #383838;
    --button-size: 11px;
    height: calc(100vh - 180px);
    overflow: hidden;
  }
  :global(.modal-content:has(.fsh-player-log)) {
    scrollbar-gutter: auto;
  }
</style>
