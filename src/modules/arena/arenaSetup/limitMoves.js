import getArrayByTagName from '../../common/getArrayByTagName';
import partial from '../../common/partial';

function limitSelect(selects, select) {
  getArrayByTagName('option', select).forEach((option) => {
    const used = selects.filter((s) => s.value === option.value).length;
    option.disabled = !option.selected && used >= Number(option.dataset.max);
  });
}

// Disable moves that already fill as many slots as the player owns
export default function limitMoves(row) {
  const selects = getArrayByTagName('select', row);
  selects.forEach(partial(limitSelect, selects));
}
