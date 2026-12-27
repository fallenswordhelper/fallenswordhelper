import daAjaxSendItemsToRecipient from '../../_dataAccess/daAjaxSendItemsToRecipient';
import daDropItems from '../../_dataAccess/daDropItems';
import daEquipItem from '../../_dataAccess/daEquipItem';
import daGsTake from '../../_dataAccess/daGsTake';
import daGuildRecall from '../../_dataAccess/daGuildRecall';
import daSendToFolder from '../../_dataAccess/daSendToFolder';
import daStoreItems from '../../_dataAccess/daStoreItems';
import daTagItems from '../../_dataAccess/daTagItems';
import daUseItem from '../../_dataAccess/daUseItem';
import chunk from '../../common/chunk';
import { guildStoreId } from './makeItem';

/*
 * Each action resolves to:
 *   changes  [item, new values] pairs, or [item, null] when the item is gone
 *   error    a message, if it didn't all work
 *   reload   set when the reply doesn't say everything that changed
 */

const batchSize = 25;

const message = (json) => json?.e?.message || 'The game did not reply.';
const failed = (json) => ({ changes: [], error: message(json) });

// The reply gives the new ids, in the order the items were sent
function pairUp(items, moved, values) {
  const changes = items
    .slice(0, moved.length)
    .map((item, i) => [
      item,
      { ...values, equipped: false, inv_id: moved[i].a },
    ]);
  if (moved.length === items.length) return { changes };
  return {
    changes: [],
    error: `Only ${moved.length} of ${items.length} items moved.`,
    reload: true,
  };
}

async function take(ctx, items) {
  const json = await daGsTake(items.map(({ inv_id: id }) => id));
  if (!json?.s) return failed(json);
  return pairUp(items, json.r?.items ?? [], { player_id: ctx.me });
}

async function store(_ctx, items) {
  const json = await daStoreItems(items.map(({ inv_id: id }) => id));
  if (!json?.s) return failed(json);
  return pairUp(items, json.r?.guild_items ?? [], { player_id: guildStoreId });
}

// The game only recalls one item at a time
async function recall([item], mode, prop, playerId) {
  const json = await daGuildRecall(item.inv_id, item.player_id, mode);
  if (!json?.s) return failed(json);
  const moved = json.r?.[0]?.[prop];
  return pairUp([item], moved ? [moved] : [], { player_id: playerId });
}

const recallToBp = (ctx, items) => recall(items, 0, 'player_item', ctx.me);
const recallToGs = (_ctx, items) =>
  recall(items, 1, 'guild_item', guildStoreId);

async function setTags(items, subcmd2, guildTag) {
  const json = await daTagItems(
    subcmd2,
    items.map(({ inv_id: id }) => id),
  );
  if (!json?.s) return failed(json);
  return { changes: items.map((item) => [item, { guild_tag: guildTag }]) };
}

const tag = (ctx, items) => setTags(items, 'doaddtags', ctx.guildId);
const untag = (_ctx, items) => setTags(items, 'doremovetags', -1);

function toMyBackpack(ctx, item) {
  if (item.isMine) return { changes: [[item, {}]] };
  return item.inStore ? take(ctx, [item]) : recallToBp(ctx, [item]);
}

// Wear or use, fetching the item first when someone else has it
async function fetchThen(ctx, item, fn, onSuccess) {
  const got = await toMyBackpack(ctx, item);
  if (!got.changes.length) return got;
  const [[, values]] = got.changes;
  const json = await fn(values.inv_id ?? item.inv_id);
  if (!json?.s) return { ...got, error: message(json) };
  return { changes: [[item, onSuccess(values)]], reload: true };
}

const worn = (values) => ({ ...values, equipped: true });
const gone = () => null;

const wear = (ctx, [item]) => fetchThen(ctx, item, daEquipItem, worn);
const use = (ctx, [item]) => fetchThen(ctx, item, daUseItem, gone);

// For requests where the items are gone afterwards
const lose = (fn) => async (_ctx, items) => {
  const json = await fn(items.map(({ inv_id: id }) => id));
  if (!json?.s) return failed(json);
  return { changes: items.map((item) => [item, null]) };
};

const drop = lose(daDropItems);
const send = lose(daAjaxSendItemsToRecipient);

const toFolder = (folderId) => async (_ctx, items) => {
  const json = await daSendToFolder(
    folderId,
    items.map(({ inv_id: id }) => id),
  );
  if (!json?.s) return failed(json);
  return { changes: items.map((item) => [item, { folder_id: folderId }]) };
};

const inBatches = (fn, items) =>
  chunk(batchSize, items).map((batch) => ({ fn, items: batch }));
const oneByOne = (fn, items) => items.map((item) => ({ fn, items: [item] }));

export const canGoToBp = ({ isMine }) => !isMine;
export const canGoToGs = ({ inStore }) => !inStore;
export const canBeTagged = ({ inStore, isTagged }) => inStore && !isTagged;
export const canBeUntagged = ({ inStore, isTagged }) => inStore && isTagged;
export const needsRepair = (item) =>
  item.inStore &&
  item.isGear &&
  item.rarity !== 5 &&
  item.durability < item.max_durability;

const canBeStored = ({ equipped, isMine }) => isMine && !equipped;

// Turns a list of items into as few requests as possible
export const plans = {
  bp: (items) => [
    ...inBatches(
      take,
      items.filter(({ inStore }) => inStore),
    ),
    ...oneByOne(
      recallToBp,
      items.filter(({ inStore, isMine }) => !inStore && !isMine),
    ),
  ],
  drop: (items) => oneByOne(drop, items),
  folder: (items, { id }) => inBatches(toFolder(id), items),
  gs: (items) => [
    ...inBatches(store, items.filter(canBeStored)),
    ...oneByOne(
      recallToGs,
      items.filter((item) => canGoToGs(item) && !canBeStored(item)),
    ),
  ],
  send: (items) => oneByOne(send, items),
  tag: (items) => inBatches(tag, items.filter(canBeTagged)),
  untag: (items) => inBatches(untag, items.filter(canBeUntagged)),
  use: (items) => oneByOne(use, items),
  wear: (items) => oneByOne(wear, items),
};
