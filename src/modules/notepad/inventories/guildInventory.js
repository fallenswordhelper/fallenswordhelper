import currentGuildId from '../../common/currentGuildId';
import {
  canBeTagged,
  canBeUntagged,
  canGoToBp,
  canGoToGs,
  needsRepair,
} from './actions';
import { buttonColumn, tagText, wearColumn } from './cells';
import { tagColumn } from './columns';
import { moveText, untagText } from './confirmText';
import loadGuildItems from './loadGuildItems';
import mountPage from './mountPage';
import tagPermissions from './tagPermissions';
import tagQuestion from './tagQuestion';

function tagCell(item, { mayTag, mayUntag }) {
  if (mayTag && canBeTagged(item)) return { kind: 'tag', label: 'Tag' };
  if (mayUntag && canBeUntagged(item)) return { kind: 'untag', label: 'Untag' };
  return tagText(item);
}

const page = {
  askFirst: ['tag', 'untag'],
  // An untagged item belongs to whoever takes it from the guild store
  belongs: ({ inStore, isTagged }) => inStore || isTagged,
  bulk: [
    { can: canGoToBp, kind: 'bp', label: 'To BP' },
    { can: canGoToGs, kind: 'gs', label: 'To GS' },
    { can: canBeTagged, kind: 'tag', label: 'Tag', may: 'mayTag' },
    { can: canBeUntagged, kind: 'untag', label: 'Untag', may: 'mayUntag' },
  ],
  // Works on every item, whatever the filters show
  bulkAll: { can: needsRepair, kind: 'bp', label: 'Take to repair' },
  cells: [
    buttonColumn({ can: canGoToBp, kind: 'bp', label: 'BP' }),
    buttonColumn({ can: canGoToGs, kind: 'gs', label: 'GS' }),
    wearColumn,
    { ...tagColumn, cell: tagCell },
  ],
  getMay: tagPermissions,
  load: loadGuildItems,
  loadingText: 'Loading guild items...',
  questions: {
    bp: (items) => ({ items, text: moveText('bp', items) }),
    gs: (items) => ({ items, text: moveText('gs', items) }),
    tag: tagQuestion,
    untag: (items) => ({ items, text: untagText(items) }),
  },
  searchHint: 'Search name, set, member, type...',
  storeKey: 'fsh_guildinvmgr', // Shared with the old page
  title: 'Guild Inventory',
};

export default function guildInventory() {
  if (currentGuildId()) mountPage(page);
}
