import ranksView from '../../_dataAccess/fallbacks/ranksView';
import createAnchor from '../../common/cElement/createAnchor';
import { playerIdUrl } from '../../support/constants';
import { memberName } from './advisorTable';

function addMember(members, row) {
  const name = memberName(row);
  const member = members.get(name);
  if (!member) return;
  const [nameCell, lvlCell, rankCell] = row.cells;
  const link = createAnchor({
    href: `${playerIdUrl}${member.id}`,
    textContent: name,
  });
  (nameCell.querySelector('font') ?? nameCell).replaceChildren('\u00A0', link);
  lvlCell.firstElementChild.textContent = member.level;
  rankCell.firstElementChild.textContent = member.rank;
  rankCell.title = member.rank;
}

// From the guild page, as the member export has the wrong rank for the founder
export default async function addMembers(list) {
  const ranks = await ranksView();
  if (!ranks.s) return;
  const members = new Map(
    ranks.r.flatMap((rank) => rank.members).map((m) => [m.name, m]),
  );
  [...list.tBodies[0].rows].forEach((row) => addMember(members, row));
}
