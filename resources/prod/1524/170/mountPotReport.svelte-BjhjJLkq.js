import { $ as e, B as t, C as n, F as r, G as i, H as a, I as o, L as s, M as c, R as l, S as u, St as d, U as f, V as ee, W as p, _ as m, _t as h, at as g, dt as _, h as v, it as y, j as b, nt as x, ot as S, pt as C, q as w, r as T, rt as E, v as D, vt as O, w as k, x as te, xt as A, y as ne, yt as j } from "./disclose-version-VpsR00ry.js";
import { n as M, t as N } from "./deepClone-D3Rx5fjD.js";
import { t as P } from "./daGuildReport-BGfQKiAx.js";
import { t as F } from "./sendEvent-DH5ZvYwi.js";
import { t as re } from "./all-C4W50BcX.js";
import { t as I } from "./alpha-ObMb3P1S.js";
import { t as L } from "./isArray-PYVr_yCW.js";
import { t as R } from "./uniq-Si6ZvuQD.js";
import { t as ie } from "./ModalTitled-Cp8iG1H6.js";
import { n as ae, r as oe } from "./idb-CP8fwoOD.js";
// src/modules/notepad/potReport/perc2color.js
var z = (e) => Math.max(Math.min(e, 100), 0), B = (e) => `000000${e.toString(16)}`.slice(-6);
function se(e, t, n) {
	let r = z((e - t) / (n - t) * 100), i = 255, a = 255;
	return r < 50 ? a = Math.round(5.1 * r) : i = Math.round(510 - 5.1 * r), `#${B(i * 65536 + a * 256 + 0)}`;
}
// src/modules/notepad/potReport/PotReport.svelte
var ce = a("<div class=\"svelte-1eys1iq\"> </div> <div class=\"svelte-1eys1iq\"> </div>", 1), le = a("<div class=\"inventory svelte-1eys1iq\"><div class=\"inventory-grid-container svelte-1eys1iq\"></div></div>"), V = a("<option> </option>"), ue = a("<div class=\"svelte-1eys1iq\"> </div> <div class=\"svelte-1eys1iq\"><select class=\"svelte-1eys1iq\"><!></select></div> <div class=\"svelte-1eys1iq\"><input title=\"Ignore\" type=\"checkbox\" class=\"svelte-1eys1iq\"/></div>", 1), de = a("<div class=\"mapping svelte-1eys1iq\"><div class=\"mapping-grid-container svelte-1eys1iq\"><!> <div class=\"svelte-1eys1iq\"></div> <div class=\"svelte-1eys1iq\"><button class=\"custombutton svelte-1eys1iq\" type=\"button\">Ignore All</button> <button class=\"custombutton svelte-1eys1iq\" type=\"button\">Reset</button></div></div></div>"), fe = a("<div class=\"thresholds svelte-1eys1iq\">Min: <input max=\"999\" min=\"0\" type=\"number\" class=\"svelte-1eys1iq\"/> Max: <input max=\"999\" min=\"0\" type=\"number\" class=\"svelte-1eys1iq\"/></div>"), pe = a("<div class=\"filters svelte-1eys1iq\"><label class=\"svelte-1eys1iq\"><input type=\"checkbox\"/> Member Backpacks</label> <label class=\"svelte-1eys1iq\"><input type=\"checkbox\"/> Guild Store</label></div> <div class=\"pot-report svelte-1eys1iq\"><input class=\"tab-ctrl svelte-1eys1iq\" id=\"pr-inv\" type=\"checkbox\"/> <label for=\"pr-inv\" class=\"svelte-1eys1iq\">Composed Potion Inventory</label> <input class=\"tab-ctrl svelte-1eys1iq\" id=\"pr-map\" type=\"checkbox\"/> <label for=\"pr-map\" class=\"svelte-1eys1iq\">Mapping</label> <input class=\"tab-ctrl svelte-1eys1iq\" id=\"pr-levels\" type=\"checkbox\"/> <label for=\"pr-levels\" class=\"svelte-1eys1iq\">Thresholds</label> <div class=\"panels svelte-1eys1iq\"><!> <!> <!></div></div>", 1), me = a("<p style=\"color: red\"> </p>"), he = a("<div class=\"main svelte-1eys1iq\"><!></div>");
function H(a, s) {
	O(s, !0);
	let p = "fsh_potReport", z = {
		inventory: !1,
		mapping: !1,
		thresholds: !1,
		potMap: [],
		minpoint: 20,
		maxpoint: 30,
		backpack: !0,
		guildstore: !0
	}, B = T(s, "visible", 15, !0), H = C(null), U = C(!1), W = C(!1), G = C(!1), K = C(S([])), q = [], J = C(S([])), ge = ({ b: e }) => e === 13699, _e = (e) => se(e, w(H).minpoint, w(H).maxpoint), ve = ({ ignore: e }) => !e, Y = (e) => ({ name: t }) => t === e, ye = (e, t) => I(e.n, t.n), be = ({ r: e }) => e, X = (e) => F("pot-report", e), xe = ({ player: e, n: t }) => ({
		loc: e ? 1 : 2,
		n: t
	}), Z = () => oe(p, j(w(H))), Se = (e) => e.flatMap(be).filter(ge).map(xe).sort(ye), Ce = (e) => ({ mapped: t }) => ({
		name: t,
		count: e.filter(({ mapped: e }) => e === t).length
	}), we = (e) => ({ n: t }) => e.some(Y(t)), Te = (e) => ({ loc: t, n }) => ({
		loc: t,
		mapped: e.find(Y(n)).mapped,
		n
	}), Ee = (e) => q.filter(we(e)).filter(({ loc: e }) => w(H).backpack || e !== 1).filter(({ loc: e }) => w(H).guildstore || e !== 2).map(Te(e)), De = (e) => R(e, "n").map(({ n: e }) => ({
		name: e,
		mapped: w(H)?.potMap?.find(Y(e))?.mapped || e,
		ignore: w(H)?.potMap?.find(Y(e))?.ignore ?? !1
	}));
	function Oe() {
		let e = w(H).potMap.filter(ve), t = Ee(e);
		return R(e, "mapped").map(Ce(t)).sort((e, t) => I(e.name, t.name));
	}
	function Q() {
		Z(), _(K, Oe(), !0), _(J, w(H).potMap.map((e) => ({
			...e,
			waiting: !0
		})), !0);
	}
	function $() {
		w(H).potMap = w(J).map(({ ignore: e, mapped: t, name: n }) => ({
			ignore: e,
			mapped: t,
			name: n
		})), Q();
	}
	function ke() {
		w(H).potMap = w(H).potMap.map((e) => ({
			...e,
			ignore: !0
		})), Q();
	}
	function Ae() {
		w(H).potMap = w(H).potMap.map((e) => ({
			...e,
			mapped: e.name,
			ignore: !1
		})), Q();
	}
	async function je() {
		_(H, await ae(p) || N(z), !0), _(U, w(H).inventory, !0), _(W, w(H).mapping, !0), _(G, w(H).thresholds, !0), w(H).backpack = w(H).backpack ?? z.backpack, w(H).guildstore = w(H).guildstore ?? z.guildstore;
	}
	async function Me() {
		je();
		let e = await re([M(), P()]);
		if (!L(e[0]?.r) || !L(e[1]?.r)) throw Error("Server Error");
		q = Se(e), w(H).potMap = De(q), Q();
	}
	function Ne() {
		X("close"), B(!1);
	}
	ie(a, {
		close: Ne,
		get visible() {
			return B();
		},
		title: (e) => {
			A();
			var n = f("Pot Report");
			t(e, n);
		},
		children: (a, s) => {
			var p = he(), h = x(p);
			o(h, Me, (e) => {
				var n = f("Loading...");
				t(e, n);
			}, (a) => {
				var o = pe(), s = E(o), f = x(s), p = x(f);
				D(p), A(), d(f);
				var h = g(f, 2), S = x(h);
				D(S), A(), d(h), d(s);
				var C = g(s, 2), T = x(C);
				D(T);
				var O = g(T, 4);
				D(O);
				var j = g(O, 4);
				D(j);
				var M = g(j, 4), N = x(M), P = (n) => {
					var r = le(), i = x(r);
					b(i, 21, () => w(K), c, (n, r) => {
						let i = () => w(r).name, a = () => w(r).count;
						var o = ce(), s = E(o), c = y(s, !0), u = g(s, 2);
						let d;
						var f = y(u, !0);
						e((e) => {
							l(c, i()), d = k(u, "", d, { "background-color": e }), l(f, a());
						}, [() => _e(a())]), t(n, o);
					}), d(i), d(r), t(n, r);
				};
				r(N, (e) => {
					w(U) && e(P);
				});
				var F = g(N, 2), re = (a) => {
					var o = de(), s = x(o), f = x(s);
					b(f, 17, () => w(J), c, (a, o, s) => {
						let f = () => w(o).name, p = () => w(o).mapped, m = () => w(o).waiting;
						var h = ue(), _ = E(h), S = y(_, !0), C = g(_, 2), T = x(C), O = x(T), k = (n) => {
							var r = V(), i = y(r, !0), a = {};
							e(() => {
								l(i, p()), a !== (a = p()) && (r.__value = a);
							}), t(n, r);
						}, A = (r) => {
							var i = ee(), a = E(i);
							b(a, 17, () => w(J), c, (r, i) => {
								let a = () => w(i).name;
								var o = V(), s = y(o, !0);
								e(() => {
									n(o, p() === a()), l(s, a());
								}), t(r, o);
							}), t(r, i);
						};
						r(O, (e) => {
							m() ? e(k) : e(A, -1);
						}), d(T), u(T), d(C);
						var j = g(C, 2), M = x(j);
						D(M), d(j), e(() => {
							l(S, f()), ne(T, "name", f());
						}), i("change", T, () => {
							X("mapped"), $();
						}), i("mousedown", T, () => {
							w(J)[s].waiting = !1;
						}), te(T, () => w(J)[s].mapped, (e) => w(J)[s].mapped = e), i("change", M, () => {
							X("ignore"), $();
						}), i("click", M, (e) => e.target.blur()), v(M, () => w(J)[s].ignore, (e) => w(J)[s].ignore = e), t(a, h);
					});
					var p = g(f, 4), m = x(p), h = g(m, 2);
					d(p), d(s), d(o), i("click", m, () => {
						X("ignore-all"), ke();
					}), i("click", h, () => {
						X("reset"), Ae();
					}), t(a, o);
				};
				r(F, (e) => {
					w(W) && e(re);
				});
				var I = g(F, 2), L = (e) => {
					var n = fe(), r = g(x(n));
					D(r);
					var a = g(r, 2);
					D(a), d(n), i("input", r, () => {
						X("minpoint"), Q();
					}), m(r, () => w(H).minpoint, (e) => w(H).minpoint = e), i("input", a, () => {
						X("maxpoint"), Q();
					}), m(a, () => w(H).maxpoint, (e) => w(H).maxpoint = e), t(e, n);
				};
				r(I, (e) => {
					w(G) && e(L);
				}), d(M), d(C), i("change", p, () => {
					X("backpack"), Z(), Q();
				}), v(p, () => w(H).backpack, (e) => w(H).backpack = e), i("change", S, () => {
					X("guildstore"), Z(), Q();
				}), v(S, () => w(H).guildstore, (e) => w(H).guildstore = e), i("change", T, () => {
					X("inventory"), Z();
				}), i("click", T, () => {
					w(U) || _(U, !0);
				}), v(T, () => w(H).inventory, (e) => w(H).inventory = e), i("change", O, () => {
					X("mapping"), Z();
				}), i("click", O, () => {
					w(W) || _(W, !0);
				}), v(O, () => w(H).mapping, (e) => w(H).mapping = e), i("change", j, () => {
					X("thresholds"), Z();
				}), i("click", j, () => {
					w(G) || _(G, !0);
				}), v(j, () => w(H).thresholds, (e) => w(H).thresholds = e), t(a, o);
			}, (n, r) => {
				var i = me(), a = y(i, !0);
				e(() => l(a, w(r).message)), t(n, i);
			}), d(p), t(a, p);
		},
		$$slots: {
			title: !0,
			default: !0
		}
	}), h();
}
p([
	"change",
	"click",
	"mousedown",
	"input"
]);
// src/modules/notepad/potReport/mountPotReport.svelte.js
var U = S({ visible: !0 }), W = 0;
function G() {
	W ? U.visible = !0 : W = s(H, {
		props: U,
		target: document.body
	});
}
export { G as default };

//# sourceMappingURL=mountPotReport.svelte-BjhjJLkq.js.map