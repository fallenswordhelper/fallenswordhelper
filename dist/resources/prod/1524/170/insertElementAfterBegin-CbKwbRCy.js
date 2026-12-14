import { t as e } from "./insertElement-DgjegxFX.js";
import { t } from "./insertElementBefore-Bjm5v3TW.js";
// src/modules/common/insertElementAfterBegin.js
function n(n, r) {
	return n.firstChild instanceof Node ? t(r, n.firstChild) : e(n, r);
}
function r(e, t) {
	if (e instanceof Element) return n(e, t);
}
export { r as t };

//# sourceMappingURL=insertElementAfterBegin-CbKwbRCy.js.map