import { B as e, Ct as t, G, H, I, L, R, W, _, bt as l, et as u, j, ot as f, q as p, r, rt as h, st as g, v, w, y, yt as b } from "./disclose-version-DPjHecZT.js";
import { t as x } from "./closestTable-_21sCY9o.js";
import { t as S } from "./getTextTrim-CdcfNgkx.js";
import { t as C } from "./jQueryNotPresent-BYxVr5cR.js";
import { t as c } from "./querySelector-BqTxtTyp.js";
import { t as T } from "./querySelectorArray-DJXTmWUP.js";
import { t as E } from "./layout-B0yvanw7.js";
import { t as D } from "./getCustomUrlParameter-BIwBWCXj.js";
import { t as O } from "./intValue-BdBzlTCl.js";
import { t as k } from "./indexAjaxDoc-NX5PympK.js";
import { t as A } from "./getApp-PgRPnm4m.js";
import { t as d } from "./infoBox-SZwQIBLt.js";
import { t as M } from "./_dataAccess-B1JXdQ9J.js";
import { t as N } from "./dynamicAlert-Bv4llBvH.js";
import { t as P } from "./sendEvent-BICvaXZw.js";
import { t as F } from "./addCommas-BmLUa77J.js";
import { t as i } from "./system-BuxcID9h.js";
// src/modules/app/potionbazaar/buyitem.js
function a(e, t) {
	return A({
		cmd: "potionbazaar",
		subcmd: "buyitem",
		item_id: e,
		quantity: t
	});
}
// src/modules/_dataAccess/daBazaarBuy.js
async function o(e, t) {
	let G = await k({
		cmd: "potionbazaar",
		subcmd: "buyitem",
		item_id: e,
		quantity: t
	});
	if (!G) return { s: !1 };
	let H = d(G);
	return H === "You purchased the item!" ? {
		r: Array(t),
		s: !0
	} : {
		e: { message: H },
		s: !1
	};
}
// src/modules/bazaar/Bazaar.svelte
var z = H("<button type=\"button\" class=\"custombutton\">Buy</button>"), B = H("<span class=\"fshSpinner fshSpinner12\"></span>"), V = H("<div class=\"potion svelte-1hjhr0k\"><img class=\"potion-img tip-dynamic svelte-1hjhr0k\" alt=\"Potion\"/> <div class=\"prices svelte-1hjhr0k\"> <img alt=\"Gold\" title=\"Gold\"/> x <input type=\"number\" min=\"1\" max=\"100\" class=\"svelte-1hjhr0k\"/> <br/> <img alt=\"Gold\" title=\"Gold\"/></div> <div class=\"btn-container svelte-1hjhr0k\"><!></div></div>"), m = H("<div id=\"bazaar\" class=\"svelte-1hjhr0k\"></div>");
function U(H, L) {
	l(L, !0);
	let W = r(L, "potions", 19, () => []), x = g(W());
	async function S(e) {
		P("bazaar", "buyButton"), e.promise = function(e, t) {
			return M(a, o, e, t);
		}(e.id, e.count);
		let t = await e.promise;
		t?.s ? N(`You successfully purchased ${e.count} potion${e.count > 1 ? "s" : ""}`) : t?.e && N(t.e.message);
	}
	var C = m();
	j(C, 21, () => x, (e) => e.id, (H, L, W) => {
		var l = V(), j = h(l), r = f(j, 2), g = h(r), b = f(g), x = f(b, 2);
		v(x);
		var C = f(x, 3), c = f(C);
		t(r);
		var T = f(r, 2), E = h(T);
		I(E, () => p(L).promise, (t) => {
			var G = B();
			e(t, G);
		}, (t) => {
			var H = z();
			G("click", H, () => {
				S(p(L));
			}), e(t, H);
		}), t(T), t(l), u((e, t) => {
			w(j, `background: url('${i ?? ""}ui/inventory/2x3.png')`), y(j, "src", p(L).img), y(j, "data-tipped", p(L).fetch), R(g, `${e ?? ""} `), y(b, "src", `${i ?? ""}currency/0.png`), R(C, ` = ${t ?? ""} `), y(c, "src", `${i ?? ""}currency/0.png`);
		}, [() => F(p(L).price), () => F(p(L).price * p(L).count)]), _(x, () => p(L).count, (e) => p(L).count = e), e(H, l);
	}), t(C), e(H, C), b();
}
W(["click"]);
// src/modules/bazaar/bazaar.js
var s = (e) => ({
	p: e,
	ccy: c("img[src*=\"/currency/\"]", x(e).nextElementSibling)
}), n = ({ p: e, ccy: t }) => ({
	id: Number(D(e.href, "item_id")),
	img: e.children[0].src,
	fetch: e.firstChild.dataset.tipped,
	price: O(S(t.parentElement.previousElementSibling)),
	count: 1,
	promise: Promise.resolve()
});
function K() {
	if (!E() || C()) return;
	let e = T("a[href*=\"&subcmd=buyitem&\"]", E());
	e.length && function(e) {
		let t = e.map(s);
		if (t.some(({ ccy: e }) => !e)) return;
		let G = t.map(n);
		L(U, {
			target: E(),
			props: { potions: G }
		}), x(x(e[0]).parentElement).remove();
	}(e);
}
export { K as default };

//# sourceMappingURL=bazaar-_usOIqgZ.js.map