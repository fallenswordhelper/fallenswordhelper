import daAdvisor from '../../_dataAccess/daAdvisor';
import all from '../../common/all';
import isArray from '../../common/isArray';
import addCommas from '../../system/addCommas';
import { memberName } from './advisorTable';

const days = [1, 2, 3, 4, 5, 6, 7, 8]; // 1 is today
const firstStat = 3; // After member, level and rank

const loading = 'fshAdvLoading';

const addStats = (a, b) => a.map((stat, i) => stat + b[i]);

// The app's order is not the same as the table's
const inTableOrder = (stats) => [
  stats[6],
  stats[7],
  stats[6] + stats[7],
  stats[1],
  stats[2],
  stats[3],
  stats[4],
  stats[8],
  stats[5],
];

function getDays(progress) {
  let done = 0;
  progress(done);
  return all(
    days.map(async (day) => {
      const { r } = await daAdvisor(day);
      if (!isArray(r)) throw new Error(`No advisor data for day ${day}`);
      done += 1;
      progress(done);
      return r;
    }),
  );
}

// By name, as members can come and go between days
function totalByMember(reports) {
  const totals = new Map();
  reports.flat().forEach(({ player: { name }, stats }) => {
    const total = totals.get(name);
    totals.set(name, total ? addStats(total, stats) : stats);
  });
  return totals;
}

function showStats(row, offset, stats) {
  stats.forEach((stat, i) => {
    const cell = row.cells[i + offset];
    (cell.querySelector('font') ?? cell).textContent = addCommas(stat);
  });
}

// The numbers are usually shorter than the ones they replace
function keepWidths(list) {
  const cells = [...list.tHead.rows[0].cells];
  const widths = cells.map((cell) => getComputedStyle(cell).width);
  cells.forEach((cell, i) => {
    cell.style.width = widths[i];
  });
}

function showTotals(list, totals) {
  const none = days.map(() => 0).concat(0);
  const rows = [...list.tBodies[0].rows];
  const stats = rows.map((row) =>
    inTableOrder(totals.get(memberName(row)) ?? none),
  );
  keepWidths(list);
  rows.forEach((row, i) => showStats(row, firstStat, stats[i]));
  // The first cell of the total row spans the first three columns
  showStats(
    list.tFoot.rows[0],
    1,
    stats.reduce((acc, curr) => addStats(acc, curr), none),
  );
}

// Swaps the Summary's numbers for the last eight days, or leaves them alone
export default async function lastEightDays(list, note) {
  list.classList.add(loading);
  try {
    const reports = await getDays((done) => {
      if (!list.classList.contains(loading)) return; // Another day failed
      note.textContent = `Loading last ${days.length} days: ${done} of ${days.length}`;
    });
    showTotals(list, totalByMember(reports));
    note.textContent = 'Last 8 Days';
    note.title = 'Today and the 7 days before it';
  } catch {
    note.textContent = "Couldn't load the last 8 days";
    note.title = 'This is the Summary. Reload the page to try again.';
  }
  list.classList.remove(loading);
}
