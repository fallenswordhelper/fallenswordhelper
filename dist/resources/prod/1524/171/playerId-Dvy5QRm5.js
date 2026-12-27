import { t } from "./getElementById-Cbk_S2nL.js";
import { t as e } from "./getText-BSwwOoYz.js";
import { t as n } from "./regExpFirstCapture-CngW5js5.js";
// src/modules/common/playerId.js
var r = null;
function i() {
	let i = t("holdtext");
	if (i && !r) {
		let t = n(/fallensword.com\/\?ref=(?<id>\d+)/, e(i));
		t && (r = Number(t));
	}
	return r;
}
export { i as t };

//# sourceMappingURL=playerId-Dvy5QRm5.js.map