import { At as e, B as t, Ct as s, F, G, H, I, L, M, N, R, St as d, U, V, W, _t as h, at as g, bt as _, et as v, ft as O, it as b, j, mt as S, ot as C, q, r, rt as E, st as D, w as ee, y, yt as k } from "./disclose-version-DPjHecZT.js";
import { t as A } from "./sendEvent-BICvaXZw.js";
import { t as x } from "./alpha-BBbaDYOy.js";
import { t as c } from "./entries-CziJT7Xb.js";
import { t as l } from "./LinkBtnBracketed-DDPphSnf.js";
import { t as P } from "./confirm.svelte-CdygMCK8.js";
import { t as T } from "./ModalTitled-GKK7R9wh.js";
import { t as o } from "./addCommas-BmLUa77J.js";
import { n, r as u } from "./idb-CURuRLpJ.js";
import { t as z } from "./system-BuxcID9h.js";
// src/modules/notepad/creatureLog/CreatureLog.svelte
var B = H("<div class=\"enhancements svelte-ktle3y\"> </div>"), p = H("<div class=\"missing svelte-ktle3y\">**Missing**</div>"), te = H("<div class=\"entity svelte-ktle3y\"><div class=\"image tip-static svelte-ktle3y\"></div> <div> </div></div> <div> </div> <div> </div> <div> </div> <div> </div> <div> </div> <div> </div> <div> </div> <div><!></div>", 1), a = H("<div class=\"data grid svelte-ktle3y\"></div>"), f = H("<div class=\"no-mobs svelte-ktle3y\">No monster information! Please enable creature log and travel a bit to\n        see the world</div>"), m = H("<div class=\"title svelte-ktle3y\"><span class=\"bold svelte-ktle3y\">Entity Information</span> <svelte-css-wrapper style=\"display: contents\"><!></svelte-css-wrapper></div> <div class=\"grid headings svelte-ktle3y\"><div><button class=\"sortable svelte-ktle3y\" type=\"button\">Entity</button></div> <div><button class=\"sortable svelte-ktle3y\" type=\"button\">Class</button></div> <div><button class=\"sortable svelte-ktle3y\" type=\"button\">Lvl</button></div> <div>Attack</div> <div>Defense</div> <div>Armor</div> <div>Damage</div> <div>HP</div> <div>Enhancements</div></div> <!>", 1);
function i(H, L) {
	_(L, !0);
	let W = r(L, "visible", 15, !0), i = S(D([])), K = 1, w = "", J = ([e], [t]) => K * x(e, t), Y = ([, e], [, t]) => K * x(e, t), X = ([, , e], [, , t]) => K * (e - t);
	function Z(e, t) {
		K = w === t ? K : 1, O(i, q(i).slice().sort(e), !0), w = t, K *= -1;
	}
	function Q() {
		A("Creature Log", "sort by entity"), Z(J, "entity");
	}
	function $() {
		A("Creature Log", "sort by class"), Z(Y, "class");
	}
	function ne() {
		A("Creature Log", "sort by level"), Z(X, "level");
	}
	async function re() {
		let e = await n("fsh_monsterLog");
		e && (O(i, c(e).map(([e, t]) => [
			e,
			t.creature_class,
			t.level,
			t.attack,
			t.defense,
			t.armor,
			t.damage,
			t.hp,
			t.enhancements ? c(t.enhancements) : 0,
			t.image_id
		]), !0), Z(X, "level"));
	}
	async function ie() {
		A("Creature Log", "clear storage"), await P("Are you sure you want to clear your log?") && (O(i, [], !0), u("fsh_monsterLog", ""));
	}
	T(H, {
		close: function() {
			A("Creature Log", "close"), W(!1);
		},
		get visible() {
			return W();
		},
		title: (e) => {
			d();
			var s = U("Creature Log");
			t(e, s);
		},
		children: (H, L) => {
			var W = m(), _ = b(W), O = C(E(_), 2);
			N(O, () => ({
				"--button-color": "white",
				"--button-width": "2.8em"
			})), l(O.lastChild, {
				onclick: ie,
				children: (e, s) => {
					d();
					var F = U("Clear");
					t(e, F);
				},
				$$slots: { default: !0 }
			}), s(O), s(_);
			var S = C(_, 2), r = E(S), D = g(r), k = C(r, 2), A = g(k), x = C(k, 2), c = g(x);
			d(12), s(S);
			var P = C(S, 2);
			I(P, re, null, (G) => {
				var H = V(), I = b(H), L = (G) => {
					var H = a();
					j(H, 21, () => q(i), M, (G, H) => {
						let I = h(() => e(q(H), 10)), L = () => q(I)[3], N = () => q(I)[4], d = () => q(I)[5], U = () => q(I)[6], W = () => q(I)[7], _ = () => q(I)[8], O = () => q(I)[9];
						var S = te(), r = b(S), D = E(r);
						let k;
						var A = C(D, 2), x = g(A, !0);
						s(r);
						var c = C(r, 2), l = g(c, !0), P = C(c, 2), T = g(P, !0), n = C(P, 2), u = g(n), a = C(n, 2), f = g(a), m = C(a, 2), i = g(m), K = C(m, 2), w = g(K), J = C(K, 2), Y = g(J), X = C(J, 2), Z = E(X), Q = (s) => {
							var F = V(), G = b(F);
							j(G, 17, _, M, (s, F, G, H) => {
								let I = h(() => e(q(F), 2));
								var L = B(), M = g(L);
								v(() => R(M, `${q(I)[0] ?? ""}: ${q(I)[1].min ?? ""} - ${q(I)[1].max ?? ""}`)), t(s, L);
							}), t(s, F);
						}, $ = (e) => {
							var s = p();
							t(e, s);
						};
						F(Z, (e) => {
							_() ? e(Q) : e($, -1);
						}), s(X), v((e) => {
							y(D, "data-tipped", `<img height=200 src='${z ?? ""}creatures/${O() ?? ""}.png' width=200>`), k = ee(D, "", k, { "background-image": `url('${z ?? ""}creatures/${O() ?? ""}.png')` }), R(x, q(I)[0]), R(l, q(I)[1]), R(T, e), R(u, `${L().min ?? ""} - ${L().max ?? ""}`), R(f, `${N().min ?? ""} - ${N().max ?? ""}`), R(i, `${d().min ?? ""} - ${d().max ?? ""}`), R(w, `${U().min ?? ""} - ${U().max ?? ""}`), R(Y, `${W().min ?? ""} - ${W().max ?? ""}`);
						}, [() => o(q(I)[2])]), t(G, S);
					}), s(H), t(G, H);
				}, N = (e) => {
					var s = f();
					t(e, s);
				};
				F(I, (e) => {
					q(i).length ? e(L) : e(N, -1);
				}), t(G, H);
			}), G("click", D, Q), G("click", A, $), G("click", c, ne), t(H, W);
		},
		$$slots: {
			title: !0,
			default: !0
		}
	}), k();
}
W(["click"]);
// src/modules/notepad/creatureLog/mountCreatureLog.svelte.js
var K = D({ visible: !0 }), w = 0;
function J() {
	w ? K.visible = !0 : w = L(i, {
		props: K,
		target: document.body
	});
}
export { J as default };

//# sourceMappingURL=mountCreatureLog.svelte-BSIGFxV6.js.map