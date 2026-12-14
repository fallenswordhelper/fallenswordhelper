import { t as e } from "./padZ-BCXgWQDP.js";
import { n as t, t as n } from "./isDate-S5VoyNi6.js";
// src/modules/common/formatLocalDateTime.js
function r(t) {
	return [
		t.getMonth() + 1,
		t.getDate(),
		t.getHours(),
		t.getMinutes(),
		t.getSeconds()
	].map(e);
}
function i(e) {
	return [e.getFullYear().toString()].concat(r(e));
}
function a(e) {
	if (n(e)) return t(i(e));
}
export { a as t };

//# sourceMappingURL=formatLocalDateTime-4iAJdpph.js.map