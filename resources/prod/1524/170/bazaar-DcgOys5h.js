import { $ as e, B as t, G as n, H as r, I as i, L as a, R as o, St as s, W as c, _ as l, _t as u, at as d, j as f, nt as p, ot as m, q as h, r as g, v as _, vt as v, w as y, y as b } from "./disclose-version-VpsR00ry.js";
import { t as x } from "./closestTable-BiLdpL7B.js";
import { t as S } from "./getTextTrim-HQSCI6A3.js";
import { t as C } from "./jQueryNotPresent-BrToAlml.js";
import { t as w } from "./querySelector-BqTxtTyp.js";
import { t as T } from "./querySelectorArray-DpCExRwK.js";
import { t as E } from "./layout-DMxM2dzA.js";
import { t as D } from "./getCustomUrlParameter-BIwBWCXj.js";
import { t as O } from "./intValue-BdBzlTCl.js";
import { t as k } from "./indexAjaxDoc-BLNvX20q.js";
import { t as A } from "./getApp-DxlUV0qI.js";
import { t as j } from "./infoBox-C0lJ8Xwp.js";
import { t as M } from "./_dataAccess-B1JXdQ9J.js";
import { t as N } from "./dynamicAlert-g4uPDw9u.js";
import { t as P } from "./sendEvent-DH5ZvYwi.js";
import { t as F } from "./addCommas-BmLUa77J.js";
import { t as I } from "./system-BuxcID9h.js";
// src/modules/app/potionbazaar/buyitem.js
function L(e, t) {
	return A({
		cmd: "potionbazaar",
		subcmd: "buyitem",
		item_id: e,
		quantity: t
	});
}
// src/modules/_dataAccess/daBazaarBuy.js
async function R(e, t) {
	let n = await k({
		cmd: "potionbazaar",
		subcmd: "buyitem",
		item_id: e,
		quantity: t
	});
	if (!n) return { s: !1 };
	let r = j(n);
	return r === "You purchased the item!" ? {
		r: Array(t),
		s: !0
	} : {
		e: { message: r },
		s: !1
	};
}
function z(e, t) {
	return M(L, R, e, t);
}
// src/modules/bazaar/Bazaar.svelte
var B = r("<button type=\"button\" class=\"custombutton\">Buy</button>"), V = r("<span class=\"fshSpinner fshSpinner12\"></span>"), H = r("<div class=\"potion svelte-1hjhr0k\"><img class=\"potion-img tip-dynamic svelte-1hjhr0k\" alt=\"Potion\"/> <div class=\"prices svelte-1hjhr0k\"> <img alt=\"Gold\" title=\"Gold\"/> x <input type=\"number\" min=\"1\" max=\"100\" class=\"svelte-1hjhr0k\"/> <br/> <img alt=\"Gold\" title=\"Gold\"/></div> <div class=\"btn-container svelte-1hjhr0k\"><!></div></div>"), U = r("<div id=\"bazaar\" class=\"svelte-1hjhr0k\"></div>");
function W(r, a) {
	v(a, !0);
	let c = g(a, "potions", 19, () => []), x = m(c());
	async function S(e) {
		P("bazaar", "buyButton"), e.promise = z(e.id, e.count);
		let t = await e.promise;
		t?.s ? N(`You successfully purchased ${e.count} potion${e.count > 1 ? "s" : ""}`) : t?.e && N(t.e.message);
	}
	var C = U();
	f(C, 21, () => x, (e) => e.id, (r, a, c) => {
		var u = H(), f = p(u), m = d(f, 2), g = p(m), v = d(g), x = d(v, 2);
		_(x);
		var C = d(x, 3), w = d(C);
		s(m);
		var T = d(m, 2), E = p(T);
		i(E, () => h(a).promise, (e) => {
			var n = V();
			t(e, n);
		}, (e) => {
			var r = B();
			n("click", r, () => {
				S(h(a));
			}), t(e, r);
		}), s(T), s(u), e((e, t) => {
			y(f, `background: url('${I ?? ""}ui/inventory/2x3.png')`), b(f, "src", h(a).img), b(f, "data-tipped", h(a).fetch), o(g, `${e ?? ""} `), b(v, "src", `${I ?? ""}currency/0.png`), o(C, ` = ${t ?? ""} `), b(w, "src", `${I ?? ""}currency/0.png`);
		}, [() => F(h(a).price), () => F(h(a).price * h(a).count)]), l(x, () => h(a).count, (e) => h(a).count = e), t(r, u);
	}), s(C), t(r, C), u();
}
c(["click"]);
// src/modules/bazaar/bazaar.js
var G = (e) => ({
	p: e,
	ccy: w("img[src*=\"/currency/\"]", x(e).nextElementSibling)
}), K = ({ p: e, ccy: t }) => ({
	id: Number(D(e.href, "item_id")),
	img: e.children[0].src,
	fetch: e.firstChild.dataset.tipped,
	price: O(S(t.parentElement.previousElementSibling)),
	count: 1,
	promise: Promise.resolve()
});
function q(e) {
	let t = e.map(G);
	if (t.some(({ ccy: e }) => !e)) return;
	let n = t.map(K);
	a(W, {
		target: E(),
		props: { potions: n }
	}), x(x(e[0]).parentElement).remove();
}
function J() {
	if (!E() || C()) return;
	let e = T("a[href*=\"&subcmd=buyitem&\"]", E());
	e.length && q(e);
}
export { J as default };

//# sourceMappingURL=bazaar-DcgOys5h.js.map