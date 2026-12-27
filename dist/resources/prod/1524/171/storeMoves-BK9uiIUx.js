import { t } from "./closestTd-B127vAt2.js";
import { t as e } from "./getTextTrim-CdcfNgkx.js";
import { t as i } from "./querySelectorArray-DJXTmWUP.js";
import { t as a } from "./regExpFirstCapture-CngW5js5.js";
import { n, r } from "./idb-CURuRLpJ.js";
import { n as o } from "./assets-CwkqtpEy.js";
function s(i, n) {
	let r = a(/\/(?<id>\d{1,2})\.png/, n.src);
	return i[r] = Number((
	// src/modules/arena/storeMoves.js
	function(i) {
		return a(/(?<cnt>\d)$/, e(t(i)));
	})(n)), i;
}
async function c() {
	{
		let t = await n(o) || {};
		t.moves = i("#pCC img[vspace=\"4\"]").slice(1).reduce(s, {}), r(o, t);
	}
}
export { c as default };

//# sourceMappingURL=storeMoves-BK9uiIUx.js.map