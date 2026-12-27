import { t } from "./jsonParse-Djva63En.js";
import { t as e } from "./regExpExec-BC8iIfmU.js";
import { t as n } from "./getValue-CioxCfDY.js";
// src/modules/system/getValueJSON.js
function r(t, n) {
	if (typeof n == "string") {
		let t = e(/^(?<year>\d{4})-(?<month>\d{2})-(?<date>\d{2})T(?<hr>\d{2}):(?<min>\d{2}):(?<sec>\d{2}(?:\.\d*)?)Z$/, n);
		if (t) return new Date(Date.UTC(Number(t[1]), Number(t[2]) - 1, Number(t[3]), Number(t[4]), Number(t[5]), Number(t[6])));
	}
	return n;
}
function i(e) {
	let i = n(e);
	if (i) return t(i, r);
}
export { i as t };

//# sourceMappingURL=getValueJSON-Dna-KEdg.js.map