import { t as e } from "./sendEvent-PavwS0SR.js";
import { t } from "./createSpan-CSxcKkV9.js";
import { t as n } from "./closestTable-BiLdpL7B.js";
import { t as r } from "./getElementById-Cbk_S2nL.js";
import { t as i } from "./getText-BSwwOoYz.js";
import { t as a } from "./insertElement-DgjegxFX.js";
import { t as o } from "./numberIsNaN-CUzBEpyj.js";
import { t as s } from "./on-NnM1NZeI.js";
import { t as c } from "./partial-Dx0l5SL8.js";
import { t as l } from "./setInnerHtml-0rYBKvhK.js";
import { t as u } from "./intValue-BdBzlTCl.js";
import { t as d } from "./alpha-ObMb3P1S.js";
import { t as f } from "./createDiv-DF8LCUw0.js";
import { t as p } from "./entries-CziJT7Xb.js";
import { t as m } from "./isFunction-C6B_K1sl.js";
import { t as h } from "./layout-DMxM2dzA.js";
import { y as g } from "./constants-U9rLdBPe.js";
import { t as _ } from "./setValue-CM63wyqh.js";
// src/modules/scavenging/lookForMultiplierCount.js
function v(e) {
	n(e).removeAttribute("width");
}
function y(e) {
	let n = t();
	return a(e.parentNode, n), n;
}
function b(e, t, n) {
	let r = u(i(t)), a = Math.floor(r / n).toString();
	l(`&nbsp;&nbsp;Max: ${a} times`, e);
}
function x(t, n, r) {
	e("scavenging", "redrawMaxTimes"), l("", t);
	let i = Number(r.value);
	!o(i) && i !== 0 && b(t, n, i);
}
function S(e, t, n) {
	e && x(e, t, n);
}
function C(e, t, n) {
	let r = c(S, e, t, n);
	r(), s(n, "keyup", r);
}
function w(e) {
	v(e), C(y(e), r("statbar-gold"), r("gold"));
}
function T() {
	let e = r("multiplier_count");
	e && w(e);
}
// src/modules/scavenging/setLastScav.js
function E(e, t) {
	_("lastScavPage", `${g}scavenging&cave_id=${e}&gold=${t}`);
}
// src/modules/scavenging/lookForSendRequest.js
var D = 0;
function O() {
	return D || (D = f(), a(h(), D)), l("", D), D;
}
function k(e, t, n) {
	let r = e.match(t);
	return r ? `${n}: ${r.length}` : "";
}
function A(e, t) {
	let n = t.split(">")[1].split("<")[0];
	return e[n] = (e[n] ?? 0) + 1, e;
}
function j(e) {
	return e.reduce(A, {});
}
function M([e], [t]) {
	return d(e, t);
}
function N([e, t]) {
	return `<br>${t} ${e}(s), `;
}
function P(e) {
	let t = j(e);
	return `<br>${e.length} item(s):${p(t).sort(M).map(N).join("")}`;
}
function F(e) {
	let t = e.match(/Item Gained: <strong>[^<]+<\/strong>/g);
	return t ? P(t) : "";
}
function I() {
	e("scavenging", "multiScav");
	let t = "", n = r("scavenge_results");
	if (n) {
		let e = n.innerHTML;
		t += k(e, /victorious/g, "Victories"), t += k(e, /defeated/g, ", Defeats"), t += F(e);
	}
	return t;
}
function L(e) {
	return function(t, n, r) {
		e(t, n, r), E(r, n), l(I(), O());
	};
}
function R() {
	if (!sendRequest) return;
	let e = sendRequest;
	m(e) && (sendRequest = L(e));
}
// src/modules/scavenging/scavenging.js
function z() {
	R(), T();
}
export { z as default };

//# sourceMappingURL=scavenging-Z9ojB-H6.js.map