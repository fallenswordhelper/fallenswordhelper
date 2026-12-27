import { t as e } from "./jQueryPresent-DfPgNw1j.js";
import { B, Ct as n, D, F, G, H, L, R, St as l, U, W, _, at as p, bt as m, et as h, f, ft as g, mt as S, ot as y, q, rt as x, v, w, yt as C } from "./disclose-version-DPjHecZT.js";
import { t } from "./querySelector-BqTxtTyp.js";
import { t as E } from "./layout-B0yvanw7.js";
import { t as A } from "./getText-BSwwOoYz.js";
import { t as O } from "./querySelectorArray-DJXTmWUP.js";
import { t as k } from "./system-BuxcID9h.js";
import { r } from "./transition-DedxTuME.js";
import { t as j } from "./indexAjaxDoc-NX5PympK.js";
import { t as M } from "./inventing-CFILotm7.js";
import { t as N } from "./infoBox-SZwQIBLt.js";
import { t as P } from "./_dataAccess-B1JXdQ9J.js";
import { t as i } from "./sendEvent-BICvaXZw.js";
import { t as I } from "./LinkBtn-BiGJjT3_.js";
import { t as s } from "./createAnchor-A2Tml6Cp.js";
import { t as c } from "./insertElement-DgjegxFX.js";
import { t as z } from "./insertElementBefore-CZYHIBiS.js";
import { t as T } from "./interceptSubmit-D2k79xmv.js";
import { t as V } from "./itemIdFromImg-BUKftsTt.js";
import { t as o } from "./xPath-CTSbxW8P.js";
import { G as u, nt as d } from "./constants-DcTCECZz.js";
// src/modules/inventing/viewRecipe/parseRecipe.js
function a(e) {
	let [B, n] = A(t("tr:nth-child(2) td", e)).split("/").map((e) => parseInt(e, 10));
	return {
		have: B,
		need: n
	};
}
// src/modules/app/inventing/doinvent.js
function K(e) {
	return M({
		subcmd: "doinvent",
		recipe_id: e
	});
}
async function b(e) {
	let B = await j({
		cmd: "inventing",
		subcmd: "doinvent",
		recipe_id: e
	});
	return B ? (
	// src/modules/_dataAccess/daDoInvent.js
	function(e) {
		let B = N(e);
		return B.includes("successfully") ? {
			r: { item: {} },
			s: !0
		} : {
			e: { message: B },
			s: !1
		};
	})(B) : { s: !1 };
}
// src/modules/inventing/viewRecipe/QuickInvent.svelte
var J = H("<div class=\"qi-error-container svelte-dv75vr\"><div class=\"qi-error-heading svelte-dv75vr\">INFORMATION</div> <div> </div></div>"), Y = H("<div class=\"qi-container svelte-dv75vr\"><label for=\"quick-invent-amount\">Select how many to quick invent</label> <input class=\"custominput svelte-dv75vr\" min=\"1\" required=\"\" step=\"1\" type=\"number\"/> <!> <button class=\"custombutton svelte-dv75vr\" type=\"button\">Quick Invent</button> <div><!> <div class=\"composing-progress svelte-dv75vr\"><div class=\"composing-progress-bar svelte-dv75vr\"></div> <p class=\"svelte-dv75vr\"> </p></div> <div class=\"qi-results-container svelte-dv75vr\"><div class=\"qi-result qi-result-success svelte-dv75vr\"> </div> <div class=\"qi-result qi-result-failure svelte-dv75vr\"> </div></div></div></div>");
function X(e, H) {
	m(H, !0);
	let L = S(void 0), W = S(1), t = S(0), E = S(0), A = S(0), O = S("");
	async function k(e, B) {
		let n = await e;
		if (!n || n.s === !0) {
			let e = await function(e) {
				return P(K, b, e);
			}(B);
			return e?.s ? e.r.success_count > 0 ? g(t, q(t) + 1) : g(E, q(E) + 1) : g(O, e?.e?.message ?? "Server Error", !0), g(A, 100 * ((q(t) + q(E)) / q(W))), e;
		}
		return n;
	}
	var j = Y(), M = y(x(j), 2);
	v(M), f(M, (e) => g(L, e), () => q(L));
	var N = y(M, 2);
	I(N, {
		onclick: function() {
			g(W, H.max, !0), i("inventing", "maxInventButton");
		},
		children: (e, n) => {
			l();
			var D = U("(max)");
			B(e, D);
		},
		$$slots: { default: !0 }
	});
	var s = y(N, 2), c = y(s, 2), z = x(c), T = (e) => {
		var F = J(), G = y(x(F), 2), H = p(G, !0);
		n(F), h(() => R(H, q(O))), D(3, F, () => r), B(e, F);
	};
	F(z, (e) => {
		q(O) && e(T);
	});
	var V = y(z, 2), o = x(V), u = y(o, 2), d = p(u);
	n(V);
	var a = y(V, 2), X = x(a), Z = p(X), Q = y(X, 2), $ = p(Q);
	n(a), n(c), n(j), h(() => {
		w(o, `width: ${q(A) ?? ""}%;`), R(d, `${q(t) + q(E)} / ${q(W) ?? ""}`), R(Z, `Successes: ${q(t) ?? ""}`), R($, `Failures: ${q(E) ?? ""}`);
	}), _(M, () => q(W), (e) => g(W, e)), G("click", s, function() {
		q(L).checkValidity() ? (i("inventing", "quickInvent"), g(t, 0), g(E, 0), g(A, 0), g(O, ""), Array(q(W)).fill(H.recipeID).reduce(k, Promise.resolve())) : q(L).reportValidity();
	}), B(e, j), C();
}
W(["click"]);
function Z(e, B) {
	let n = V(B);
	if (!n) return;
	let D = function(e) {
		return s({
			href: (
			// src/modules/inventing/viewRecipe/injectViewRecipe.js
			function(e) {
				return `${d}items${u}view&item_id=${e}`;
			})(e),
			target: "_blank"
		});
	}(n);
	z(D, e), c(D, e);
}
function Q(e) {
	Z(e, e);
}
// src/modules/inventing/viewRecipe/viewRecipe.js
function $() {
	e() && (function() {
		(function() {
			let e = o(".//b[.=\"Target Invention\"]/../../following-sibling::*[1]//img");
			Z(t("#pCC b"), e);
		})(), O("#pCC img[src*=\"/items/\"]").forEach(Q);
		let e = t("#pCC input[value=\"Invent\"]")?.form;
		e && T(e);
	}(), (
	// src/modules/inventing/viewRecipe/injectInvent.js
	function() {
		let e = t("input[name=\"recipe_id\"]");
		if (!e) return;
		let B = O(`#pCC td[background^="${k}ui/inventory/"]`).map((e) => e.parentElement.parentElement).map(a).reduce((e, B) => Math.min(e, Math.floor(B.have / B.need)), 1e400);
		L(X, {
			props: {
				max: B,
				recipeID: e.value
			},
			target: E()
		});
	})());
}
export { $ as default };

//# sourceMappingURL=viewRecipe-CIi75hJP.js.map