import { t as e } from "./indexAjaxJson-DG7gB9Fn.js";
import { t } from "./dialog-gRPGbLpJ.js";
import { t as n } from "./daUseItem-C2nsQrLA.js";
import { t as r } from "./errorDialog-mB7P2KP2.js";
// src/modules/ajax/equipItem.js
async function i(n) {
	let r = await e({
		cmd: "profile",
		subcmd: "equipitem",
		inventory_id: n,
		ajax: 1
	});
	return t(r);
}
// src/modules/common/ajaxReturnCode.js
function a(e) {
	return e && {
		...e,
		r: +!e.s
	};
}
// src/modules/ajax/useItem.js
async function o(e) {
	let t = await n(e);
	return r(t), a(t);
}
export { a as n, i as r, o as t };

//# sourceMappingURL=useItem-yhKLMZ_F.js.map