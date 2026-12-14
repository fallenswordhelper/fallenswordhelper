import { B as e, G as t, H as n, St as r, W as i, _t as a, at as o, dt as s, f as c, k as l, n as u, nt as d, pt as f, q as p, r as m, rt as h, vt as g, wt as _ } from "./disclose-version-VpsR00ry.js";
import { t as v } from "./draggable-U4dr0fJU.js";
import { t as y } from "./Modal-CwuSd-5w.js";
// src/modules/modal/ModalCloseButton.svelte
var b = n("<button class=\"modal-close svelte-1dt59d4\" type=\"button\">×</button>");
function x(n, r) {
	var i = b();
	t("click", i, function(...e) {
		r.close?.apply(this, e);
	}), e(n, i);
}
i(["click"]);
// src/modules/modal/ModalTitled.svelte
var S = n("<div class=\"modal-title svelte-1ftnqia\"><!> <!></div> <div class=\"modal-content svelte-1ftnqia\"><!></div>", 1);
function C(t, n) {
	g(n, !0);
	let i = m(n, "visible", 3, !0), b = f(void 0), C = f(void 0);
	u(() => {
		v(p(C), p(b));
	}), y(t, {
		get close() {
			return n.close;
		},
		get visible() {
			return i();
		},
		get modal() {
			return p(b);
		},
		set modal(e) {
			s(b, e, !0);
		},
		children: (t, i) => {
			var a = S(), u = h(a), f = d(u);
			l(f, () => n.title ?? _), x(o(f, 2), { get close() {
				return n.close;
			} }), r(u), c(u, (e) => s(C, e), () => p(C));
			var m = o(u, 2), g = d(m);
			l(g, () => n.children ?? _), r(m), e(t, a);
		},
		$$slots: { default: !0 }
	}), a();
}
export { C as t };

//# sourceMappingURL=ModalTitled-Cp8iG1H6.js.map