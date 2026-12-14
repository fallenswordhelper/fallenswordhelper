import { t as e } from "./getUrlParameter-B_W3RTHs.js";
import { t } from "./sendEvent-DH5ZvYwi.js";
import { t as n } from "./createSpan-CSxcKkV9.js";
import { t as r } from "./closestTr-BzmKQbTr.js";
import { t as i } from "./getElementById-Cbk_S2nL.js";
import { t as a } from "./getText-BSwwOoYz.js";
import { t as o } from "./insertElement-DgjegxFX.js";
import { t as s } from "./insertTextBeforeEnd-Cl3Gm3Vc.js";
import { t as c } from "./numberIsNaN-CUzBEpyj.js";
import { t as l } from "./on-NnM1NZeI.js";
import { t as u } from "./partial-Dx0l5SL8.js";
import { t as d } from "./querySelector-BqTxtTyp.js";
import { t as f } from "./querySelectorArray-DpCExRwK.js";
import { t as p } from "./regExpFirstCapture-C6YGwScK.js";
import { t as m } from "./setInnerHtml-0rYBKvhK.js";
import { t as h } from "./setText-BSCZj5zO.js";
import { p as g } from "./constants-U9rLdBPe.js";
import { t as _ } from "./intValue-BdBzlTCl.js";
import { t as v } from "./setValue-CM63wyqh.js";
import { n as y } from "./system-BuxcID9h.js";
import { t as b } from "./upgradeAlert-0hIpQcE8.js";
// src/modules/upgrades.js
var x = 0, S = 0, C = {};
function w(e, t) {
	return a(t).includes(e);
}
function T(e) {
	return x.find(u(w, e));
}
function E(e) {
	return T(e).nextElementSibling.nextElementSibling.nextElementSibling;
}
function D(e, t) {
	return t === "amount" ? RegExp(`\\+(\\d+) ${e}`) : /(?<cost>\d{1,3})\xA0/u;
}
function O(e, t, n) {
	if (!C[e][n]) {
		let r = D(e, n), i = p(r, a(t));
		C[e][n] = i;
	}
	return C[e][n];
}
function k(e, t) {
	return O(e, t, "amount");
}
function A(e, t) {
	return O(e, t.nextElementSibling, "cost");
}
function j(e, t) {
	if (C[e] || (C[e] = {}), !C[e].span) {
		let r = n();
		s(t, " "), o(t, r), C[e].span = r;
	}
	return C[e].span;
}
function M(e, t, n, r) {
	let i = k(e, t), a = A(e, t), o = Math.floor(S / a) * i;
	n * a <= S ? (o = n * i, r.className = "fshBlue") : r.className = "fshRed", h(`(+${o} stamina)`, r);
}
function N(e, n, r) {
	t("upgrades", "updateStamCount");
	let { target: i } = r, a = Number(i.value), o = j(e, n);
	c(a) || a === 0 ? o.className = "fshHide" : M(e, n, a, o);
}
function P(e) {
	let t = T(e);
	l(d("input[name=\"quantity\"]", r(t)), "keyup", u(N, e, t));
}
function F() {
	S = _(a(i("statbar-fsp"))), P("Current"), P("Maximum"), m(`<a href="${y}${g}marketplace">Sell at Marketplace</a>`, E("Gold"));
}
function I(e, t) {
	let n = T(e).nextElementSibling.nextElementSibling;
	if (n) {
		let e = Number(p(/(?<value>\d{1,3}) \/ 115/, n.innerHTML));
		v(t, e + 5);
	}
}
function L() {
	x = f("#pCC > table:last-of-type > tbody > tr:nth-child(even) > td:first-child"), x.length < 1 || (I("+1 Max Allies", "alliestotal"), I("+1 Max Enemies", "enemiestotal"), F());
}
// src/modules/chrome/pageSwitcher/points.js
function R() {
	e("type") === "1" ? b() : L();
}
export { R as default };

//# sourceMappingURL=points-JOjYOAVi.js.map