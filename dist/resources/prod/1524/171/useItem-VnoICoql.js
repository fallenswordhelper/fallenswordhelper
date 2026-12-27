import { t } from "./indexAjaxJson-DyeplZiI.js";
import { t as e } from "./dialog-Q9qrEKRj.js";
import { t as n } from "./daUseItem-Bxgie9MX.js";
import { t as r } from "./errorDialog-S9tHdfiC.js";
// src/modules/ajax/equipItem.js
async function i(n) {
	let r = await t({
		cmd: "profile",
		subcmd: "equipitem",
		inventory_id: n,
		ajax: 1
	});
	return e(r);
}
// src/modules/common/ajaxReturnCode.js
function a(t) {
	return t && {
		...t,
		r: +!t.s
	};
}
// src/modules/ajax/useItem.js
async function o(t) {
	let e = await n(t);
	return r(e), a(e);
}
export { a as n, i as r, o as t };

//# sourceMappingURL=useItem-VnoICoql.js.map