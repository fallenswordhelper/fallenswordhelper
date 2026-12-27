import { t as e } from "./buffmarket-DQYbcV1X.js";
import { t } from "./_dataAccess-B1JXdQ9J.js";
import { t as n } from "./aGenericFallback-EmbOxh8K.js";
import { t as r } from "./indexAjaxDoc-NX5PympK.js";
import { t as i } from "./sendEvent-BICvaXZw.js";
import { t as a } from "./fromEntries-PBgnAI6i.js";
import { t as o } from "./fsPostParam-NzVzX-lP.js";
import { t as s } from "./on-NnM1NZeI.js";
import { t as c } from "./onclick-CPLOaS-S.js";
import { t as l } from "./partial-Dx0l5SL8.js";
import { t as u } from "./querySelector-BqTxtTyp.js";
import { t as d } from "./setInnerHtml-0rYBKvhK.js";
import { t as f } from "./layout-B0yvanw7.js";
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
// src/modules/buffmarket/injectBuffmarket.js
async function h(e, t) {
	i("buffmarket", "search"), t.preventDefault(), d("<div class=\"fshWaiting\">Loading...</div>", e);
	let n = a(new FormData(t.target)), o = await r(n);
	if (!o) return;
	let s = u("#buff-results", o);
	if (!s) return;
	let c = s.parentElement.innerHTML;
	d(c, e);
}
async function g(e, n) {
	let r = e.target.parentNode;
	r.className = "fshActionRow", d("<div class=\"fshSpin\"><span class=\"fshSpinner\"></span></div>", r);
	let i = await function(e) {
		return t(p, m, e);
	}(n);
	if (i?.s) d("<span class=\"fshBuffSuccess\">Buffs have been applied</span>", r);
	else {
		let e = i?.e?.message ?? "Failed";
		d(`<span class="fshBuffFail">${e}</span>`, r);
	}
}
function _(e) {
	e.target.tagName === "INPUT" && e.target.value === "Buy" && function(e) {
		let t = o(e.target, "id");
		t && (i("buffmarket", "interceptBuy"), e.stopPropagation(), g(e, t));
	}(e);
}
function v() {
	let e = u("#buff-results");
	e && (function(e) {
		let t = document.forms[0];
		s(t, "submit", l(h, e.parentNode));
	}(e), c(f(), _, !0));
}
export { v as default };

//# sourceMappingURL=injectBuffmarket-CdK2rMm1.js.map