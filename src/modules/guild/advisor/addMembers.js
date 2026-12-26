import createAnchor from '../../common/cElement/createAnchor';
import { playerIdUrl } from '../../support/constants';
import { memberName } from './advisorTable';

function addMember(membrList, row) {
  const name = memberName(row);
  const member = membrList[name];
  if (!member) return;
  const [nameCell, lvlCell, rankCell] = row.cells;
  const link = createAnchor({
    href: `${playerIdUrl}${member.id}`,
    textContent: name,
  });
  (nameCell.querySelector('font') ?? nameCell).replaceChildren('\u00A0', link);
  lvlCell.firstElementChild.textContent = member.level;
  const rank = member.rank_name.trim();
  rankCell.firstElementChild.textContent = rank;
  rankCell.title = rank;
}

export default function addMembers(list, membrList) {
  [...list.tBodies[0].rows].forEach((row) => addMember(membrList, row));
}
