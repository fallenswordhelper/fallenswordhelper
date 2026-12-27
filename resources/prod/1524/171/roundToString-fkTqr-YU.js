import { t } from "./numberIsNaN-CUzBEpyj.js";
// src/modules/common/round.js
function e(e, n) {
	let r = 10 ** n;
	return t(r) && (r = 1), Math.round(e * r) / r;
}
// src/modules/common/roundToString.js
function n(t, n) {
	return e(t, n).toString();
}
export { e as n, n as t };

//# sourceMappingURL=roundToString-fkTqr-YU.js.map