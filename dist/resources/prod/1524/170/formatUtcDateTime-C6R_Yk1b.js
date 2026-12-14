import { t as e } from "./padZ-BCXgWQDP.js";
import { n as t, t as n } from "./isDate-S5VoyNi6.js";
// src/modules/common/formatUtcDateTime.js
function r(t) {
	return [
		t.getUTCMonth() + 1,
		t.getUTCDate(),
		t.getUTCHours(),
		t.getUTCMinutes(),
		t.getUTCSeconds()
	].map(e);
}
function i(e) {
	return [e.getUTCFullYear().toString()].concat(r(e));
}
function a(e) {
	if (n(e)) return t(i(e));
}
export { a as t };

//# sourceMappingURL=formatUtcDateTime-C6R_Yk1b.js.map