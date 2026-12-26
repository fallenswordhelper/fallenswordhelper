import './sortHeader.css';
import closestTd from './closestTd';
import onclick from './onclick';

function showArrow(header, { col, desc }) {
  [...header.cells].forEach((cell, i) => {
    cell.classList.toggle('fshSortAsc', i === col && !desc);
    cell.classList.toggle('fshSortDesc', i === col && desc);
  });
}

// Sorts when a link or button in the header row is clicked.
// A new column starts high to low, or A to Z if it is one of the textCols.
export default function sortHeader({
  draw,
  header,
  save,
  sort,
  textCols = new Set(),
}) {
  let current = sort;

  function redraw() {
    draw(current);
    showArrow(header, current);
  }

  function handleClick(e) {
    const cell = closestTd(e.target);
    if (!cell?.querySelector('a, button')) return;
    // The game's links still work for opening in a new tab
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    const col = cell.cellIndex;
    const desc = col === current.col ? !current.desc : !textCols.has(col);
    current = { col, desc };
    save(current);
    redraw();
  }

  header.classList.add('fshSortHead');
  onclick(header, handleClick);
  redraw();
  return redraw;
}
