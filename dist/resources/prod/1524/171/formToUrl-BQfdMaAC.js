import { st as e } from "./constants-DcTCECZz.js";
import { t } from "./navigateTo-CqfAPPm8.js";
// src/modules/common/formToUrl.js
function n(n) {
	let r = new FormData(n.target);
	n.submitter?.name && r.append(n.submitter.name, n.submitter.value), t(`${e}?${new URLSearchParams(r).toString()}`);
}
export { n as t };

//# sourceMappingURL=formToUrl-BQfdMaAC.js.map