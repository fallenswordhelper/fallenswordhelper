import { $ as e, B as t, G as n, H as r, I as i, L as a, M as o, R as s, St as c, Tt as l, U as u, V as d, W as f, _t as p, at as m, dt as h, gt as g, it as _, j as v, nt as y, ot as b, pt as x, q as S, r as C, rt as w, vt as T, xt as E, y as D } from "./disclose-version-VpsR00ry.js";
import { t as O } from "./sendEvent-DH5ZvYwi.js";
import { t as k } from "./createDiv-DF8LCUw0.js";
import { t as A } from "./getText-BSwwOoYz.js";
import { t as j } from "./getTextTrim-HQSCI6A3.js";
import { t as M } from "./isString-BFbtd1lV.js";
import { t as N } from "./querySelector-BqTxtTyp.js";
import { t as P } from "./ModalTitled-Cp8iG1H6.js";
import "./constants-U9rLdBPe.js";
import { t as F } from "./getCustomUrlParameter-BIwBWCXj.js";
import { n as I, r as L } from "./idb-CP8fwoOD.js";
// src/modules/notepad/fsboxlog/FsBoxLog.svelte
var R = r("<br/> <span><a class=\"svelte-1o21bac\"> </a> says:</span> <q> </q>", 1), z = r("<div class=\"top svelte-1o21bac\"><button type=\"button\">Clear</button></div> <div class=\"textContainer svelte-1o21bac\"><!></div>", 1);
function B(r, a) {
	T(a, !0);
	let f = C(a, "visible", 15, !0), B = x(b([]));
	function V() {
		O("FS Box Log", "close"), f(!1);
	}
	function H(e) {
		let t = k({ innerHTML: e }), n = N("a", t);
		return [
			Number(F(n?.href, "player_id")),
			A(n),
			j(N("q", t))
		];
	}
	let U = ([e, t, n]) => e && M(t) && M(n);
	async function W() {
		let e = await I("fsh_fsboxcontent") ?? "";
		h(B, e.split("<br>").map(H).filter(U), !0);
	}
	function G() {
		L("fsh_fsboxcontent", ""), O("FS Box Log", "clear storage"), h(B, [], !0);
	}
	P(r, {
		close: V,
		get visible() {
			return f();
		},
		title: (e) => {
			E();
			var n = u("FS Box Log");
			t(e, n);
		},
		children: (r, a) => {
			var u = z(), f = w(u), p = _(f), h = m(f, 2), b = y(h);
			i(b, W, null, (n) => {
				var r = d(), i = w(r);
				v(i, 17, () => S(B), o, (n, r) => {
					var i = g(() => l(S(r), 3));
					let a = () => S(i)[0], o = () => S(i)[1], u = () => S(i)[2];
					var d = R(), f = m(w(d), 2), p = y(f), h = _(p, !0);
					E(), c(f);
					var v = m(f, 2), b = _(v, !0);
					e(() => {
						D(p, "href", `index.php?cmd=profile&player_id=${a() ?? ""}`), s(h, o()), s(b, u());
					}), t(n, d);
				}), t(n, r);
			}), c(h), n("click", p, G), t(r, u);
		},
		$$slots: {
			title: !0,
			default: !0
		}
	}), p();
}
f(["click"]);
// src/modules/notepad/fsboxlog/mountFsboxlog.svelte.js
var V = b({ visible: !0 }), H = 0;
function U() {
	H ? V.visible = !0 : H = a(B, {
		props: V,
		target: document.body
	});
}
export { U as default };

//# sourceMappingURL=mountFsboxlog.svelte-CCSdhPFW.js.map