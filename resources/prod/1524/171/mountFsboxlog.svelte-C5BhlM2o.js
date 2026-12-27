import { At as e, B, Ct as a, G as C, H, I, L, M, R, St as l, U, V, W, _t as p, at as m, bt as h, et as g, ft as _, it as v, j, mt as b, ot as x, q as S, r, rt as w, st as T, y, yt as D } from "./disclose-version-DPjHecZT.js";
import { t } from "./sendEvent-BICvaXZw.js";
import { t as k } from "./createDiv-BVWB432F.js";
import { t as A } from "./getText-BSwwOoYz.js";
import { t as E } from "./getTextTrim-CdcfNgkx.js";
import { t as s } from "./isString-BFbtd1lV.js";
import { t as N } from "./querySelector-BqTxtTyp.js";
import { t as P } from "./ModalTitled-GKK7R9wh.js";
import "./constants-DcTCECZz.js";
import { t as F } from "./getCustomUrlParameter-BIwBWCXj.js";
import { n, r as o } from "./idb-CURuRLpJ.js";
// src/modules/notepad/fsboxlog/FsBoxLog.svelte
var c = H("<br/> <span><a class=\"svelte-1o21bac\"> </a> says:</span> <q> </q>", 1), z = H("<div class=\"top svelte-1o21bac\"><button class=\"custombutton\" type=\"button\">Clear</button></div> <div class=\"textContainer svelte-1o21bac\"><!></div>", 1);
function O(H, L) {
	h(L, !0);
	let W = r(L, "visible", 15, !0), O = b(T([]));
	function d(e) {
		let B = k({ innerHTML: e }), a = N("a", B);
		return [
			Number(F(a?.href, "player_id")),
			A(a),
			E(N("q", B))
		];
	}
	let i = ([e, B, a]) => e && s(B) && s(a);
	async function u() {
		let e = await n("fsh_fsboxcontent") ?? "";
		_(O, e.split("<br>").map(d).filter(i), !0);
	}
	function f() {
		o("fsh_fsboxcontent", ""), t("FS Box Log", "clear storage"), _(O, [], !0);
	}
	P(H, {
		close: function() {
			t("FS Box Log", "close"), W(!1);
		},
		gameStyle: !0,
		get visible() {
			return W();
		},
		title: (e) => {
			l();
			var a = U("FS Box Log");
			B(e, a);
		},
		children: (H, L) => {
			var U = z(), W = v(U), h = m(W), _ = x(W, 2), b = w(_);
			I(b, u, null, (C) => {
				var H = V(), I = v(H);
				j(I, 17, () => S(O), M, (C, H) => {
					let I = p(() => e(S(H), 3));
					var L = c(), M = x(v(L), 2), U = w(M), V = m(U, !0);
					l(), a(M);
					var W = x(M, 2), h = m(W, !0);
					g(() => {
						y(U, "href", `index.php?cmd=profile&player_id=${S(I)[0] ?? ""}`), R(V, S(I)[1]), R(h, S(I)[2]);
					}), B(C, L);
				}), B(C, H);
			}), a(_), C("click", h, f), B(H, U);
		},
		$$slots: {
			title: !0,
			default: !0
		}
	}), D();
}
W(["click"]);
// src/modules/notepad/fsboxlog/mountFsboxlog.svelte.js
var d = T({ visible: !0 }), i = 0;
function u() {
	i ? d.visible = !0 : i = L(O, {
		props: d,
		target: document.body
	});
}
export { u as default };

//# sourceMappingURL=mountFsboxlog.svelte-C5BhlM2o.js.map