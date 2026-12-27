import { t as e } from "./asInt-D8jqZ0mV.js";
import "./constants-DcTCECZz.js";
import { t } from "./getValue-CioxCfDY.js";
// src/modules/common/levelHighlight.js
var n = 0;
function r(e, t) {
	return e.find(([e]) => e(t))?.[1](t);
}
function i() {
	return n ||= t("characterVirtualLevel") || e("stat-level");
}
var a = [
	[(e) => e > 4049, () => 50],
	[(e) => e > 4039, (e) => e - 4e3],
	[(e) => e > 3039, () => 40],
	[(e) => e > 3029, (e) => e - 3e3],
	[(e) => e > 2029, () => 30],
	[(e) => e > 2019, (e) => e - 2e3],
	[(e) => e > 1019, () => 20],
	[(e) => e > 1009, (e) => e - 1e3],
	[(e) => e > 209, () => 10],
	[(e) => e > 204, (e) => e - 200],
	[(e) => e > 5, () => 5],
	[(e) => e > 0, (e) => e - 1]
];
function o() {
	var e = i();
	return e - r(a, e);
}
var s = [
	[(e) => e > 3999, () => 50],
	[(e) => e > 2999, () => 40],
	[(e) => e > 1999, () => 30],
	[(e) => e > 999, () => 20],
	[(e) => e > 199, () => 10],
	[() => !0, () => 5]
];
function c() {
	var e = i();
	return e + r(s, e);
}
function l(e) {
	return e > 700 ? 100 + Math.floor((e - 1) / 1e3) * 25 : e > 300 ? 50 : 25;
}
var u = [
	701,
	301,
	50
];
function d() {
	var e = i();
	return e < 50 ? 0 : e + l(e);
}
function f() {
	return function(e) {
		if (e < 50) return 0;
		let t = l(e), n = function(e) {
			return e > 1e3 ? Math.floor((e - 1) / 1e3) * 1e3 + 1 : u.find((t) => e >= t);
		}(e);
		return e - t < n ? Math.max(Math.min(n, e - l(e - t)), 50) : Math.max(e - t, 50);
	}(i());
}
export { c as i, o as n, d as r, f as t };

//# sourceMappingURL=levelHighlight--emNp6Gv.js.map