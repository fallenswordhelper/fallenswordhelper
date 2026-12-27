import { t } from "./numberIsNaN-CUzBEpyj.js";
// src/modules/common/changeMinMax.js
function e(t) {
	return parseInt($(t).val(), 10);
}
function n(n, r) {
	let i = e("#fshMinLvl"), a = e("#fshMaxLvl");
	t(i) || t(a) || (n(i, a), r());
}
// src/modules/common/lvlTests.js
var r = [
	(t) => !t,
	(t, e) => !e,
	(e, n) => t(e) && t(n),
	(e, n, r) => t(e) && r <= n,
	(e, n, r) => e <= r && t(n),
	(t, e, n) => t <= n && n <= e
];
function i(t, e, n, r) {
	return t.some((t) => t(n, r, e));
}
export { r as n, n as r, i as t };

//# sourceMappingURL=lvlTests-BWedZ9F_.js.map