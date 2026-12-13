import { t as e } from "./createInput-Bkake827.js";
import { t } from "./createDiv-DF8LCUw0.js";
import { t as n } from "./querySelector-BqTxtTyp.js";
import { t as r } from "./querySelectorArray-DpCExRwK.js";
import { t as i } from "./onclick-DS2SxB93.js";
import { t as a } from "./getText-BSwwOoYz.js";
import { t as o } from "./insertElement-DgjegxFX.js";
import { $ as s, B as c, F as l, H as u, K as d, L as f, R as p, St as m, Y as h, _ as g, _t as _, at as v, d as y, dt as b, g as x, it as S, j as C, m as w, nt as T, q as E, r as D, rt as O, ut as k, v as A, vt as j, y as M } from "./disclose-version-VpsR00ry.js";
import "./calfSystem-D7CokTde.js";
import { t as N } from "./sendEvent-PavwS0SR.js";
import { t as P } from "./Modal-CwuSd-5w.js";
import { t as F } from "./buffmarket-CQrZzqeK.js";
import { t as I } from "./_dataAccess-B1JXdQ9J.js";
import { t as L } from "./aGenericFallback-vDVYP0TB.js";
import { t as R } from "./navigateTo-CqfAPPm8.js";
// src/modules/app/buffmarket/doAdd.js
function z(e) {
	return F({
		subcmd: "doadd",
		...e
	});
}
// src/modules/_dataAccess/daBuffMarketDoAdd.js
function B(e) {
	return L({
		cmd: "buffmarket",
		subcmd: "doadd",
		...e
	}, "Buff Package added!");
}
function V(e) {
	return I(z, B, e);
}
// src/modules/buffmarket/add/BigBuffPackages.svelte
var H = u("<div class=\"buff svelte-17vzwqd\"><label class=\"svelte-17vzwqd\"><input type=\"checkbox\" class=\"svelte-17vzwqd\"/> <img width=\"25\" height=\"25\" class=\"svelte-17vzwqd\"/> <span class=\"svelte-17vzwqd\"> </span></label></div>"), U = u("<div id=\"spinner\" class=\"svelte-17vzwqd\"></div>"), W = u("<div id=\"button-div\" class=\"svelte-17vzwqd\"><input type=\"button\" class=\"awesome green\" value=\"Create Buff Packages\" style=\"color: black;\"/> <input type=\"button\" value=\"Cancel\"/></div>"), G = u("<div id=\"error-message\" class=\"svelte-17vzwqd\"> </div>"), K = u("<p class=\"fshBold svelte-17vzwqd\">Create Bulk Buff Pacakges</p> <p class=\"svelte-17vzwqd\">Individual buff packages will be made for each selected skill using the same\n    cost and number of casts.</p> <div id=\"input-table\" class=\"svelte-17vzwqd\"><label for=\"gold-cost\" class=\"svelte-17vzwqd\">Gold Cost</label> <input type=\"text\" name=\"gold-cost\" id=\"gold-cost\" class=\"svelte-17vzwqd\"/> <label for=\"point-cost\" class=\"svelte-17vzwqd\">Fallen Sword Point Cost</label> <input type=\"text\" name=\"point-cost\" id=\"point-cost\" class=\"svelte-17vzwqd\"/> <label for=\"casts\" class=\"svelte-17vzwqd\">Casts</label> <input type=\"text\" name=\"casts\" id=\"casts\" class=\"svelte-17vzwqd\"/></div> <p class=\"svelte-17vzwqd\">Selected buffs will be cast at their respective max levels.</p> <div style=\"columns: 4\"></div> <!> <!>", 1);
function q(e, t) {
	j(t, !1);
	let n = [], r = D(t, "buffList", 8), i = k(!0);
	function a() {
		b(i, !0);
	}
	let o = () => {
		b(z, ""), b(i, !1);
	}, u = k(), f = k(), F = k(), I = k([]), L = k(!1), z = k();
	function B(e) {
		return V({
			gold_cost: E(u),
			point_cost: E(f),
			casts: E(F),
			package_name: e.name,
			buff_type_0: e.value,
			buff_level_0: e.max_level
		});
	}
	async function q(e, t) {
		let n = await e;
		if (!n || n.s === !0) {
			let e = await B(t);
			return e?.s || b(z, e?.e?.message ?? "Server Error"), e;
		}
		return n;
	}
	async function J() {
		b(L, !0), b(z, ""), N("buffmarket", "bulkadd"), (await E(I).map((e) => r()[e]).reduce(q, Promise.resolve()))?.s ? R("https://www.fallensword.com/index.php?cmd=buffmarket&subcmd=manage&m=1") : b(L, !1);
	}
	var Y = { show: a };
	return y(), P(e, {
		close: o,
		get visible() {
			return E(i);
		},
		children: (e, t) => {
			var i = K(), a = v(O(i), 4), _ = v(T(a), 2);
			A(_);
			var y = v(_, 4);
			A(y);
			var w = v(y, 4);
			A(w), m(a);
			var D = v(a, 4);
			C(D, 7, r, (e) => e.value, (e, t, r) => {
				var i = H(), a = T(i), o = T(a);
				A(o);
				var l, u = v(o, 2), d = v(u, 2), f = S(d, !0);
				m(a), m(i), s(() => {
					l !== (l = E(r)) && (o.value = (o.__value = l) ?? ""), M(u, "src", `https://cdn2.fallensword.com/skills/${E(t), h(() => E(t).value) ?? ""}.png`), M(u, "alt", (E(t), h(() => E(t).name))), p(f, (E(t), h(() => E(t).name)));
				}), x(n, [], o, () => (E(r), E(I)), (e) => b(I, e)), c(e, i);
			}), m(D);
			var k = v(D, 2), j = (e) => {
				var t = U();
				c(e, t);
			}, N = (e) => {
				var t = W(), n = T(t), r = v(n, 2);
				m(t), d("click", n, J), d("click", r, o), c(e, t);
			};
			l(k, (e) => {
				E(L) ? e(j) : e(N, -1);
			});
			var P = v(k, 2), R = (e) => {
				var t = G(), n = S(t, !0);
				s(() => p(n, E(z))), c(e, t);
			};
			l(P, (e) => {
				E(z) && e(R);
			}), g(_, () => E(u), (e) => b(u, e)), g(y, () => E(f), (e) => b(f, e)), g(w, () => E(F), (e) => b(F, e)), c(e, i);
		},
		$$slots: { default: !0 }
	}), w(t, "show", a), _(Y);
}
// src/modules/buffmarket/add/injectBigBuffPacakges.js
var J = 0;
function Y() {
	return r("select[name=buff_type_0] option").map((e) => {
		let t = a(e).match(/^(.+) \[Max (\d+)\]/);
		return {
			value: e.value,
			name: t[1],
			max_level: t[2]
		};
	});
}
function X() {
	let r = n("#pCC form"), a = t({ className: "fshCenter" }), s = e({
		value: "Create Bulk Package",
		type: "button",
		className: "awesome large"
	});
	s.style.margin = "12px", i(s, Z), o(a, s), r.after(" ", a);
}
function Z() {
	return J ? J.show() : J = f(q, {
		target: n("body"),
		props: { buffList: Y() }
	}), J;
}
function Q() {
	X();
}
export { Q as default };

//# sourceMappingURL=injectBigBuffPacakges-HzRyW6u4.js.map