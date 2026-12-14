import { $ as e, B as t, F as n, G as r, H as i, I as a, L as o, M as s, R as c, St as l, U as u, V as d, W as f, _t as p, at as m, dt as h, it as g, j as _, nt as v, ot as y, pt as b, q as x, r as S, rt as C, vt as w, xt as T, y as E } from "./disclose-version-VpsR00ry.js";
import { t as D } from "./getValue-BptaB3YA.js";
import { t as O } from "./sendEvent-DH5ZvYwi.js";
import { t as k } from "./reliclist-DjKMbGfO.js";
import { t as A } from "./alpha-ObMb3P1S.js";
import { t as j } from "./isArray-PYVr_yCW.js";
import { t as M } from "./LinkBtn-D6jijlSz.js";
import { t as N } from "./splitTime-B2Kbax-x.js";
import { t as P } from "./ModalTitled-Cp8iG1H6.js";
import "./constants-U9rLdBPe.js";
import { t as F } from "./padZ-BCXgWQDP.js";
// src/modules/notepad/reliclist/Reliclist.svelte
var ee = i("<a> </a>"), te = i("<div class=\"svelte-s68cg2\"> </div> <div class=\"svelte-s68cg2\"><a> </a></div> <div class=\"svelte-s68cg2\"><!></div> <div class=\"svelte-s68cg2\"> </div> <div class=\"svelte-s68cg2\"> </div> <div class=\"svelte-s68cg2\"> </div> <div class=\"svelte-s68cg2\"> </div> <div class=\"svelte-s68cg2\"> </div> <div class=\"svelte-s68cg2\"> </div> <div class=\"svelte-s68cg2\"><!></div>", 1), I = i("<div class=\"content grid svelte-s68cg2\"><div class=\"innerColumnHeader svelte-s68cg2\"><!></div> <div class=\"innerColumnHeader svelte-s68cg2\"><!></div> <div class=\"innerColumnHeader svelte-s68cg2\"><!></div> <div class=\"innerColumnHeader svelte-s68cg2\"><!></div> <div class=\"innerColumnHeader svelte-s68cg2\"><!></div> <div class=\"innerColumnHeader svelte-s68cg2\"><!></div> <div class=\"innerColumnHeader svelte-s68cg2\"><!></div> <div class=\"innerColumnHeader svelte-s68cg2\"><!></div> <div class=\"innerColumnHeader svelte-s68cg2\"><!></div> <div class=\"innerColumnHeader svelte-s68cg2\"><!></div> <!></div>"), L = i("<div class=\"content svelte-s68cg2\"> </div>"), R = i(" <br/>", 1), z = i("<div class=\"content svelte-s68cg2\"></div>");
function B(i, o) {
	w(o, !0);
	let f = S(o, "visible", 15, !0), D = b(y([])), B = b(y([])), V = -1, H = "";
	function U(e) {
		O("Relic List", e);
	}
	function ne() {
		U("close"), f(!1);
	}
	function W(e) {
		h(B, e.concat(x(B)), !0);
	}
	let re = (e) => (t) => t.id === e, G = (e, t) => e?.attributes?.find(re(t)), K = (e, t) => G(e, t)?.value ?? "", ie = (e) => G(e, 6), ae = (e, t) => V * (e.time - t.time), q = (e, t) => G(e, t)?.value ?? 0, J = (e) => (t, n) => V * (q(t, e) - q(n, e)), oe = (e, t) => V * A(e.guild?.name ?? "", t.guild?.name ?? ""), se = (e, t) => V * A(e.name, t.name), Y = (e) => e.location.realm.min_level, X = (e, t) => V * (Y(e) - Y(t));
	function Z(e, t) {
		V = H === e ? V * -1 : 1, h(D, x(D).slice().sort(t), !0), H = e;
	}
	function Q(e, t) {
		U(e), Z(e, t);
	}
	async function $(e = 0, t = 100) {
		W([`offset ${e}`]);
		let n = await k(null, e, t);
		if (n?.s) return n.r.remaining_relics ? n.r.relics.concat(await $(e + n.r.relics.length, Math.min(100, n.r.remaining_relics))) : n.r.relics;
	}
	async function ce() {
		W(["Loading..."]);
		let e = await $();
		j(e) && (h(D, e.filter(ie), !0), Z("sort by level", X));
	}
	function le(e) {
		let [t, n, r, i] = N(e);
		return `${t}d ${F(n)}h ${F(r)}m ${F(i)}s`;
	}
	let ue = b(y(Promise.resolve()));
	h(ue, ce(), !0), P(i, {
		close: ne,
		get visible() {
			return f();
		},
		title: (e) => {
			T();
			var n = u("Relic List");
			t(e, n);
		},
		children: (i, o) => {
			var f = d(), p = C(f);
			a(p, () => x(ue), (n) => {
				var r = z();
				_(r, 21, () => x(B), s, (n, r) => {
					T();
					var i = R(), a = C(i);
					T(), e(() => c(a, `${x(r) ?? ""} `)), t(n, i);
				}), l(r), t(n, r);
			}, (i) => {
				var a = I(), o = v(a), s = v(o);
				M(s, {
					onclick: () => {
						Q("sort by level", X);
					},
					children: (e, n) => {
						T();
						var r = u("Level");
						t(e, r);
					},
					$$slots: { default: !0 }
				}), l(o);
				var d = m(o, 2), f = v(d);
				M(f, {
					onclick: () => {
						Q("sort by name", se);
					},
					children: (e, n) => {
						T();
						var r = u("Name");
						t(e, r);
					},
					$$slots: { default: !0 }
				}), l(d);
				var p = m(d, 2), h = v(p);
				M(h, {
					onclick: () => {
						Q("sort by guild", oe);
					},
					children: (e, n) => {
						T();
						var r = u("Guild");
						t(e, r);
					},
					$$slots: { default: !0 }
				}), l(p);
				var y = m(p, 2), b = v(y);
				M(b, {
					onclick: () => {
						Q("sort by stam gain", J(6));
					},
					children: (e, n) => {
						T();
						var r = u("Stam Gain");
						t(e, r);
					},
					$$slots: { default: !0 }
				}), l(y);
				var S = m(y, 2), w = v(S);
				M(w, {
					onclick: () => {
						Q("sort by attack", J(0));
					},
					children: (e, n) => {
						T();
						var r = u("Atk");
						t(e, r);
					},
					$$slots: { default: !0 }
				}), l(S);
				var O = m(S, 2), k = v(O);
				M(k, {
					onclick: () => {
						Q("sort by damage", J(4));
					},
					children: (e, n) => {
						T();
						var r = u("Dmg");
						t(e, r);
					},
					$$slots: { default: !0 }
				}), l(O);
				var A = m(O, 2), j = v(A);
				M(j, {
					onclick: () => {
						Q("sort by stamina", J(5));
					},
					children: (e, n) => {
						T();
						var r = u("Stam");
						t(e, r);
					},
					$$slots: { default: !0 }
				}), l(A);
				var N = m(A, 2), P = v(N);
				M(P, {
					onclick: () => {
						Q("sort by gold gain", J(7));
					},
					children: (e, n) => {
						T();
						var r = u("Gold Gain");
						t(e, r);
					},
					$$slots: { default: !0 }
				}), l(N);
				var F = m(N, 2), L = v(F);
				M(L, {
					onclick: () => {
						Q("sort by xp gain", J(8));
					},
					children: (e, n) => {
						T();
						var r = u("XP Gain");
						t(e, r);
					},
					$$slots: { default: !0 }
				}), l(F);
				var R = m(F, 2), z = v(R);
				M(z, {
					onclick: () => {
						Q("sort by time", ae);
					},
					children: (e, n) => {
						T();
						var r = u("Time");
						t(e, r);
					},
					$$slots: { default: !0 }
				}), l(R);
				var B = m(R, 2);
				_(B, 17, () => x(D), (e) => e.id, (i, a) => {
					var o = te(), s = C(o), d = g(s, !0), f = m(s, 2), p = v(f), h = g(p, !0);
					l(f);
					var _ = m(f, 2), y = v(_), b = (n) => {
						var i = ee(), o = g(i, !0);
						e(() => {
							E(i, "href", `index.php?cmd=guild&subcmd=view&guild_id=${x(a).guild.id ?? ""}`), c(o, x(a).guild.name);
						}), r("click", i, () => U("view guild")), t(n, i);
					};
					n(y, (e) => {
						x(a).guild && e(b);
					}), l(_);
					var S = m(_, 2), w = g(S, !0), T = m(S, 2), D = g(T, !0), O = m(T, 2), k = g(O, !0), A = m(O, 2), j = g(A, !0), M = m(A, 2), N = g(M, !0), P = m(M, 2), F = g(P, !0), I = m(P, 2), L = v(I), R = (n) => {
						var r = u();
						e((e) => c(r, e), [() => le(x(a).time)]), t(n, r);
					};
					n(L, (e) => {
						x(a).time && e(R);
					}), l(I), e((e, t, n, r, i, o) => {
						c(d, x(a).location.realm.min_level), E(p, "href", `https://guide.fallensword.com/index.php?cmd=relics&subcmd=view&relic_id=${x(a).id ?? ""}`), c(h, x(a).name), c(w, e), c(D, t), c(k, n), c(j, r), c(N, i), c(F, o);
					}, [
						() => K(x(a), 6),
						() => K(x(a), 0),
						() => K(x(a), 4),
						() => K(x(a), 5),
						() => K(x(a), 7),
						() => K(x(a), 8)
					]), r("click", p, () => U("view relic on UFSG")), t(i, o);
				}), l(a), t(i, a);
			}, (n, r) => {
				var i = L(), a = g(i, !0);
				e(() => c(a, x(r).message)), t(n, i);
			}), t(i, f);
		},
		$$slots: {
			title: !0,
			default: !0
		}
	}), p();
}
f(["click"]);
// src/modules/notepad/reliclist/mountReliclist.svelte.js
var V = y({ visible: !0 }), H = 0;
function U() {
	D("betaOptIn") && (H ? V.visible = !0 : H = o(B, {
		props: V,
		target: document.body
	}));
}
export { U as default };

//# sourceMappingURL=mountReliclist.svelte-CuGQcgXK.js.map