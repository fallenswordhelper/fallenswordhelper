import { t } from "./getElementById-Cbk_S2nL.js";
import { t as e } from "./getText-BSwwOoYz.js";
// src/modules/common/playerName.js
var n = null, r = () => function() {
	let n = t("statbar-character");
	return n && e(n);
}() || typeof window.self == "string" && window.self;
function i() {
	if (!n) {
		let t = r();
		t && (n = t);
	}
	return n;
}
export { i as t };

//# sourceMappingURL=playerName-D9lJLxIB.js.map