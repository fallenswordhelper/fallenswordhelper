import { t as e } from "./buffmarket-CQrZzqeK.js";
import { t } from "./_dataAccess-B1JXdQ9J.js";
import { t as n } from "./aGenericFallback-vDVYP0TB.js";
import { t as r } from "./indexAjaxDoc-BLNvX20q.js";
import { t as i } from "./sendEvent-PavwS0SR.js";
import { t as a } from "./fromEntries-COvL1suy.js";
import { t as o } from "./fsPostParam-6oaY3DRn.js";
import { t as s } from "./on-NnM1NZeI.js";
import { t as c } from "./onclick-DS2SxB93.js";
import { t as l } from "./partial-Dx0l5SL8.js";
import { t as u } from "./querySelector-BqTxtTyp.js";
import { t as d } from "./setInnerHtml-0rYBKvhK.js";
import { t as f } from "./layout-DMxM2dzA.js";
// src/modules/app/buffmarket/buy.js
function p(t) {
	return e({
		subcmd: "buy",
		id: t
	});
}
// src/modules/_dataAccess/daBuffMarketBuy.js
function m(e) {
	return n({
		cmd: "buffmarket",
		subcmd: "buy",
		id: e
	}, "Request accepted - buffs have automatically been cast.");
}
function h(e) {
	return t(p, m, e);
}
// src/modules/buffmarket/injectBuffmarket.js
async function g(e, t) {
	i("buffmarket", "search"), t.preventDefault(), d("<div class=\"fshWaiting\">Loading...</div>", e);
	let n = a(new FormData(t.target)), o = await r(n);
	if (!o) return;
	let s = u("#buff-results", o);
	if (!s) return;
	let c = s.parentElement.innerHTML;
	d(c, e);
}
function _(e) {
	let t = document.forms[0];
	s(t, "submit", l(g, e.parentNode));
}
async function v(e, t) {
	let n = e.target.parentNode;
	n.className = "fshActionRow", d("<div class=\"fshSpin\"><span class=\"fshSpinner\"></span></div>", n);
	let r = await h(t);
	if (r?.s) d("<span class=\"fshBuffSuccess\">Buffs have been applied</span>", n);
	else {
		let e = r?.e?.message ?? "Failed";
		d(`<span class="fshBuffFail">${e}</span>`, n);
	}
}
function y(e) {
	let t = o(e.target, "id");
	t && (i("buffmarket", "interceptBuy"), e.stopPropagation(), v(e, t));
}
function b(e) {
	e.target.tagName === "INPUT" && e.target.value === "Buy" && y(e);
}
function x() {
	let e = u("#buff-results");
	e && (_(e), c(f(), b, !0));
}
export { x as default };

//# sourceMappingURL=injectBuffmarket-Cyprwo1x.js.map