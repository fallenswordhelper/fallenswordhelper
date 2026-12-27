import { B, C as te, Ct as f, F as r, G as i, H as e, I, L, M, R, S, St as d, U, V as ee, W as t, _, at as m, bt as D, et as g, ft as p, h, it as y, j, mt as x, ot as u, q, r as O, rt as T, st as E, v, w, x as ne, y as re, yt as k } from "./disclose-version-DPjHecZT.js";
import { n as A, t as b } from "./deepClone-BZs9GbVx.js";
import { t as c } from "./daGuildReport-D84uIuah.js";
import { t as N } from "./clone-Ce68N2nC.js";
import { t as P } from "./sendEvent-BICvaXZw.js";
import { t as F } from "./all-C4W50BcX.js";
import { t as o } from "./alpha-BBbaDYOy.js";
import { t as s } from "./isArray-PYVr_yCW.js";
import { t as l } from "./uniq-CsJ5tKin.js";
import { t as ie } from "./ModalTitled-GKK7R9wh.js";
import { n as ae, r as oe } from "./idb-CURuRLpJ.js";
// src/modules/notepad/potReport/perc2color.js
var se = (e) => Math.max(Math.min(e, 100), 0), ce = (e) => `000000${e.toString(16)}`.slice(-6), 
// src/modules/notepad/potReport/PotReport.svelte
le = e("<div class=\"svelte-1eys1iq\"> </div> <div class=\"svelte-1eys1iq\"> </div>", 1), ue = e("<div class=\"inventory svelte-1eys1iq\"><div class=\"inventory-grid-container svelte-1eys1iq\"></div></div>"), z = e("<option> </option>"), de = e("<div class=\"svelte-1eys1iq\"> </div> <div class=\"svelte-1eys1iq\"><select class=\"svelte-1eys1iq\"><!></select></div> <div class=\"svelte-1eys1iq\"><input title=\"Ignore\" type=\"checkbox\" class=\"svelte-1eys1iq\"/></div>", 1), et = e("<div class=\"mapping svelte-1eys1iq\"><div class=\"mapping-grid-container svelte-1eys1iq\"><!> <div class=\"svelte-1eys1iq\"></div> <div class=\"svelte-1eys1iq\"><button class=\"custombutton svelte-1eys1iq\" type=\"button\">Ignore All</button> <button class=\"custombutton svelte-1eys1iq\" type=\"button\">Reset</button></div></div></div>"), tt = e("<div class=\"thresholds svelte-1eys1iq\">Min: <input max=\"999\" min=\"0\" type=\"number\" class=\"svelte-1eys1iq\"/> Max: <input max=\"999\" min=\"0\" type=\"number\" class=\"svelte-1eys1iq\"/></div>"), nt = e("<div class=\"filters svelte-1eys1iq\"><label class=\"svelte-1eys1iq\"><input type=\"checkbox\"/> Member Backpacks</label> <label class=\"svelte-1eys1iq\"><input type=\"checkbox\"/> Guild Store</label></div> <div class=\"pot-report svelte-1eys1iq\"><input class=\"tab-ctrl svelte-1eys1iq\" id=\"pr-inv\" type=\"checkbox\"/> <label for=\"pr-inv\" class=\"svelte-1eys1iq\">Composed Potion Inventory</label> <input class=\"tab-ctrl svelte-1eys1iq\" id=\"pr-map\" type=\"checkbox\"/> <label for=\"pr-map\" class=\"svelte-1eys1iq\">Mapping</label> <input class=\"tab-ctrl svelte-1eys1iq\" id=\"pr-levels\" type=\"checkbox\"/> <label for=\"pr-levels\" class=\"svelte-1eys1iq\">Thresholds</label> <div class=\"panels svelte-1eys1iq\"><!> <!> <!></div></div>", 1), rt = e("<p style=\"color: red\"> </p>"), it = e("<div class=\"main svelte-1eys1iq\"><!></div>");
function a(e, t) {
	D(t, !0);
	let n = "fsh_potReport", L = {
		inventory: !1,
		mapping: !1,
		thresholds: !1,
		potMap: [],
		minpoint: 20,
		maxpoint: 30,
		backpack: !0,
		guildstore: !0
	}, a = O(t, "visible", 15, !0), V = x(null), H = x(!1), W = x(!1), G = x(!1), K = x(E([])), C = [], J = x(E([])), at = ({ b: e }) => e === 13699, ot = (e) => function(e, t, n) {
		let r = se((e - t) / (n - t) * 100), i = 255, B = 255;
		return r < 50 ? B = Math.round(5.1 * r) : i = Math.round(510 - 5.1 * r), `#${ce(i * 65536 + B * 256 + 0)}`;
	}(e, q(V).minpoint, q(V).maxpoint), st = ({ ignore: e }) => !e, Y = (e) => ({ name: t }) => t === e, ct = (e, t) => o(e.n, t.n), lt = ({ r: e }) => e, X = (e) => P("pot-report", e), ut = ({ player: e, n: t }) => ({
		loc: e ? 1 : 2,
		n: t
	}), Z = () => oe(n, N(q(V)));
	function Q() {
		Z(), p(K, function() {
			let e = q(V).potMap.filter(st), t = C.filter(((e) => ({ n: t }) => e.some(Y(t)))(e)).filter(({ loc: e }) => q(V).backpack || e !== 1).filter(({ loc: e }) => q(V).guildstore || e !== 2).map(((e) => ({ loc: t, n }) => ({
				loc: t,
				mapped: e.find(Y(n)).mapped,
				n
			}))(e));
			return l(e, "mapped").map(((e) => ({ mapped: t }) => ({
				name: t,
				count: e.filter(({ mapped: e }) => e === t).length
			}))(t)).sort((e, t) => o(e.name, t.name));
		}(), !0), p(J, q(V).potMap.map((e) => ({
			...e,
			waiting: !0
		})), !0);
	}
	function $() {
		q(V).potMap = q(J).map(({ ignore: e, mapped: t, name: n }) => ({
			ignore: e,
			mapped: t,
			name: n
		})), Q();
	}
	async function dt() {
		p(V, await ae(n) || b(L), !0), p(H, q(V).inventory, !0), p(W, q(V).mapping, !0), p(G, q(V).thresholds, !0), q(V).backpack = q(V).backpack ?? L.backpack, q(V).guildstore = q(V).guildstore ?? L.guildstore;
	}
	async function en() {
		dt();
		let e = await F([A(), c()]);
		if (!s(e[0]?.r) || !s(e[1]?.r)) throw Error("Server Error");
		C = e.flatMap(lt).filter(at).map(ut).sort(ct), q(V).potMap = ((e) => l(e, "n").map(({ n: e }) => ({
			name: e,
			mapped: q(V)?.potMap?.find(Y(e))?.mapped || e,
			ignore: q(V)?.potMap?.find(Y(e))?.ignore ?? !1
		})))(C), Q();
	}
	ie(e, {
		close: function() {
			X("close"), a(!1);
		},
		get visible() {
			return a();
		},
		title: (e) => {
			d();
			var t = U("Pot Report");
			B(e, t);
		},
		children: (e, t) => {
			var n = it(), L = T(n);
			I(L, en, (e) => {
				var t = U("Loading...");
				B(e, t);
			}, (e) => {
				var t = nt(), n = y(t), I = T(n), L = T(I);
				v(L), d(), f(I);
				var U = u(I, 2), D = T(U);
				v(D), d(), f(U), f(n);
				var x = u(n, 2), O = T(x);
				v(O);
				var E = u(O, 4);
				v(E);
				var k = u(E, 4);
				v(k);
				var A = u(k, 4), b = T(A), c = (e) => {
					var t = ue(), n = T(t);
					j(n, 21, () => q(K), M, (e, t) => {
						let n = () => q(t).count;
						var r = le(), i = y(r), I = m(i, !0), L = u(i, 2);
						let M;
						var S = m(L, !0);
						g((e) => {
							R(I, q(t).name), M = w(L, "", M, { "background-color": e }), R(S, n());
						}, [() => ot(n())]), B(e, r);
					}), f(n), f(t), B(e, t);
				};
				r(b, (e) => {
					q(H) && e(c);
				});
				var N = u(b, 2), P = (e) => {
					var t = et(), n = T(t), I = T(n);
					j(I, 17, () => q(J), M, (e, t, n) => {
						let I = () => q(t).name, L = () => q(t).mapped;
						var d = de(), U = y(d), _ = m(U, !0), D = u(U, 2), p = T(D), x = T(p), O = (e) => {
							var t = z(), n = m(t, !0), r = {};
							g(() => {
								R(n, L()), r !== (r = L()) && (t.__value = r);
							}), B(e, t);
						}, E = (e) => {
							var t = ee(), n = y(t);
							j(n, 17, () => q(J), M, (e, t) => {
								let n = () => q(t).name;
								var r = z(), i = m(r, !0);
								g(() => {
									te(r, L() === n()), R(i, n());
								}), B(e, r);
							}), B(e, t);
						};
						r(x, (e) => {
							q(t).waiting ? e(O) : e(E, -1);
						}), f(p), S(p), f(D);
						var w = u(D, 2), k = T(w);
						v(k), f(w), g(() => {
							R(_, I()), re(p, "name", I());
						}), i("change", p, () => {
							X("mapped"), $();
						}), i("mousedown", p, () => {
							q(J)[n].waiting = !1;
						}), ne(p, () => q(J)[n].mapped, (e) => q(J)[n].mapped = e), i("change", k, () => {
							X("ignore"), $();
						}), i("click", k, (e) => e.target.blur()), h(k, () => q(J)[n].ignore, (e) => q(J)[n].ignore = e), B(e, d);
					});
					var L = u(I, 4), d = T(L), U = u(d, 2);
					f(L), f(n), f(t), i("click", d, () => {
						X("ignore-all"), q(V).potMap = q(V).potMap.map((e) => ({
							...e,
							ignore: !0
						})), Q();
					}), i("click", U, () => {
						X("reset"), q(V).potMap = q(V).potMap.map((e) => ({
							...e,
							mapped: e.name,
							ignore: !1
						})), Q();
					}), B(e, t);
				};
				r(N, (e) => {
					q(W) && e(P);
				});
				var F = u(N, 2), o = (e) => {
					var t = tt(), n = u(T(t));
					v(n);
					var r = u(n, 2);
					v(r), f(t), i("input", n, () => {
						X("minpoint"), Q();
					}), _(n, () => q(V).minpoint, (e) => q(V).minpoint = e), i("input", r, () => {
						X("maxpoint"), Q();
					}), _(r, () => q(V).maxpoint, (e) => q(V).maxpoint = e), B(e, t);
				};
				r(F, (e) => {
					q(G) && e(o);
				}), f(A), f(x), i("change", L, () => {
					X("backpack"), Z(), Q();
				}), h(L, () => q(V).backpack, (e) => q(V).backpack = e), i("change", D, () => {
					X("guildstore"), Z(), Q();
				}), h(D, () => q(V).guildstore, (e) => q(V).guildstore = e), i("change", O, () => {
					X("inventory"), Z();
				}), i("click", O, () => {
					q(H) || p(H, !0);
				}), h(O, () => q(V).inventory, (e) => q(V).inventory = e), i("change", E, () => {
					X("mapping"), Z();
				}), i("click", E, () => {
					q(W) || p(W, !0);
				}), h(E, () => q(V).mapping, (e) => q(V).mapping = e), i("change", k, () => {
					X("thresholds"), Z();
				}), i("click", k, () => {
					q(G) || p(G, !0);
				}), h(k, () => q(V).thresholds, (e) => q(V).thresholds = e), B(e, t);
			}, (e, t) => {
				var n = rt(), r = m(n, !0);
				g(() => R(r, q(t).message)), B(e, n);
			}), f(n), B(e, n);
		},
		$$slots: {
			title: !0,
			default: !0
		}
	}), k();
}
t([
	"change",
	"click",
	"mousedown",
	"input"
]);
// src/modules/notepad/potReport/mountPotReport.svelte.js
var V = E({ visible: !0 }), H = 0;
function n() {
	H ? V.visible = !0 : H = L(a, {
		props: V,
		target: document.body
	});
}
export { n as default };

//# sourceMappingURL=mountPotReport.svelte-DPyewfE1.js.map