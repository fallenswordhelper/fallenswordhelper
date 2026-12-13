import { $ as e, B as t, E as n, F as r, H as i, I as a, M as o, N as s, R as c, St as l, Tt as u, U as d, V as f, _ as p, _t as m, at as h, dt as g, gt as _, it as v, j as ee, nt as y, pt as b, q as x, r as S, rt as C, v as w, vt as T, xt as E } from "./disclose-version-VpsR00ry.js";
import { t as D } from "./inventory-C3dTNSdC.js";
import { t as O } from "./calf-CFMXEH_H.js";
import { t as k } from "./dataObj-DS1S2KPC.js";
import { t as A } from "./getValue-BptaB3YA.js";
import { t as j } from "./jsonParse-Djva63En.js";
import { t as M } from "./createStyle-F58PAJ0O.js";
import { t as N } from "./clickThis-RF-LbiGh.js";
import { t as P } from "./entries-CziJT7Xb.js";
import { t as F } from "./fromEntries-COvL1suy.js";
import { t as te } from "./insertElement-DgjegxFX.js";
import { t as I } from "./LinkBtn-D6jijlSz.js";
import { t as ne } from "./numberIsNaN-CUzBEpyj.js";
import { t as re } from "./partial-Dx0l5SL8.js";
import { t as L } from "./querySelectorArray-DpCExRwK.js";
import { t as R } from "./SelectInST-Cub8BYwj.js";
// src/modules/common/arrayfromList.js
function z(e) {
	return j(`[${e}]`);
}
// src/modules/common/QuickSelectClasses.svelte
var B = i("<div class=\"svelte-177lc40\">Select: <!> <!> <!> <!> How many:<input class=\"custominput svelte-177lc40\" type=\"text\"/></div> <div class=\"svelte-177lc40\"><!></div> <div class=\"svelte-177lc40\"><svelte-css-wrapper style=\"display: contents\"><!></svelte-css-wrapper></div>", 1), V = i("<p style=\"color: red\">Server Error</p>"), H = i("<p style=\"color: red\"> </p>");
function U(i, j) {
	T(j, !0);
	let U = S(j, "wantsTagged", 3, 0), W = b(null), G = b(null), K = b(null);
	g(W, "all");
	async function q() {
		let e = await D();
		e?.items && g(K, { items: F(e?.items.map((e) => [e.inv_id, e])) }, !0);
	}
	function J() {
		return z(A("sendClasses")) ?? z(k.sendClasses);
	}
	let Y = [
		[(e) => e === -1, () => !0],
		[(e) => e === -2, (e, [, t]) => t.type === 12],
		[(e) => e === -3, (e, [, t]) => t.guild_tag >= 0],
		[(e) => e === -99, (e, [, t]) => t?.craft === "Perfect"],
		[() => !0, (e, [, t]) => e === t?.item_id]
	];
	function ie() {
		L("[class$=\"-create-selected\"] div, .backpack-manage-selected .selectable-item").forEach(N);
	}
	function ae() {
		let e = parseInt(x(W), 10);
		return ne(e) && (e = P(x(K).items).length), O.subcmd === "createsecure" ? Math.min(100, e) : e;
	}
	let oe = (e) => [e, x(K).items[e.id.split("-").at(-1)]], se = ([, e]) => x(G) || !e.is_in_st, ce = ([e]) => e;
	function le(e, t) {
		let n = Number(e), [, r] = Y.find(([e]) => e(n));
		t.map(oe).filter(re(r, n)).filter(se).slice(0, ae()).map(ce).forEach(N);
	}
	function X(e) {
		let t = L(".selectable-item");
		t.length && (ie(), le(e, t));
	}
	function Z(e) {
		j.dispatchSelect(e), X(e);
	}
	function ue() {
		j.dispatchPerf(), X("-99");
	}
	let Q = ([, e]) => e.is_in_st, de = ([, e]) => `div[id$="-highlight-${e.inv_id}"]:not([class$="-create-selected"], .backpack-manage-selected) {
    background-color: rgba(255, 0, 0, 0.3);
  }`, fe = () => M(P(x(K).items).filter(Q).map(de).join("\n"));
	function pe(e) {
		x(K).items.fshHasST && te(e, fe());
	}
	var $ = f(), me = C($);
	a(me, q, null, (i) => {
		var a = f(), m = C(a), v = (i) => {
			var a = B(), f = C(a), m = h(y(f));
			I(m, {
				onclick: () => Z("-1"),
				children: (e, n) => {
					E();
					var r = d("All Items");
					t(e, r);
				},
				$$slots: { default: !0 }
			});
			var v = h(m, 2);
			I(v, {
				onclick: () => Z("-2"),
				children: (e, n) => {
					E();
					var r = d("All Resources");
					t(e, r);
				},
				$$slots: { default: !0 }
			});
			var b = h(v, 2), S = (e) => {
				I(e, {
					onclick: () => Z("-3"),
					children: (e, n) => {
						E();
						var r = d("Guild Tagged");
						t(e, r);
					},
					$$slots: { default: !0 }
				});
			};
			r(b, (e) => {
				U() && e(S);
			});
			var T = h(b, 2);
			ee(T, 17, J, o, (n, r) => {
				var i = _(() => u(x(r), 2));
				let a = () => x(i)[0], o = () => x(i)[1];
				I(n, {
					onclick: () => Z(o()),
					children: (n, r) => {
						E();
						var i = d();
						e(() => c(i, a())), t(n, i);
					},
					$$slots: { default: !0 }
				});
			});
			var D = h(T, 2);
			w(D), l(f);
			var O = h(f, 2), k = y(O);
			R(k, {
				get dispatchToggle() {
					return j.dispatchToggle;
				},
				get inSt() {
					return x(G);
				},
				set inSt(e) {
					g(G, e, !0);
				}
			}), l(O), n(O, (e) => pe?.(e));
			var A = h(O, 2), M = y(A);
			s(M, () => ({ "--button-color": "blue" })), I(M.lastChild, {
				onclick: ue,
				children: (e, n) => {
					E();
					var r = d("Perfect");
					t(e, r);
				},
				$$slots: { default: !0 }
			}), l(M), l(A), p(D, () => x(W), (e) => g(W, e)), t(i, a);
		}, b = (e) => {
			var n = V();
			t(e, n);
		};
		r(m, (e) => {
			x(K)?.items ? e(v) : e(b, -1);
		}), t(i, a);
	}, (n, r) => {
		var i = H(), a = v(i, !0);
		e(() => c(a, x(r).message)), t(n, i);
	}), t(i, $), m();
}
export { U as t };

//# sourceMappingURL=QuickSelectClasses-BkpEkdQH.js.map