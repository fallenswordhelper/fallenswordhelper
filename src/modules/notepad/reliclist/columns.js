import alpha from '../../common/alpha';

const findAttribute = ({ attributes }, id) =>
  attributes?.find((attribute) => attribute.id === id);

// desc: the first click sorts high to low
const stat = (id, title, tip) => ({
  desc: true,
  key: `stat${id}`,
  text(relic) {
    const attribute = findAttribute(relic, id);
    if (!attribute) return '';
    return `${attribute.value}${attribute.is_percent ? '%' : ''}`;
  },
  tip,
  title,
  value: (relic) => findAttribute(relic, id)?.value,
});

const stamGainId = 6;

export const givesStamGain = (relic) =>
  Boolean(findAttribute(relic, stamGainId));

// The nearest thing to a level while the game doesn't send one
export const positionColumn = {
  desc: true,
  event: 'game order',
  key: 'position',
  tip: "Place in the game's list, which runs from lowest to highest level",
  title: '#',
  value: ({ position }) => position,
};

export const defaultSort = { key: positionColumn.key, reverse: true };

// The game stopped sending realm levels, so this is hidden unless they return
export const levelColumn = {
  key: 'level',
  title: 'Level',
  value: ({ location }) => location?.realm?.min_level,
};

export const nameColumn = {
  key: 'name',
  title: 'Name',
  value: ({ name }) => name,
};

export const guildColumn = {
  key: 'guild',
  title: 'Guild',
  value: ({ guild }) => guild?.name,
};

export const statColumns = [
  stat(stamGainId, 'Stam Gain', 'Stamina gain per hour'),
  stat(0, 'Atk', 'Attack'),
  stat(1, 'Def', 'Defense'),
  stat(2, 'Arm', 'Armor'),
  stat(3, 'HP', 'HP'),
  stat(4, 'Dmg', 'Damage'),
  stat(5, 'Stam', 'Maximum stamina'),
  stat(7, 'Gold Gain', 'Gold gain per hour'),
  stat(8, 'XP Gain', 'XP gain per hour'),
];

export const timeColumn = {
  key: 'time',
  title: 'Held For',
  value: ({ guild, time }) => (guild ? time : undefined),
};

const columns = [
  positionColumn,
  levelColumn,
  nameColumn,
  guildColumn,
  ...statColumns,
  timeColumn,
];

const compare = (a, b) => (typeof a === 'string' ? alpha(a, b) : a - b);

export function sortRelics(relics, { key, reverse }) {
  const { value } =
    columns.find((column) => column.key === key) ?? positionColumn;
  const direction = reverse ? -1 : 1;
  return [...relics].sort((relicA, relicB) => {
    const valueA = value(relicA);
    const valueB = value(relicB);
    // Blanks go last, whichever way it is sorted
    const blanks = Number(valueA === undefined) - Number(valueB === undefined);
    const order =
      valueA === undefined || blanks
        ? blanks
        : compare(valueA, valueB) * direction;
    return order || relicB.position - relicA.position;
  });
}
