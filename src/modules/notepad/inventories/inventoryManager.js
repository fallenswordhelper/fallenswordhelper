import currentGuildId from '../../common/currentGuildId';
import getValue from '../../system/getValue';
import { buttonColumn, tagTextColumn, wearColumn } from './cells';
import { folderText, giveText } from './confirmText';
import loadMyItems from './loadMyItems';
import mountPage from './mountPage';

const free = ({ equipped, is_in_st: inTrade }) => !equipped && !inTrade;

// A tagged item can go back to the guild even while it's being worn
const canGoToGs = (item) =>
  !item.is_in_st && (item.isTagged || (free(item) && !item.bound));
const canDrop = (item) => free(item) && !item.isTagged;
const canSend = (item) => free(item) && (item.isTagged || !item.bound);

const inGuild = { may: 'mayStore' };

function sendQuestion(items) {
  const recipient = getValue('itemRecipient');
  if (!recipient) {
    return { problem: 'Set who to send items to in the FSH settings first.' };
  }
  return {
    items,
    text: `Send ${items[0].item_name} to ${recipient}? This can't be undone.`,
  };
}

const page = {
  askFirst: ['drop', 'send'],
  belongs: ({ inStore }) => !inStore,
  bulk: [{ ...inGuild, can: canGoToGs, kind: 'gs', label: 'To GS' }],
  cells: [
    {
      ...buttonColumn({ can: canGoToGs, kind: 'gs', label: 'GS' }),
      ...inGuild,
    },
    wearColumn,
    tagTextColumn,
    {
      ...buttonColumn({ can: canDrop, kind: 'drop', label: 'Drop' }),
      may: 'mayDrop',
    },
    {
      ...buttonColumn({ can: canSend, kind: 'send', label: 'Send' }),
      may: 'maySend',
    },
  ],
  getMay: () => ({
    mayDrop: getValue('showQuickDropLinks'),
    maySend: getValue('showQuickSendLinks'),
    mayStore: Boolean(currentGuildId()),
  }),
  load: loadMyItems,
  loadingText: 'Loading your items...',
  questions: {
    drop: (items) => ({
      items,
      text: `Drop ${items[0].item_name}? It will be destroyed for good.`,
    }),
    folder: (items, folder) => ({ items, text: folderText(items, folder) }),
    gs: (items) => ({ items, text: giveText(items) }),
    send: sendQuestion,
  },
  searchHint: 'Search name, set, folder, type...',
  storeKey: 'fsh_invmanagernew', // Shared with the old page
  title: 'Inventory Manager',
};

export default function inventoryManager() {
  mountPage(page);
}
