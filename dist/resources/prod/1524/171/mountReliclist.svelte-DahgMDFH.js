import { B as e, Ct as t, F as n, G as r, H as i, I, L, M, R, St as l, U, V, W, at as p, bt as m, et as h, ft as g, it as _, j, mt as T, ot as b, q, r as S, rt as C, st as w, y, yt as E } from "./disclose-version-DPjHecZT.js";
import { t as D } from "./getValue-CioxCfDY.js";
import { t as O } from "./sendEvent-BICvaXZw.js";
import { t as k } from "./reliclist-RAmZELCv.js";
import { t as A } from "./alpha-BBbaDYOy.js";
import { t as v } from "./isArray-PYVr_yCW.js";
import { t as s } from "./LinkBtn-BiGJjT3_.js";
import { t as N } from "./splitTime-B2Kbax-x.js";
import { t as P } from "./ModalTitled-GKK7R9wh.js";
import "./constants-DcTCECZz.js";
import { t as F } from "./padZ-BCXgWQDP.js";
// src/modules/notepad/reliclist/Reliclist.svelte
var ee = i("<a> </a>"), te = i("<div class=\"svelte-s68cg2\"> </div> <div class=\"svelte-s68cg2\"><a> </a></div> <div class=\"svelte-s68cg2\"><!></div> <div class=\"svelte-s68cg2\"> </div> <div class=\"svelte-s68cg2\"> </div> <div class=\"svelte-s68cg2\"> </div> <div class=\"svelte-s68cg2\"> </div> <div class=\"svelte-s68cg2\"> </div> <div class=\"svelte-s68cg2\"> </div> <div class=\"svelte-s68cg2\"><!></div>", 1), a = i("<div class=\"content grid svelte-s68cg2\"><div class=\"innerColumnHeader svelte-s68cg2\"><!></div> <div class=\"innerColumnHeader svelte-s68cg2\"><!></div> <div class=\"innerColumnHeader svelte-s68cg2\"><!></div> <div class=\"innerColumnHeader svelte-s68cg2\"><!></div> <div class=\"innerColumnHeader svelte-s68cg2\"><!></div> <div class=\"innerColumnHeader svelte-s68cg2\"><!></div> <div class=\"innerColumnHeader svelte-s68cg2\"><!></div> <div class=\"innerColumnHeader svelte-s68cg2\"><!></div> <div class=\"innerColumnHeader svelte-s68cg2\"><!></div> <div class=\"innerColumnHeader svelte-s68cg2\"><!></div> <!></div>"), o = i("<div class=\"content svelte-s68cg2\"> </div>"), c = i(" <br/>", 1), z = i("<div class=\"content svelte-s68cg2\"></div>");
function B(i, L) {
	m(L, !0);
	let W = S(L, "visible", 15, !0), D = T(w([])), B = T(w([])), d = -1, H = "";
	function u(e) {
		O("Relic List", e);
	}
	function f(e) {
		g(B, e.concat(q(B)), !0);
	}
	let G = (e, t) => e?.attributes?.find(((e) => (t) => t.id === e)(t)), K = (e, t) => G(e, t)?.value ?? "", ne = (e) => G(e, 6), re = (e, t) => d * (e.time - t.time), x = (e, t) => G(e, t)?.value ?? 0, J = (e) => (t, n) => d * (x(t, e) - x(n, e)), ie = (e, t) => d * A(e.guild?.name ?? "", t.guild?.name ?? ""), ae = (e, t) => d * A(e.name, t.name), Y = (e) => e.location.realm.min_level, X = (e, t) => d * (Y(e) - Y(t));
	function Z(e, t) {
		d = H === e ? d * -1 : 1, g(D, q(D).slice().sort(t), !0), H = e;
	}
	function Q(e, t) {
		u(e), Z(e, t);
	}
	async function $(e = 0, t = 100) {
		f([`offset ${e}`]);
		let n = await k(null, e, t);
		if (n?.s) return n.r.remaining_relics ? n.r.relics.concat(await $(e + n.r.relics.length, Math.min(100, n.r.remaining_relics))) : n.r.relics;
	}
	function oe(e) {
		let [t, n, r, i] = N(e);
		return `${t}d ${F(n)}h ${F(r)}m ${F(i)}s`;
	}
	let se = T(w(Promise.resolve()));
	g(se, async function() {
		f(["Loading..."]);
		let e = await $();
		v(e) && (g(D, e.filter(ne), !0), Z("sort by level", X));
	}(), !0), P(i, {
		close: function() {
			u("close"), W(!1);
		},
		get visible() {
			return W();
		},
		title: (t) => {
			l();
			var n = U("Relic List");
			e(t, n);
		},
		children: (i, L) => {
			var W = V(), m = _(W);
			I(m, () => q(se), (n) => {
				var r = z();
				j(r, 21, () => q(B), M, (t, n) => {
					l();
					var r = c(), i = _(r);
					l(), h(() => R(i, `${q(n) ?? ""} `)), e(t, r);
				}), t(r), e(n, r);
			}, (i) => {
				var I = a(), L = C(I), M = C(L);
				s(M, {
					onclick: () => {
						Q("sort by level", X);
					},
					children: (t, n) => {
						l();
						var r = U("Level");
						e(t, r);
					},
					$$slots: { default: !0 }
				}), t(L);
				var V = b(L, 2), W = C(V);
				s(W, {
					onclick: () => {
						Q("sort by name", ae);
					},
					children: (t, n) => {
						l();
						var r = U("Name");
						e(t, r);
					},
					$$slots: { default: !0 }
				}), t(V);
				var m = b(V, 2), g = C(m);
				s(g, {
					onclick: () => {
						Q("sort by guild", ie);
					},
					children: (t, n) => {
						l();
						var r = U("Guild");
						e(t, r);
					},
					$$slots: { default: !0 }
				}), t(m);
				var T = b(m, 2), S = C(T);
				s(S, {
					onclick: () => {
						Q("sort by stam gain", J(6));
					},
					children: (t, n) => {
						l();
						var r = U("Stam Gain");
						e(t, r);
					},
					$$slots: { default: !0 }
				}), t(T);
				var w = b(T, 2), E = C(w);
				s(E, {
					onclick: () => {
						Q("sort by attack", J(0));
					},
					children: (t, n) => {
						l();
						var r = U("Atk");
						e(t, r);
					},
					$$slots: { default: !0 }
				}), t(w);
				var O = b(w, 2), k = C(O);
				s(k, {
					onclick: () => {
						Q("sort by damage", J(4));
					},
					children: (t, n) => {
						l();
						var r = U("Dmg");
						e(t, r);
					},
					$$slots: { default: !0 }
				}), t(O);
				var A = b(O, 2), v = C(A);
				s(v, {
					onclick: () => {
						Q("sort by stamina", J(5));
					},
					children: (t, n) => {
						l();
						var r = U("Stam");
						e(t, r);
					},
					$$slots: { default: !0 }
				}), t(A);
				var N = b(A, 2), P = C(N);
				s(P, {
					onclick: () => {
						Q("sort by gold gain", J(7));
					},
					children: (t, n) => {
						l();
						var r = U("Gold Gain");
						e(t, r);
					},
					$$slots: { default: !0 }
				}), t(N);
				var F = b(N, 2), o = C(F);
				s(o, {
					onclick: () => {
						Q("sort by xp gain", J(8));
					},
					children: (t, n) => {
						l();
						var r = U("XP Gain");
						e(t, r);
					},
					$$slots: { default: !0 }
				}), t(F);
				var c = b(F, 2), z = C(c);
				s(z, {
					onclick: () => {
						Q("sort by time", re);
					},
					children: (t, n) => {
						l();
						var r = U("Time");
						e(t, r);
					},
					$$slots: { default: !0 }
				}), t(c);
				var B = b(c, 2);
				j(B, 17, () => q(D), (e) => e.id, (i, I) => {
					var L = te(), M = _(L), l = p(M, !0), V = b(M, 2), W = C(V), m = p(W, !0);
					t(V);
					var g = b(V, 2), j = C(g), T = (t) => {
						var n = ee(), i = p(n, !0);
						h(() => {
							y(n, "href", `index.php?cmd=guild&subcmd=view&guild_id=${q(I).guild.id ?? ""}`), R(i, q(I).guild.name);
						}), r("click", n, () => u("view guild")), e(t, n);
					};
					n(j, (e) => {
						q(I).guild && e(T);
					}), t(g);
					var S = b(g, 2), w = p(S, !0), E = b(S, 2), D = p(E, !0), O = b(E, 2), k = p(O, !0), A = b(O, 2), v = p(A, !0), s = b(A, 2), N = p(s, !0), P = b(s, 2), F = p(P, !0), a = b(P, 2), o = C(a), c = (t) => {
						var n = U();
						h((e) => R(n, e), [() => oe(q(I).time)]), e(t, n);
					};
					n(o, (e) => {
						q(I).time && e(c);
					}), t(a), h((e, t, n, r, i, L) => {
						R(l, q(I).location.realm.min_level), y(W, "href", `https://guide.fallensword.com/index.php?cmd=relics&subcmd=view&relic_id=${q(I).id ?? ""}`), R(m, q(I).name), R(w, e), R(D, t), R(k, n), R(v, r), R(N, i), R(F, L);
					}, [
						() => K(q(I), 6),
						() => K(q(I), 0),
						() => K(q(I), 4),
						() => K(q(I), 5),
						() => K(q(I), 7),
						() => K(q(I), 8)
					]), r("click", W, () => u("view relic on UFSG")), e(i, L);
				}), t(I), e(i, I);
			}, (t, n) => {
				var r = o(), i = p(r, !0);
				h(() => R(i, q(n).message)), e(t, r);
			}), e(i, W);
		},
		$$slots: {
			title: !0,
			default: !0
		}
	}), E();
}
W(["click"]);
// src/modules/notepad/reliclist/mountReliclist.svelte.js
var d = w({ visible: !0 }), H = 0;
function u() {
	D("betaOptIn") && (H ? d.visible = !0 : H = L(B, {
		props: d,
		target: document.body
	}));
}
export { u as default };

//# sourceMappingURL=mountReliclist.svelte-DahgMDFH.js.map