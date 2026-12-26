// The game puts the header in the first row of the tbody
export default function arenaRows(table) {
  return [...table.tBodies[0].rows].slice(1);
}
