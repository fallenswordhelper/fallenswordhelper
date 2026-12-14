import { t as e } from "./sendEvent-DH5ZvYwi.js";
import { t } from "./createDiv-DF8LCUw0.js";
import { t as n } from "./getElementById-Cbk_S2nL.js";
import { t as r } from "./insertElement-DgjegxFX.js";
import { t as i } from "./on-NnM1NZeI.js";
import { t as a } from "./onclick-DS2SxB93.js";
import { t as o } from "./setInnerHtml-0rYBKvhK.js";
import { t as s } from "./layout-DMxM2dzA.js";
import { t as c } from "./addCommas-BmLUa77J.js";
import { t as l } from "./createButton-nWSbnfIH.js";
import { t as u } from "./closestTd-CLcyfE6K.js";
import { t as d } from "./intValue-BdBzlTCl.js";
import { t as f } from "./getText-BSwwOoYz.js";
// src/modules/marketplace.js
var p = 0, m = 0, h = 0;
function g() {
	return p ||= n("amount");
}
function _() {
	return m ||= n("price");
}
function v() {
	return h || (h = t({ className: "fshBlue fshCenter" }), r(s(), h)), h;
}
function y(e, t) {
	let n = e * t;
	return n + Math.ceil(n / 200);
}
function b(e) {
	let t = g().value;
	o(`You are offering to buy <b>${t}</b> FSP for >> <b>${c(e)}</b> (Total: ${c(y(t, e))})`, v());
}
function x() {
	h?.innerHTML !== "" && o("", h);
}
function S() {
	e("marketplace", "addMarketplaceWarning");
	let t = _();
	if (t) {
		let e = Number(t.value);
		e ? b(e) : x();
	}
}
function C() {
	return d(f(n("statbar-gold")));
}
function w() {
	return l({
		innerText: "Spend It All",
		style: "font-size: 8px; position: absolute;"
	});
}
function T(e, t) {
	if (!e || !t) return;
	let n = Number(e.value);
	t.value = n && n > 0 ? Math.floor(C() / n / 1.005) : "", S();
}
function E(e, t) {
	u(e).append(t);
}
function D() {
	if (!g() || !_()) return;
	let e = w();
	a(e, () => T(g(), _())), E(g(), e);
	let t = w();
	a(t, () => T(_(), g())), E(_(), t);
}
function O() {
	D(), i(s(), "keyup", S);
}
export { O as default };

//# sourceMappingURL=marketplace-MYVB2MP7.js.map