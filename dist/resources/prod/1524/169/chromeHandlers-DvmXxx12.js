import { t as e } from "./getElementById-Cbk_S2nL.js";
import { t } from "./onclick-DS2SxB93.js";
// src/modules/notepad/inventory/eventHandlers/chromeHandlers.js
function n(n, r, i) {
	$(`#${n.id}_length select`).on("change", r("dataTables_length")), $(`#${n.id}_filter input`).on("keyup", r("dataTables_filter")), t(e(`${n.id}_paginate`), (e) => {
		e.target.classList.contains("paginate_button") && i("paginate_button");
	});
}
export { n as t };

//# sourceMappingURL=chromeHandlers-DvmXxx12.js.map