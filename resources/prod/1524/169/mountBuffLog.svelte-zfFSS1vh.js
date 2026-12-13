import { $ as e, B as t, F as n, G as r, H as i, I as a, L as o, M as s, R as c, St as l, Tt as u, U as d, V as f, W as p, _t as m, at as h, dt as g, gt as _, it as v, j as y, nt as b, ot as x, pt as S, q as C, r as w, rt as T, vt as E, xt as D } from "./disclose-version-VpsR00ry.js";
import { t as O } from "./sendEvent-PavwS0SR.js";
import { t as k } from "./ModalTitled-Pvtx9iVz.js";
import { et as A } from "./constants-U9rLdBPe.js";
import { n as j, r as M } from "./idb-Ddf5VgTI.js";
// src/modules/notepad/buffLog/BuffLog.svelte
var N = i("<span class=\"fshRed\"> </span>"), P = i("<br/> <!>", 1), F = i("<div class=\"top svelte-ebl3om\"><button type=\"button\">Clear</button></div> <div class=\"textContainer svelte-ebl3om\"><!></div>", 1);
function I(i, o) {
	E(o, !0);
	let p = w(o, "visible", 15, !0), I = S(x([]));
	function L() {
		O("Buff Log", "close"), p(!1);
	}
	async function R() {
		let e = await j("fsh_buffLog") ?? "";
		g(I, e.split("<br>").map((e) => [e.slice(0, 19), e.slice(20)]), !0);
	}
	function z() {
		M(A, ""), O("Buff Log", "clear storage"), g(I, [], !0);
	}
	k(i, {
		close: L,
		get visible() {
			return p();
		},
		title: (e) => {
			D();
			var n = d("Buff Log");
			t(e, n);
		},
		children: (i, o) => {
			var p = F(), m = T(p), g = v(m), x = h(m, 2), S = b(x);
			a(S, R, null, (r) => {
				var i = f(), a = T(i);
				y(a, 17, () => C(I), s, (r, i) => {
					var a = _(() => u(C(i), 2));
					let o = () => C(a)[0], s = () => C(a)[1];
					var l = P(), f = h(T(l)), p = h(f), m = (n) => {
						var r = N(), i = v(r, !0);
						e((e) => c(i, e), [() => s().slice(21, -7)]), t(n, r);
					}, g = _(() => s().startsWith("<")), y = (n) => {
						var r = d();
						e(() => c(r, s())), t(n, r);
					};
					n(p, (e) => {
						C(g) ? e(m) : e(y, -1);
					}), e(() => c(f, ` ${o() ?? ""} `)), t(r, l);
				}), t(r, i);
			}), l(x), r("click", g, z), t(i, p);
		},
		$$slots: {
			title: !0,
			default: !0
		}
	}), m();
}
p(["click"]);
// src/modules/notepad/buffLog/mountBuffLog.svelte.js
var L = x({ visible: !0 }), R = 0;
function z() {
	R ? L.visible = !0 : R = o(I, {
		props: L,
		target: document.body
	});
}
export { z as default };

//# sourceMappingURL=mountBuffLog.svelte-zfFSS1vh.js.map