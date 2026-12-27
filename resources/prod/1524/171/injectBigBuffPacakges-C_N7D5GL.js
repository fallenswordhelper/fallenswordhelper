import { t as e } from "./createInput-jIufy6rq.js";
import { t } from "./createDiv-BVWB432F.js";
import { t as n } from "./querySelector-BqTxtTyp.js";
import { t as O } from "./querySelectorArray-DJXTmWUP.js";
import { t as i } from "./onclick-CPLOaS-S.js";
import { t as a } from "./getText-BSwwOoYz.js";
import { t as o } from "./insertElement-DgjegxFX.js";
import { B, Ct as c, F, H, K, L, R, Y, _, at as S, bt as h, d, dt as w, et as b, ft as x, g, it as C, j, m, ot as E, q, r, rt as k, v, y, yt as M } from "./disclose-version-DPjHecZT.js";
import "./legacy-BdRjAOoW.js";
import { t as N } from "./sendEvent-BICvaXZw.js";
import { t as P } from "./Modal-Cj2n-UKw.js";
import { t as l } from "./buffmarket-DQYbcV1X.js";
import { t as I } from "./_dataAccess-B1JXdQ9J.js";
import { t as f } from "./aGenericFallback-EmbOxh8K.js";
import { t as p } from "./navigateTo-CqfAPPm8.js";
// src/modules/app/buffmarket/doAdd.js
function z(e) {
	return l({
		subcmd: "doadd",
		...e
	});
}
// src/modules/_dataAccess/daBuffMarketDoAdd.js
function s(e) {
	return f({
		cmd: "buffmarket",
		subcmd: "doadd",
		...e
	}, "Buff Package added!");
}
// src/modules/buffmarket/add/BigBuffPackages.svelte
var V = H("<div class=\"buff svelte-17vzwqd\"><label class=\"svelte-17vzwqd\"><input type=\"checkbox\" class=\"svelte-17vzwqd\"/> <img width=\"25\" height=\"25\" class=\"svelte-17vzwqd\"/> <span class=\"svelte-17vzwqd\"> </span></label></div>"), u = H("<div id=\"spinner\" class=\"svelte-17vzwqd\"></div>"), U = H("<div id=\"button-div\" class=\"svelte-17vzwqd\"><input type=\"button\" class=\"awesome green\" value=\"Create Buff Packages\" style=\"color: black;\"/> <input type=\"button\" value=\"Cancel\"/></div>"), W = H("<div id=\"error-message\" class=\"svelte-17vzwqd\"> </div>"), G = H("<p class=\"fshBold svelte-17vzwqd\">Create Bulk Buff Pacakges</p> <p class=\"svelte-17vzwqd\">Individual buff packages will be made for each selected skill using the same\n    cost and number of casts.</p> <div id=\"input-table\" class=\"svelte-17vzwqd\"><label for=\"gold-cost\" class=\"svelte-17vzwqd\">Gold Cost</label> <input type=\"text\" name=\"gold-cost\" id=\"gold-cost\" class=\"svelte-17vzwqd\"/> <label for=\"point-cost\" class=\"svelte-17vzwqd\">Fallen Sword Point Cost</label> <input type=\"text\" name=\"point-cost\" id=\"point-cost\" class=\"svelte-17vzwqd\"/> <label for=\"casts\" class=\"svelte-17vzwqd\">Casts</label> <input type=\"text\" name=\"casts\" id=\"casts\" class=\"svelte-17vzwqd\"/></div> <p class=\"svelte-17vzwqd\">Selected buffs will be cast at their respective max levels.</p> <div style=\"columns: 4\"></div> <!> <!>", 1);
function A(e, t) {
	h(t, !1);
	let n = [], O = r(t, "buffList", 8), i = w(!0);
	function a() {
		x(i, !0);
	}
	let o = () => {
		x(D, ""), x(i, !1);
	}, H = w(), L = w(), l = w(), f = w([]), A = w(!1), D = w();
	async function J(e, t) {
		let n = await e;
		if (!n || n.s === !0) {
			let e = await function(e) {
				return function(e) {
					return I(z, s, e);
				}({
					gold_cost: q(H),
					point_cost: q(L),
					casts: q(l),
					package_name: e.name,
					buff_type_0: e.value,
					buff_level_0: e.max_level
				});
			}(t);
			return e?.s || x(D, e?.e?.message ?? "Server Error"), e;
		}
		return n;
	}
	async function T() {
		x(A, !0), x(D, ""), N("buffmarket", "bulkadd"), (await q(f).map((e) => O()[e]).reduce(J, Promise.resolve()))?.s ? p("https://www.fallensword.com/index.php?cmd=buffmarket&subcmd=manage&m=1") : x(A, !1);
	}
	var X = { show: a };
	return d(), P(e, {
		close: o,
		get visible() {
			return q(i);
		},
		children: (e, t) => {
			var i = G(), a = E(C(i), 4), h = E(k(a), 2);
			v(h);
			var d = E(h, 4);
			v(d);
			var w = E(d, 4);
			v(w), c(a);
			var m = E(a, 4);
			j(m, 7, O, (e) => e.value, (e, t, O) => {
				var i = V(), a = k(i), o = k(a);
				v(o);
				var F, H = E(o, 2), K = E(H, 2), L = S(K, !0);
				c(a), c(i), b(() => {
					F !== (F = q(O)) && (o.value = (o.__value = F) ?? ""), y(H, "src", `https://cdn2.fallensword.com/skills/${q(t), Y(() => q(t).value) ?? ""}.png`), y(H, "alt", (q(t), Y(() => q(t).name))), R(L, (q(t), Y(() => q(t).name)));
				}), g(n, [], o, () => (q(O), q(f)), (e) => x(f, e)), B(e, i);
			}), c(m);
			var r = E(m, 2), M = (e) => {
				var t = u();
				B(e, t);
			}, N = (e) => {
				var t = U(), n = k(t), O = E(n, 2);
				c(t), K("click", n, T), K("click", O, o), B(e, t);
			};
			F(r, (e) => {
				q(A) ? e(M) : e(N, -1);
			});
			var P = E(r, 2), I = (e) => {
				var t = W(), n = S(t, !0);
				b(() => R(n, q(D))), B(e, t);
			};
			F(P, (e) => {
				q(D) && e(I);
			}), _(h, () => q(H), (e) => x(H, e)), _(d, () => q(L), (e) => x(L, e)), _(w, () => q(l), (e) => x(l, e)), B(e, i);
		},
		$$slots: { default: !0 }
	}), m(t, "show", a), M(X);
}
// src/modules/buffmarket/add/injectBigBuffPacakges.js
var D = 0;
function J() {
	return D ? D.show() : D = L(A, {
		target: n("body"),
		props: { buffList: O("select[name=buff_type_0] option").map((e) => {
			let t = a(e).match(/^(.+) \[Max (\d+)\]/);
			return {
				value: e.value,
				name: t[1],
				max_level: t[2]
			};
		}) }
	}), D;
}
function T() {
	{
		let O = n("#pCC form"), a = t({ className: "fshCenter" }), B = e({
			value: "Create Bulk Package",
			type: "button",
			className: "awesome large"
		});
		B.style.margin = "12px", i(B, J), o(a, B), O.after(" ", a);
	}
}
export { T as default };

//# sourceMappingURL=injectBigBuffPacakges-C_N7D5GL.js.map