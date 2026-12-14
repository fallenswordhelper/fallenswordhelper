import { $ as e, B as t, F as n, G as r, H as i, I as a, L as o, M as s, N as c, R as l, St as u, Tt as d, U as f, V as p, W as m, _t as h, at as g, dt as _, gt as v, it as y, j as b, nt as x, ot as S, pt as C, q as w, r as T, rt as E, vt as D, w as O, xt as k, y as ee } from "./disclose-version-VpsR00ry.js";
import { t as A } from "./sendEvent-DH5ZvYwi.js";
import { t as j } from "./alpha-ObMb3P1S.js";
import { t as M } from "./entries-CziJT7Xb.js";
import { t as N } from "./LinkBtnBracketed-maQKcmxO.js";
import { t as P } from "./confirm.svelte-DIvsIYos.js";
import { t as F } from "./ModalTitled-Cp8iG1H6.js";
import { t as te } from "./addCommas-BmLUa77J.js";
import { n as I, r as L } from "./idb-CP8fwoOD.js";
import { t as R } from "./system-BuxcID9h.js";
// src/modules/notepad/creatureLog/CreatureLog.svelte
var ne = i("<div class=\"enhancements svelte-ktle3y\"> </div>"), re = i("<div class=\"missing svelte-ktle3y\">**Missing**</div>"), ie = i("<div class=\"entity svelte-ktle3y\"><div class=\"image tip-static svelte-ktle3y\"></div> <div> </div></div> <div> </div> <div> </div> <div> </div> <div> </div> <div> </div> <div> </div> <div> </div> <div><!></div>", 1), z = i("<div class=\"data grid svelte-ktle3y\"></div>"), B = i("<div class=\"no-mobs svelte-ktle3y\">No monster information! Please enable creature log and travel a bit to\n        see the world</div>"), V = i("<div class=\"title svelte-ktle3y\"><span class=\"bold svelte-ktle3y\">Entity Information</span> <svelte-css-wrapper style=\"display: contents\"><!></svelte-css-wrapper></div> <div class=\"grid headings svelte-ktle3y\"><div><button class=\"sortable svelte-ktle3y\" type=\"button\">Entity</button></div> <div><button class=\"sortable svelte-ktle3y\" type=\"button\">Class</button></div> <div><button class=\"sortable svelte-ktle3y\" type=\"button\">Lvl</button></div> <div>Attack</div> <div>Defense</div> <div>Armor</div> <div>Damage</div> <div>HP</div> <div>Enhancements</div></div> <!>", 1);
function H(i, o) {
	D(o, !0);
	let m = T(o, "visible", 15, !0);
	function H() {
		A("Creature Log", "close"), m(!1);
	}
	let U = C(S([])), W = 1, G = "", K = ([e], [t]) => W * j(e, t), q = ([, e], [, t]) => W * j(e, t), J = ([, , e], [, , t]) => W * (e - t);
	function Y(e, t) {
		W = G === t ? W : 1, _(U, w(U).slice().sort(e), !0), G = t, W *= -1;
	}
	function X() {
		A("Creature Log", "sort by entity"), Y(K, "entity");
	}
	function Z() {
		A("Creature Log", "sort by class"), Y(q, "class");
	}
	function Q() {
		A("Creature Log", "sort by level"), Y(J, "level");
	}
	async function $() {
		let e = await I("fsh_monsterLog");
		e && (_(U, M(e).map(([e, t]) => [
			e,
			t.creature_class,
			t.level,
			t.attack,
			t.defense,
			t.armor,
			t.damage,
			t.hp,
			t.enhancements ? M(t.enhancements) : 0,
			t.image_id
		]), !0), Y(J, "level"));
	}
	async function ae() {
		A("Creature Log", "clear storage"), await P("Are you sure you want to clear your log?") && (_(U, [], !0), L("fsh_monsterLog", ""));
	}
	F(i, {
		close: H,
		get visible() {
			return m();
		},
		title: (e) => {
			k();
			var n = f("Creature Log");
			t(e, n);
		},
		children: (i, o) => {
			var m = V(), h = E(m), _ = g(x(h), 2);
			c(_, () => ({
				"--button-color": "white",
				"--button-width": "2.8em"
			})), N(_.lastChild, {
				onclick: ae,
				children: (e, n) => {
					k();
					var r = f("Clear");
					t(e, r);
				},
				$$slots: { default: !0 }
			}), u(_), u(h);
			var S = g(h, 2), C = x(S), T = y(C), D = g(C, 2), A = y(D), j = g(D, 2), M = y(j);
			k(12), u(S);
			var P = g(S, 2);
			a(P, $, null, (r) => {
				var i = p(), a = E(i), o = (r) => {
					var i = z();
					b(i, 21, () => w(U), s, (r, i) => {
						var a = v(() => d(w(i), 10));
						let o = () => w(a)[0], c = () => w(a)[1], f = () => w(a)[2], m = () => w(a)[3], h = () => w(a)[4], _ = () => w(a)[5], S = () => w(a)[6], C = () => w(a)[7], T = () => w(a)[8], D = () => w(a)[9];
						var k = ie(), A = E(k), j = x(A);
						let M;
						var N = g(j, 2), P = y(N, !0);
						u(A);
						var F = g(A, 2), I = y(F, !0), L = g(F, 2), z = y(L, !0), B = g(L, 2), V = y(B), H = g(B, 2), U = y(H), W = g(H, 2), G = y(W), K = g(W, 2), q = y(K), J = g(K, 2), Y = y(J), X = g(J, 2), Z = x(X), Q = (n) => {
							var r = p(), i = E(r);
							b(i, 17, T, s, (n, r, i, a) => {
								var o = v(() => d(w(r), 2));
								let s = () => w(o)[0], c = () => w(o)[1].min, u = () => w(o)[1].max;
								var f = ne(), p = y(f);
								e(() => l(p, `${s() ?? ""}: ${c() ?? ""} - ${u() ?? ""}`)), t(n, f);
							}), t(n, r);
						}, $ = (e) => {
							var n = re();
							t(e, n);
						};
						n(Z, (e) => {
							T() ? e(Q) : e($, -1);
						}), u(X), e((e) => {
							ee(j, "data-tipped", `<img height=200 src='${R ?? ""}creatures/${D() ?? ""}.png' width=200>`), M = O(j, "", M, { "background-image": `url('${R ?? ""}creatures/${D() ?? ""}.png')` }), l(P, o()), l(I, c()), l(z, e), l(V, `${m().min ?? ""} - ${m().max ?? ""}`), l(U, `${h().min ?? ""} - ${h().max ?? ""}`), l(G, `${_().min ?? ""} - ${_().max ?? ""}`), l(q, `${S().min ?? ""} - ${S().max ?? ""}`), l(Y, `${C().min ?? ""} - ${C().max ?? ""}`);
						}, [() => te(f())]), t(r, k);
					}), u(i), t(r, i);
				}, c = (e) => {
					var n = B();
					t(e, n);
				};
				n(a, (e) => {
					w(U).length ? e(o) : e(c, -1);
				}), t(r, i);
			}), r("click", T, X), r("click", A, Z), r("click", M, Q), t(i, m);
		},
		$$slots: {
			title: !0,
			default: !0
		}
	}), h();
}
m(["click"]);
// src/modules/notepad/creatureLog/mountCreatureLog.svelte.js
var U = S({ visible: !0 }), W = 0;
function G() {
	W ? U.visible = !0 : W = o(H, {
		props: U,
		target: document.body
	});
}
export { G as default };

//# sourceMappingURL=mountCreatureLog.svelte-gyfbAyDF.js.map