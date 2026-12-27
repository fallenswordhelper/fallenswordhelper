import { B as e, Ct as S, D, F, G as i, H as T, L, R, V as c, W as l, a, at as d, bt as f, et as p, ft as m, it as h, mt as g, o, q as v, r, rt as b, s, t, tt as C, u, w, yt as E } from "./disclose-version-DPjHecZT.js";
import "./index-client-DyszaFVG.js";
import { n } from "./transition-DedxTuME.js";
// src/modules/alert/alert.js
var O = u(""), 
// src/modules/alert/Alert.svelte
k = T("<div role=\"alert\" class=\"svelte-8uspok\"><p class=\"svelte-8uspok\"> </p></div>");
function A(T, L) {
	f(L, !0);
	let l = () => o(O, "$alert", u), [u, A] = a(), j = r(L, "ms", 3, 3e3), M = g(!1), N = 0, P = g("");
	async function y() {
		let e = window.visualViewport, S = e.offsetLeft + e.width - window.innerWidth;
		m(P, `translate(${S}px, ${e.offsetTop}px)`), m(M, !0);
	}
	let I = (e, S) => {
		clearTimeout(N), e ? (y(), S > 0 && (N = setTimeout(() => {
			m(M, !1), s(O, "");
		}, S))) : m(M, !1);
	};
	C(() => {
		I(l(), j());
	}), t(() => clearTimeout(N));
	var _ = c(), x = h(_), z = (F) => {
		var T = k();
		let L;
		var c = b(T), a = d(c, !0);
		S(T), p(() => {
			L = w(T, "", L, { transform: v(P) }), R(a, l());
		}), i("click", T, () => {
			m(M, !1);
		}), D(3, T, () => n, () => ({
			delay: 250,
			duration: 300,
			x: 0,
			y: -100,
			opacity: .5
		})), e(F, T);
	};
	F(x, (e) => {
		v(M) && e(z);
	}), e(T, _), E(), A();
}
l(["click"]);
// src/modules/alert/dynamicAlert.js
var j = !1;
function M(e) {
	e && (j || (j = !0, L(A, { target: document.body })), O.set(e));
}
export { M as t };

//# sourceMappingURL=dynamicAlert-Bv4llBvH.js.map