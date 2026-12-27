import { B as e, Ct as x, F as h, G as v, H as i, Ot as a, T, W as s, bt as c, et as l, f, ft as d, it as u, k, mt as m, n, ot as g, q as _, r, rt as y, yt as b } from "./disclose-version-DPjHecZT.js";
import { t } from "./draggable-DhwV3Cxk.js";
import { t as S } from "./Modal-Cj2n-UKw.js";
// src/modules/modal/ModalCloseButton.svelte
var C = i("<button class=\"modal-close svelte-1dt59d4\" type=\"button\">×</button>");
s(["click"]);
// src/modules/modal/ModalTitled.svelte
var w = i("<div class=\"game-title ui-dialog-titlebar svelte-1ftnqia\"><span class=\"ui-dialog-title\"><!></span> <button class=\"ui-dialog-titlebar-close svelte-1ftnqia\" aria-label=\"Close\" type=\"button\"></button></div>"), o = i("<div class=\"modal-title svelte-1ftnqia\"><!> <!></div>"), E = i("<!> <div><!></div>", 1);
function D(i, s) {
	c(s, !0);
	let D = r(s, "gameStyle", 3, !1), O = r(s, "visible", 3, !0), p = m(void 0), A = m(void 0);
	n(() => {
		t(_(A), _(p));
	}), S(i, {
		get close() {
			return s.close;
		},
		get gameStyle() {
			return D();
		},
		get visible() {
			return O();
		},
		get modal() {
			return _(p);
		},
		set modal(e) {
			d(p, e, !0);
		},
		children: (i, c) => {
			var m = E(), n = u(m), r = (h) => {
				var i = w(), T = y(i), c = y(T);
				k(c, () => s.title ?? a), x(T);
				var l = g(T, 2);
				x(i), f(i, (e) => d(A, e), () => _(A)), v("click", l, function(...e) {
					s.close?.apply(this, e);
				}), e(h, i);
			}, b = (h) => {
				var i = o(), T = y(i);
				k(T, () => s.title ?? a), function(x, h) {
					var i = C();
					v("click", i, function(...e) {
						h.close?.apply(this, e);
					}), e(x, i);
				}(g(T, 2), { get close() {
					return s.close;
				} }), x(i), f(i, (e) => d(A, e), () => _(A)), e(h, i);
			};
			h(n, (e) => {
				D() ? e(r) : e(b, -1);
			});
			var t = g(n, 2);
			let S;
			var O = y(t);
			k(O, () => s.children ?? a), x(t), l(() => S = T(t, 1, "modal-content svelte-1ftnqia", null, S, {
				"game-content": D(),
				"ui-dialog-content": D()
			})), e(i, m);
		},
		$$slots: { default: !0 }
	}), b();
}
s(["click"]);
export { D as t };

//# sourceMappingURL=ModalTitled-GKK7R9wh.js.map