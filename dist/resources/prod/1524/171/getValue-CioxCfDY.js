import { n, t } from "./isUndefined-ChcGs6y7.js";
import "./constants-DcTCECZz.js";
import { t as e } from "./dataObj-DSim5D6J.js";
import { t as r } from "./devStdOut-DnXVAaPJ.js";
// src/modules/system/getValue.js
var i = [
	["S]", (n) => n.slice(2)],
	["N]", (n) => parseInt(n.slice(2), 10)],
	["B]", (n) => n.slice(2) === "true"]
];
function a(a) {
	return !a.startsWith("screenview__") && t(e[a]) && r("No default setting available", a, e[a]), function(e, r) {
		let a = window.localStorage.getItem("GM_" + e);
		return n(a) || t(a) ? r : function(n) {
			let t = i.find((t) => n.startsWith(t[0]));
			return t ? t[1](n) : n;
		}(a);
	}(a, e[a]);
}
export { a as t };

//# sourceMappingURL=getValue-CioxCfDY.js.map