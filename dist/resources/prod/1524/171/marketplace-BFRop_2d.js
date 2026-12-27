import { t } from "./sendEvent-BICvaXZw.js";
import { t as e } from "./createDiv-BVWB432F.js";
import { t as n } from "./getElementById-Cbk_S2nL.js";
import { t as r } from "./insertElement-DgjegxFX.js";
import { t as i } from "./on-NnM1NZeI.js";
import { t as a } from "./onclick-CPLOaS-S.js";
import { t as o } from "./setInnerHtml-0rYBKvhK.js";
import { t as s } from "./layout-B0yvanw7.js";
import { t as c } from "./addCommas-BmLUa77J.js";
import { t as l } from "./createButton-CABWawdZ.js";
import { t as u } from "./closestTd-B127vAt2.js";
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
	t("marketplace", "addMarketplaceWarning");
	let n = _();
	if (n) {
		let t = Number(n.value);
		t ? function(t) {
			let n = g().value;
			o(`You are offering to buy <b>${n}</b> FSP for >> <b>${c(t)}</b> (Total: ${c(function(t, e) {
				let n = t * e;
				return n + Math.ceil(n / 200);
			}(n, t))})`, (h || (h = e({ className: "fshBlue fshCenter" }), r(s(), h)), h));
		}(t) : h?.innerHTML !== "" && o("", h);
	}
}
function y() {
	return l({
		innerText: "Spend It All",
		style: "font-size: 8px; position: absolute;"
	});
}
function b(t, e) {
	if (!t || !e) return;
	let r = Number(t.value);
	e.value = r && r > 0 ? Math.floor(d(f(n("statbar-gold"))) / r / 1.005) : "", v();
}
function x(t, e) {
	u(t).append(e);
}
function S() {
	(function() {
		if (!g() || !_()) return;
		let t = y();
		a(t, () => b(g(), _())), x(g(), t);
		let e = y();
		a(e, () => b(_(), g())), x(_(), e);
	})(), i(s(), "keyup", v);
}
export { S as default };

//# sourceMappingURL=marketplace-BFRop_2d.js.map