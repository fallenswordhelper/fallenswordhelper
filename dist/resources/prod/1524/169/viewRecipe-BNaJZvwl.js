import { t as e } from "./jQueryPresent-DbEnGPBl.js";
import { $ as t, B as n, D as r, F as i, G as a, H as o, L as s, R as c, St as l, U as u, W as d, _ as ee, _t as f, at as p, dt as m, f as h, it as g, nt as _, pt as v, q as y, v as te, vt as b, w as x, xt as S } from "./disclose-version-VpsR00ry.js";
import { t as C } from "./querySelector-BqTxtTyp.js";
import { t as w } from "./layout-DMxM2dzA.js";
import { t as T } from "./getText-BSwwOoYz.js";
import { t as E } from "./querySelectorArray-DpCExRwK.js";
import { t as D } from "./system-BuxcID9h.js";
import { r as O } from "./transition-D3WqWMMr.js";
import { t as k } from "./indexAjaxDoc-BLNvX20q.js";
import { t as A } from "./inventing-DohBKfh2.js";
import { t as j } from "./infoBox-C0lJ8Xwp.js";
import { t as M } from "./_dataAccess-B1JXdQ9J.js";
import { t as N } from "./sendEvent-PavwS0SR.js";
import { t as P } from "./LinkBtn-D6jijlSz.js";
import { t as F } from "./createAnchor-B7axP26k.js";
import { t as I } from "./insertElement-DgjegxFX.js";
import { t as L } from "./insertElementBefore-Bjm5v3TW.js";
import { t as R } from "./interceptSubmit-CS7vQUOT.js";
import { t as z } from "./itemIdFromImg-BUKftsTt.js";
import { t as B } from "./xPath-C3l3ItdN.js";
import { G as V, nt as H } from "./constants-U9rLdBPe.js";
// src/modules/inventing/viewRecipe/parseRecipe.js
function U(e) {
	let [t, n] = T(C("tr:nth-child(2) td", e)).split("/").map((e) => parseInt(e, 10));
	return {
		have: t,
		need: n
	};
}
function W() {
	return E(`#pCC td[background^="${D}ui/inventory/"]`).map((e) => e.parentElement.parentElement).map(U);
}
function G() {
	return W().reduce((e, t) => Math.min(e, Math.floor(t.have / t.need)), 1e400);
}
// src/modules/app/inventing/doinvent.js
function K(e) {
	return A({
		subcmd: "doinvent",
		recipe_id: e
	});
}
// src/modules/_dataAccess/daDoInvent.js
function q(e) {
	let t = j(e);
	return t.includes("successfully") ? {
		r: { item: {} },
		s: !0
	} : {
		e: { message: t },
		s: !1
	};
}
async function J(e) {
	let t = await k({
		cmd: "inventing",
		subcmd: "doinvent",
		recipe_id: e
	});
	return t ? q(t) : { s: !1 };
}
function Y(e) {
	return M(K, J, e);
}
// src/modules/inventing/viewRecipe/QuickInvent.svelte
var X = o("<div class=\"qi-error-container svelte-dv75vr\"><div class=\"qi-error-heading svelte-dv75vr\">INFORMATION</div> <div> </div></div>"), Z = o("<div class=\"qi-container svelte-dv75vr\"><label for=\"quick-invent-amount\">Select how many to quick invent</label> <input class=\"custominput svelte-dv75vr\" min=\"1\" required=\"\" step=\"1\" type=\"number\"/> <!> <button class=\"custombutton svelte-dv75vr\" type=\"button\">Quick Invent</button> <div><!> <div class=\"composing-progress svelte-dv75vr\"><div class=\"composing-progress-bar svelte-dv75vr\"></div> <p class=\"svelte-dv75vr\"> </p></div> <div class=\"qi-results-container svelte-dv75vr\"><div class=\"qi-result qi-result-success svelte-dv75vr\"> </div> <div class=\"qi-result qi-result-failure svelte-dv75vr\"> </div></div></div></div>");
function Q(e, o) {
	b(o, !0);
	let s = v(void 0), d = v(1), C = v(0), w = v(0), T = v(0), E = v("");
	function D() {
		m(C, 0), m(w, 0), m(T, 0), m(E, "");
	}
	function k() {
		m(d, o.max, !0), N("inventing", "maxInventButton");
	}
	async function A(e, t) {
		let n = await e;
		if (!n || n.s === !0) {
			let e = await Y(t);
			return e?.s ? e.r.success_count > 0 ? m(C, y(C) + 1) : m(w, y(w) + 1) : m(E, e?.e?.message ?? "Server Error", !0), m(T, 100 * ((y(C) + y(w)) / y(d))), e;
		}
		return n;
	}
	function j() {
		y(s).checkValidity() ? (N("inventing", "quickInvent"), D(), Array(y(d)).fill(o.recipeID).reduce(A, Promise.resolve())) : y(s).reportValidity();
	}
	var M = Z(), F = p(_(M), 2);
	te(F), h(F, (e) => m(s, e), () => y(s));
	var I = p(F, 2);
	P(I, {
		onclick: k,
		children: (e, t) => {
			S();
			var r = u("(max)");
			n(e, r);
		},
		$$slots: { default: !0 }
	});
	var L = p(I, 2), R = p(L, 2), z = _(R), B = (e) => {
		var i = X(), a = p(_(i), 2), o = g(a, !0);
		l(i), t(() => c(o, y(E))), r(3, i, () => O), n(e, i);
	};
	i(z, (e) => {
		y(E) && e(B);
	});
	var V = p(z, 2), H = _(V), U = p(H, 2), W = g(U);
	l(V);
	var G = p(V, 2), K = _(G), q = g(K), J = p(K, 2), Q = g(J);
	l(G), l(R), l(M), t(() => {
		x(H, `width: ${y(T) ?? ""}%;`), c(W, `${y(C) + y(w)} / ${y(d) ?? ""}`), c(q, `Successes: ${y(C) ?? ""}`), c(Q, `Failures: ${y(w) ?? ""}`);
	}), ee(F, () => y(d), (e) => m(d, e)), a("click", L, j), n(e, M), f();
}
d(["click"]);
// src/modules/inventing/viewRecipe/injectInvent.js
function ne() {
	let e = C("input[name=\"recipe_id\"]");
	if (!e) return;
	let t = G();
	s(Q, {
		props: {
			max: t,
			recipeID: e.value
		},
		target: w()
	});
}
// src/modules/inventing/viewRecipe/injectViewRecipe.js
function re(e) {
	return `${H}items${V}view&item_id=${e}`;
}
function ie(e) {
	return F({
		href: re(e),
		target: "_blank"
	});
}
function $(e, t) {
	let n = z(t);
	if (!n) return;
	let r = ie(n);
	L(r, e), I(r, e);
}
function ae(e) {
	$(e, e);
}
function oe() {
	let e = B(".//b[.=\"Target Invention\"]/../../following-sibling::*[1]//img");
	$(C("#pCC b"), e);
}
function se() {
	E("#pCC img[src*=\"/items/\"]").forEach(ae);
}
function ce() {
	oe(), se();
	let e = C("#pCC input[value=\"Invent\"]")?.form;
	e && R(e);
}
// src/modules/inventing/viewRecipe/viewRecipe.js
function le() {
	e() && (ce(), ne());
}
export { le as default };

//# sourceMappingURL=viewRecipe-BNaJZvwl.js.map