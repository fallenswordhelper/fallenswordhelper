import { B as e, G as t, H as n, St as r, W as i, _t as a, at as o, dt as s, f as c, k as l, n as u, nt as d, pt as f, q as p, r as m, rt as h, vt as g, wt as _ } from "./disclose-version-VpsR00ry.js";
import { t as v } from "./on-NnM1NZeI.js";
import { t as y } from "./once-oapbT-BJ.js";
import { t as b } from "./partial-Dx0l5SL8.js";
import { t as x } from "./Modal-CwuSd-5w.js";
// src/modules/common/off.js
function S(e, t, n, r) {
	e instanceof EventTarget && e.removeEventListener(t, n, r);
}
// src/modules/common/draggable.js
var C = 0, w = 0, T = 0, E = 0, D = 0, O = 0;
function k(e, t) {
	C = e || t.target;
}
function A(e) {
	w = e.clientX, T = e.clientY;
}
function j(e) {
	if (e === "none") return [0, 0];
	let t = e.split(/[()]/)[1].split(", ");
	return [Number(t[4]), Number(t[5])];
}
function M() {
	let e = j(window.getComputedStyle(C, null).transform);
	E = e[0] - w, D = e[1] - T;
}
function N(e) {
	(e.clientX !== w || e.clientY !== T) && (C.style.transform = `matrix(1, 0, 0, 1, ${(e.clientX + E).toString()}, ${(e.clientY + D).toString()})`, A(e));
}
function P(e) {
	let t = performance.now();
	t - O > 16 && (N(e), O = t);
}
function F(e) {
	return P(e), e.preventDefault(), !1;
}
function I(e) {
	return N(e), S(document.body, "dragover", F), e.preventDefault(), !1;
}
function L(e) {
	let t = new Image();
	t.src = "data:image/gif;base64,R0lGODlhAQABAIAAAAUEBAAAACwAAAAAAQABAAACAkQBADs=", e.dataTransfer.setDragImage(t, 0, 0);
}
function R(e, t) {
	k(e, t), L(t), A(t), M(), O = 0, t.dataTransfer.setData("text/plain", ""), v(document.body, "dragover", F), y(document.body, "drop", I);
}
function z(e, t) {
	e.draggable = !0, v(e, "dragstart", b(R, t));
}
// src/modules/modal/ModalCloseButton.svelte
var B = n("<button class=\"modal-close svelte-1dt59d4\" type=\"button\">×</button>");
function V(n, r) {
	var i = B();
	t("click", i, function(...e) {
		r.close?.apply(this, e);
	}), e(n, i);
}
i(["click"]);
// src/modules/modal/ModalTitled.svelte
var H = n("<div class=\"modal-title svelte-1ftnqia\"><!> <!></div> <div class=\"modal-content svelte-1ftnqia\"><!></div>", 1);
function U(t, n) {
	g(n, !0);
	let i = m(n, "visible", 3, !0), v = f(void 0), y = f(void 0);
	u(() => {
		z(p(y), p(v));
	}), x(t, {
		get close() {
			return n.close;
		},
		get visible() {
			return i();
		},
		get modal() {
			return p(v);
		},
		set modal(e) {
			s(v, e, !0);
		},
		children: (t, i) => {
			var a = H(), u = h(a), f = d(u);
			l(f, () => n.title ?? _), V(o(f, 2), { get close() {
				return n.close;
			} }), r(u), c(u, (e) => s(y, e), () => p(y));
			var m = o(u, 2), g = d(m);
			l(g, () => n.children ?? _), r(m), e(t, a);
		},
		$$slots: { default: !0 }
	}), a();
}
export { z as n, U as t };

//# sourceMappingURL=ModalTitled-Pvtx9iVz.js.map