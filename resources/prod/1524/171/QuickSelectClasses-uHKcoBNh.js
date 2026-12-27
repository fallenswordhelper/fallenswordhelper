import { At as e, B as t, Ct as n, E as r, F, H, I, M as ee, N, R, St as l, U, V, _, _t as p, at as m, bt as h, et as g, ft as f, it as v, j, mt as b, ot as x, q, r as C, rt as w, v as te, yt as T } from "./disclose-version-DPjHecZT.js";
import { t as E } from "./inventory-CaPIQoA5.js";
import { t as D } from "./calf-CFMXEH_H.js";
import { t as O } from "./dataObj-DSim5D6J.js";
import { t as k } from "./getValue-CioxCfDY.js";
import { t as A } from "./jsonParse-Djva63En.js";
import { t as y } from "./createStyle-hBkU64X_.js";
import { t as M } from "./clickThis-RF-LbiGh.js";
import { t as s } from "./entries-CziJT7Xb.js";
import { t as P } from "./fromEntries-PBgnAI6i.js";
import { t as i } from "./insertElement-DgjegxFX.js";
import { t as o } from "./LinkBtn-BiGJjT3_.js";
import { t as ne } from "./numberIsNaN-CUzBEpyj.js";
import { t as re } from "./partial-Dx0l5SL8.js";
import { t as L } from "./querySelectorArray-DJXTmWUP.js";
import { t as c } from "./SelectInST-IMlq5NGW.js";
// src/modules/common/arrayfromList.js
function z(e) {
	return A(`[${e}]`);
}
// src/modules/common/QuickSelectClasses.svelte
var B = H("<svelte-css-wrapper style=\"display: contents\"><!></svelte-css-wrapper>", 1), d = H("<div class=\"svelte-177lc40\">Select: <!> <!> <!> <!> How many:<input class=\"custominput svelte-177lc40\" type=\"text\"/></div> <div class=\"svelte-177lc40\"><!></div> <div class=\"svelte-177lc40\"><svelte-css-wrapper style=\"display: contents\"><!></svelte-css-wrapper> <!></div>", 1), a = H("<p style=\"color: red\">Server Error</p>"), u = H("<p style=\"color: red\"> </p>");
function W(H, A) {
	h(A, !0);
	let W = C(A, "wantsEpic", 3, !1), G = C(A, "wantsTagged", 3, 0), K = b(null), S = b(null), J = b(null);
	f(K, "all");
	function Y() {
		return z(k("sendClasses")) ?? z(O.sendClasses);
	}
	let ie = [
		[(e) => e === -1, () => !0],
		[(e) => e === -2, (e, [, t]) => t.type === 12],
		[(e) => e === -3, (e, [, t]) => t.guild_tag >= 0],
		[(e) => e === -4, (e, [, t]) => t?.rarity === 6],
		[(e) => e === -99, (e, [, t]) => t?.craft === "Perfect"],
		[() => !0, (e, [, t]) => e === t?.item_id]
	], ae = (e) => [e, q(J).items[e.id.split("-").at(-1)]], oe = ([, e]) => q(S) || !e.is_in_st, se = ([e]) => e;
	function X(e) {
		let t = L(".selectable-item");
		t.length && (L("[class$=\"-create-selected\"] div, .backpack-manage-selected .selectable-item").forEach(M), function(e, t) {
			let n = Number(e), [, r] = ie.find(([e]) => e(n));
			t.map(ae).filter(re(r, n)).filter(oe).slice(0, function() {
				let e = parseInt(q(K), 10);
				return ne(e) && (e = s(q(J).items).length), D.subcmd === "createsecure" ? Math.min(100, e) : e;
			}()).map(se).forEach(M);
		}(e, t));
	}
	function Z(e) {
		A.dispatchSelect(e), X(e);
	}
	function Q() {
		A.dispatchPerf(), X("-99");
	}
	let ce = ([, e]) => e.is_in_st, le = ([, e]) => `div[id$="-highlight-${e.inv_id}"]:not([class$="-create-selected"], .backpack-manage-selected) {
    background-color: rgba(255, 0, 0, 0.3);
  }`;
	function ue(e) {
		q(J).items.fshHasST && i(e, y(s(q(J).items).filter(ce).map(le).join("\n")));
	}
	var $ = V(), de = v($);
	I(de, async function() {
		let e = await E();
		e?.items && f(J, { items: P(e?.items.map((e) => [e.inv_id, e])) }, !0);
	}, null, (H) => {
		var I = V(), m = v(I), h = (H) => {
			var I = d(), V = v(I), m = x(w(V));
			o(m, {
				onclick: () => Z("-1"),
				children: (e, n) => {
					l();
					var r = U("All Items");
					t(e, r);
				},
				$$slots: { default: !0 }
			});
			var h = x(m, 2);
			o(h, {
				onclick: () => Z("-2"),
				children: (e, n) => {
					l();
					var r = U("All Resources");
					t(e, r);
				},
				$$slots: { default: !0 }
			});
			var b = x(h, 2), C = (e) => {
				o(e, {
					onclick: () => Z("-3"),
					children: (e, n) => {
						l();
						var r = U("Guild Tagged");
						t(e, r);
					},
					$$slots: { default: !0 }
				});
			};
			F(b, (e) => {
				G() && e(C);
			});
			var T = x(b, 2);
			j(T, 17, Y, ee, (n, r) => {
				let F = p(() => e(q(r), 2));
				o(n, {
					onclick: () => Z(q(F)[1]),
					children: (e, n) => {
						l();
						var r = U();
						g(() => R(r, q(F)[0])), t(e, r);
					},
					$$slots: { default: !0 }
				});
			});
			var E = x(T, 2);
			te(E), n(V);
			var D = x(V, 2), O = w(D);
			c(O, {
				get dispatchToggle() {
					return A.dispatchToggle;
				},
				get inSt() {
					return q(S);
				},
				set inSt(e) {
					f(S, e, !0);
				}
			}), n(D), r(D, (e) => ue?.(e));
			var k = x(D, 2), y = w(k);
			N(y, () => ({ "--button-color": "blue" })), o(y.lastChild, {
				onclick: Q,
				children: (e, n) => {
					l();
					var r = U("Perfect");
					t(e, r);
				},
				$$slots: { default: !0 }
			}), n(y);
			var M = x(y, 2), s = (e) => {
				var r = B(), F = v(r);
				N(F, () => ({ "--button-color": "blue" })), o(F.lastChild, {
					onclick: () => Z("-4"),
					children: (e, n) => {
						l();
						var r = U("Epic");
						t(e, r);
					},
					$$slots: { default: !0 }
				}), n(F), t(e, r);
			};
			F(M, (e) => {
				W() && e(s);
			}), n(k), _(E, () => q(K), (e) => f(K, e)), t(H, I);
		}, b = (e) => {
			var n = a();
			t(e, n);
		};
		F(m, (e) => {
			q(J)?.items ? e(h) : e(b, -1);
		}), t(H, I);
	}, (e, n) => {
		var r = u(), F = m(r, !0);
		g(() => R(F, q(n).message)), t(e, r);
	}), t(H, $), T();
}
export { W as t };

//# sourceMappingURL=QuickSelectClasses-uHKcoBNh.js.map