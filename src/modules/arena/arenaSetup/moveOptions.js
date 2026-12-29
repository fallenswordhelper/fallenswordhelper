const option = ({ id, max, name }) =>
  `<option value="${id}" data-max="${max}">${name}</option>`;

export default function moveOptions(moves) {
  return (
    '<td colspan=3 style="padding-top: 2px;padding-bottom: 2px;">' +
    `<select style="max-width: 50px;">${moves.map(option).join('')}</select>` +
    '</td>'
  );
}
