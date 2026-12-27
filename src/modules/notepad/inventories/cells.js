import { tagColumn } from './columns';

/*
 * The columns after the item's details. A cell is { kind, label } for a
 * button, or { label } for text.
 */

const usable = new Set([10, 11, 15]); // Potion, Component, Composed

function wearOrUse({ equipped, isGear, isMine, type }) {
  if (isGear && !(isMine && equipped)) return { kind: 'wear', label: 'Wear' };
  if (usable.has(type)) return { kind: 'use', label: 'Use' };
}

export const buttonColumn = ({ can, kind, label }) => ({
  cell: (item) => can(item) && { kind, label },
  key: kind,
  title: label,
});

export const wearColumn = { cell: wearOrUse, key: 'wear', title: 'W/U' };

export const tagText = ({ isTagged }) => ({ label: isTagged ? 'Yes' : 'No' });
export const tagTextColumn = { ...tagColumn, cell: tagText };
