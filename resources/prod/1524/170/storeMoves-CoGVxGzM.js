import { t as e } from "./closestTd-CLcyfE6K.js";
import { t } from "./getTextTrim-HQSCI6A3.js";
import { t as n } from "./querySelectorArray-DpCExRwK.js";
import { t as r } from "./regExpFirstCapture-C6YGwScK.js";
import { n as i, r as a } from "./idb-CP8fwoOD.js";
import { n as o } from "./assets-CDNK_NoR.js";
// src/modules/arena/storeMoves.js
function s(n) {
	return r(/(?<cnt>\d)$/, t(e(n)));
}
function c(e, t) {
	let n = r(/\/(?<id>\d{1,2})\.png/, t.src);
	return e[n] = Number(s(t)), e;
}
function l(e) {
	let t = e || {};
	t.moves = n("#pCC img[vspace=\"4\"]").slice(1).reduce(c, {}), a(o, t);
}
async function u() {
	l(await i(o));
}
export { u as default };

//# sourceMappingURL=storeMoves-CoGVxGzM.js.map