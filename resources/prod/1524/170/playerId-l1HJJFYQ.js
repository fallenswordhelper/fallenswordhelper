import { t as e } from "./getElementById-Cbk_S2nL.js";
import { t } from "./getText-BSwwOoYz.js";
import { t as n } from "./regExpFirstCapture-C6YGwScK.js";
// src/modules/common/playerId.js
var r = null;
function i() {
	let i = e("holdtext");
	if (i && !r) {
		let e = n(/fallensword.com\/\?ref=(?<id>\d+)/, t(i));
		e && (r = Number(e));
	}
	return r;
}
export { i as t };

//# sourceMappingURL=playerId-l1HJJFYQ.js.map