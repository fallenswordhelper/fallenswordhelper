import { $ as e, B as t, G as n, H as r, K as i, St as a, T as o, V as s, W as c, _t as l, dt as u, et as d, f, gt as p, k as m, nt as h, pt as g, q as _, r as v, rt as y, tt as b, vt as x, wt as S } from "./disclose-version-VpsR00ry.js";
import { t as C } from "./calf-CFMXEH_H.js";
import { t as w } from "./querySelectorArray-DpCExRwK.js";
// src/modules/modal/ModalBackground.svelte
var T = r("<div><!></div>");
function E(r, i) {
	x(i, !0);
	let s = v(i, "visible", 3, !0), c = g(void 0), p, y, b;
	function C() {
		document.body.classList.contains("noscroll") || (p = !0, y = window.scrollY, b = document.body.style.top, document.body.classList.add("noscroll"), document.body.style.top = `-${y}px`);
	}
	function w() {
		p && (document.body.classList.remove("noscroll"), document.body.style.top = b || "", window.scrollTo(0, y));
	}
	function E(e) {
		e.target === _(c) && i.close();
	}
	d(() => {
		s() ? C() : w();
	});
	var D = T();
	let O;
	var k = h(D);
	m(k, () => i.children ?? S), a(D), f(D, (e) => u(c, e), () => _(c)), e(() => O = o(D, 1, "svelte-1joucfc", null, O, { visible: s() })), n("click", D, E), t(r, D), l();
}
c(["click"]);
// src/modules/modal/ModalDialog.svelte
var D, O = r("<div role=\"dialog\" aria-modal=\"true\"><!></div>");
function k(n, r) {
	x(r, !0);
	let s = v(r, "modal", 15), c = v(r, "visible", 3, !0), y = p(c), C = g(void 0), T = g(void 0), E = (e) => e.tabIndex >= 0 && e.offsetWidth > 0 && e.offsetHeight > 0 && !e.disabled;
	function k(e) {
		if (c()) {
			if (e.key === "Escape" && D === s()) r.close();
			else if (e.key === "Tab") {
				let t = w("*", s()).filter(E), n = t.indexOf(document.activeElement);
				n === -1 && e.shiftKey && (n = 0), n += t.length + (e.shiftKey ? -1 : 1), n %= t.length, t[n].focus(), e.preventDefault();
			}
		}
	}
	d(() => {
		c() ? (u(C, document?.activeElement, !0), s() && (u(T, D, !0), D = s())) : (_(C)?.focus(), s() && (D = _(T)));
	});
	var A = O();
	i("keydown", b, k);
	let j;
	var M = h(A);
	m(M, () => r.children ?? S), a(A), f(A, (e) => s(e), () => s()), e(() => j = o(A, 1, "ui-dialog svelte-h5colk", null, j, { modalVisible: _(y) })), t(n, A), l();
}
// src/modules/modal/Modal.svelte
function A(e, n) {
	x(n, !0);
	let r = v(n, "modal", 15), i = v(n, "visible", 3, !0), a;
	d(() => {
		i() ? (C.dialogIsClosed && (a = C.dialogIsClosed), C.dialogIsClosed = () => !i()) : a && (C.dialogIsClosed = a);
	}), E(e, {
		get close() {
			return n.close;
		},
		get visible() {
			return i();
		},
		children: (e, a) => {
			k(e, {
				get close() {
					return n.close;
				},
				get visible() {
					return i();
				},
				get modal() {
					return r();
				},
				set modal(e) {
					r(e);
				},
				children: (e, r) => {
					var i = s(), a = y(i);
					m(a, () => n.children ?? S), t(e, i);
				},
				$$slots: { default: !0 }
			});
		},
		$$slots: { default: !0 }
	}), l();
}
export { A as t };

//# sourceMappingURL=Modal-CwuSd-5w.js.map