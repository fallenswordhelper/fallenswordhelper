import { B as e, Ct as C, G as n, H as v, K as i, Ot as a, T, V as s, W as c, bt as l, et as u, f, ft as d, it as p, k, mt as h, nt as g, q as _, r, rt as y, tt as b, vt as x, yt as S } from "./disclose-version-DPjHecZT.js";
import { t } from "./calf-CFMXEH_H.js";
import { t as w } from "./querySelectorArray-DJXTmWUP.js";
// src/modules/modal/ModalBackground.svelte
var o = v("<div><!></div>");
c(["click"]);
// src/modules/modal/ModalDialog.svelte
var E, D = v("<div role=\"dialog\" aria-modal=\"true\"><!></div>");
// src/modules/modal/Modal.svelte
function O(v, c) {
	l(c, !0);
	let O = r(c, "gameStyle", 3, !1), m = r(c, "modal", 15), A = r(c, "visible", 3, !0), j;
	b(() => {
		A() ? (t.dialogIsClosed && (j = t.dialogIsClosed), t.dialogIsClosed = () => !A()) : j && (t.dialogIsClosed = j);
	}), function(v, i) {
		l(i, !0);
		let s = r(i, "visible", 3, !0), c = h(void 0), p, g, x;
		b(() => {
			s() ? document.body.classList.contains("noscroll") || (p = !0, g = window.scrollY, x = document.body.style.top, document.body.classList.add("noscroll"), document.body.style.top = `-${g}px`) : p && (document.body.classList.remove("noscroll"), document.body.style.top = x || "", window.scrollTo(0, g));
		});
		var t = o();
		let w;
		var E = y(t);
		k(E, () => i.children ?? a), C(t), f(t, (e) => d(c, e), () => _(c)), u(() => w = T(t, 1, "svelte-1joucfc", null, w, { visible: s() })), n("click", t, function(e) {
			e.target === _(c) && i.close();
		}), e(v, t), S();
	}(v, {
		get close() {
			return c.close;
		},
		get visible() {
			return A();
		},
		children: (n, v) => {
			(function(n, v) {
				l(v, !0);
				let s = r(v, "gameStyle", 3, !1), c = r(v, "modal", 15), p = r(v, "visible", 3, !0), t = x(() => p()), o = h(void 0), O = h(void 0), m = (e) => e.tabIndex >= 0 && e.offsetWidth > 0 && e.offsetHeight > 0 && !e.disabled;
				b(() => {
					p() ? (d(o, document?.activeElement, !0), c() && (d(O, E, !0), E = c())) : (_(o)?.focus(), c() && (E = _(O)));
				});
				var A = D();
				i("keydown", g, function(e) {
					if (p()) {
						if (e.key === "Escape" && E === c()) v.close();
						else if (e.key === "Tab") {
							let C = w("*", c()).filter(m), n = C.indexOf(document.activeElement);
							n === -1 && e.shiftKey && (n = 0), n += C.length + (e.shiftKey ? -1 : 1), n %= C.length, C[n].focus(), e.preventDefault();
						}
					}
				});
				let j;
				var M = y(A);
				k(M, () => v.children ?? a), C(A), f(A, (e) => c(e), () => c()), u(() => j = T(A, 1, "ui-dialog svelte-h5colk", null, j, {
					"fs-dialog": s(),
					modalVisible: _(t)
				})), e(n, A), S();
			})(n, {
				get close() {
					return c.close;
				},
				get gameStyle() {
					return O();
				},
				get visible() {
					return A();
				},
				get modal() {
					return m();
				},
				set modal(e) {
					m(e);
				},
				children: (C, n) => {
					var v = s(), i = p(v);
					k(i, () => c.children ?? a), e(C, v);
				},
				$$slots: { default: !0 }
			});
		},
		$$slots: { default: !0 }
	}), S();
}
export { O as t };

//# sourceMappingURL=Modal-Cj2n-UKw.js.map