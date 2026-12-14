import { t as e } from "./getElementById-Cbk_S2nL.js";
import { t } from "./getText-BSwwOoYz.js";
// src/modules/common/playerName.js
var n = null;
function r() {
	let n = e("statbar-character");
	return n && t(n);
}
var i = () => typeof window.self == "string" && window.self, a = () => r() || i();
function o() {
	if (!n) {
		let e = a();
		e && (n = e);
	}
	return n;
}
export { o as t };

//# sourceMappingURL=playerName-DcsEZkPi.js.map