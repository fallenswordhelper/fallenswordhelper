import { r as e } from "./now-DlWxc2Pp.js";
import { t } from "./partial-Dx0l5SL8.js";
// src/modules/common/onlineDot.js
var n = [
	(e, t) => e.day ? t + parseInt(e.day, 10) * 1440 : t,
	(e, t) => e.hour ? t + parseInt(e.hour, 10) * 60 : t,
	(e, t) => e.min ? t + parseInt(e.min, 10) : t,
	(t, n) => t.last_login ? Math.floor((e() - t.last_login) / 60) : n,
	(e, t) => "last_login" in e && !e.last_login ? 99999 : t
];
function r(e, t, n) {
	return n(e, t);
}
var i = [
	[2, "greenDiamond"],
	[5, "yellowDiamond"],
	[30, "orangeDiamond"],
	[10080, "offlineDot"],
	[44640, "sevenDayDot"]
];
function a(e, t) {
	return e < t[0];
}
function o(e) {
	let o = function(e) {
		return n.reduce(t(r, e), 0);
	}(e), s = i.find(t(a, o));
	return function(e) {
		let t = "Offline";
		return e === "greenDiamond" && (t = "Online"), `<span class="fshDot ${e}" data-tooltip="${t}"></span>`;
	}(s ? s[1] : "redDot");
}
export { o as t };

//# sourceMappingURL=onlineDot-Cf0Mu71Q.js.map