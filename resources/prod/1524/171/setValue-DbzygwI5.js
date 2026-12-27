import { t } from "./isBoolean-BBT6DI2V.js";
import { t as e } from "./isString-BFbtd1lV.js";
import "./constants-DcTCECZz.js";
import { t as n } from "./devStdOut-DnXVAaPJ.js";
// src/modules/system/setValue.js
function r(t, e, r) {
	try {
		window.localStorage.setItem("GM_" + t, e + r);
	} catch (t) {
		n(t);
	}
}
var i = [
	[e, (t, e) => {
		r(t, "S]", e);
	}],
	[(t) => typeof t == "number", (t, e) => {
		e.toString().indexOf(".") < 0 && r(t, "N]", e);
	}],
	[t, (t, e) => {
		r(t, "B]", e);
	}]
];
function a(t, e) {
	let n = i.find((t) => t[0](e));
	n && n[1](t, e);
}
export { a as t };

//# sourceMappingURL=setValue-DbzygwI5.js.map