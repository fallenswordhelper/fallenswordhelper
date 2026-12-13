import { $ as e, B as t, D as n, F as r, G as i, H as a, L as o, R as s, St as c, V as l, W as u, _t as d, a as f, dt as p, et as m, it as h, nt as g, o as _, pt as v, q as y, r as b, rt as x, s as S, t as C, u as w, vt as T, w as E } from "./disclose-version-VpsR00ry.js";
import "./index-client-BxxFrumx.js";
import { n as D } from "./transition-D3WqWMMr.js";
// src/modules/alert/alert.js
var O = w(""), k = a("<div role=\"alert\" class=\"svelte-8uspok\"><p class=\"svelte-8uspok\"> </p></div>");
function A(a, o) {
	T(o, !0);
	let u = () => _(O, "$alert", w), [w, A] = f(), j = b(o, "ms", 3, 3e3), M = v(!1), N = 0, P = v("");
	async function F() {
		let e = window.visualViewport, t = e.offsetLeft + e.width - window.innerWidth;
		p(P, `translate(${t}px, ${e.offsetTop}px)`), p(M, !0);
	}
	let I = (e, t) => {
		clearTimeout(N), e ? (F(), t > 0 && (N = setTimeout(() => {
			p(M, !1), S(O, "");
		}, t))) : p(M, !1);
	};
	m(() => {
		I(u(), j());
	}), C(() => clearTimeout(N));
	var L = l(), R = x(L), z = (r) => {
		var a = k();
		let o;
		var l = g(a), d = h(l, !0);
		c(a), e(() => {
			o = E(a, "", o, { transform: y(P) }), s(d, u());
		}), i("click", a, () => {
			p(M, !1);
		}), n(3, a, () => D, () => ({
			delay: 250,
			duration: 300,
			x: 0,
			y: -100,
			opacity: .5
		})), t(r, a);
	};
	r(R, (e) => {
		y(M) && e(z);
	}), t(a, L), d(), A();
}
u(["click"]);
// src/modules/alert/dynamicAlert.js
var j = !1;
function M() {
	j || (j = !0, o(A, { target: document.body }));
}
function N(e) {
	e && (M(), O.set(e));
}
export { N as t };

//# sourceMappingURL=dynamicAlert-g4uPDw9u.js.map