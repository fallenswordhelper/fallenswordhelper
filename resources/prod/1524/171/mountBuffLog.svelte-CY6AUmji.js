import { At as e, B, Ct as c, F, G as i, H as a, I, L, M, R, St as u, U as d, V as f, W as p, _t as m, at as h, bt as g, et as _, ft as v, it as y, j, mt as x, ot as S, q as C, r, rt as T, st as E, vt as D, yt as O } from "./disclose-version-DPjHecZT.js";
import { t } from "./sendEvent-BICvaXZw.js";
import { t as A } from "./ModalTitled-GKK7R9wh.js";
import { et as b } from "./constants-DcTCECZz.js";
import { n, r as N } from "./idb-CURuRLpJ.js";
// src/modules/notepad/buffLog/BuffLog.svelte
var P = a("<span class=\"failed svelte-ebl3om\"> </span>"), w = a("<br/> <!>", 1), o = a("<div class=\"top svelte-ebl3om\"><button class=\"custombutton\" type=\"button\">Clear</button></div> <div class=\"textContainer svelte-ebl3om\"><!></div>", 1);
function s(a, L) {
	g(L, !0);
	let p = r(L, "visible", 15, !0), s = x(E([]));
	async function l() {
		let e = await n("fsh_buffLog") ?? "";
		v(s, e.split("<br>").map((e) => [e.slice(0, 19), e.slice(20)]), !0);
	}
	function z() {
		N(b, ""), t("Buff Log", "clear storage"), v(s, [], !0);
	}
	A(a, {
		close: function() {
			t("Buff Log", "close"), p(!1);
		},
		gameStyle: !0,
		get visible() {
			return p();
		},
		title: (e) => {
			u();
			var c = d("Buff Log");
			B(e, c);
		},
		children: (a, L) => {
			var u = o(), p = y(u), g = h(p), v = S(p, 2), x = T(v);
			I(x, l, null, (c) => {
				var i = f(), a = y(i);
				j(a, 17, () => C(s), M, (c, i) => {
					let a = m(() => e(C(i), 2)), I = () => C(a)[1];
					var L = w(), M = S(y(L)), u = S(M), f = (e) => {
						var c = P(), F = h(c, !0);
						_((e) => R(F, e), [() => I().slice(21, -7)]), B(e, c);
					}, p = D(() => I().startsWith("<")), g = (e) => {
						var c = d();
						_(() => R(c, I())), B(e, c);
					};
					F(u, (e) => {
						C(p) ? e(f) : e(g, -1);
					}), _(() => R(M, ` ${C(a)[0] ?? ""} `)), B(c, L);
				}), B(c, i);
			}), c(v), i("click", g, z), B(a, u);
		},
		$$slots: {
			title: !0,
			default: !0
		}
	}), O();
}
p(["click"]);
// src/modules/notepad/buffLog/mountBuffLog.svelte.js
var l = E({ visible: !0 }), z = 0;
function k() {
	z ? l.visible = !0 : z = L(s, {
		props: l,
		target: document.body
	});
}
export { k as default };

//# sourceMappingURL=mountBuffLog.svelte-CY6AUmji.js.map