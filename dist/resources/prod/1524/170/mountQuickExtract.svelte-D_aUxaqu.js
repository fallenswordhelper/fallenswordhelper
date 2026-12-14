import { $ as e, B as t, F as n, G as r, H as i, I as a, L as o, M as s, R as c, St as l, T as u, U as d, V as f, W as p, _t as m, at as h, dt as g, et as _, gt as v, h as y, it as b, j as x, nt as S, ot as C, pt as w, q as T, r as E, rt as D, v as O, vt as k, w as ee, xt as A, y as te } from "./disclose-version-VpsR00ry.js";
import { t as j } from "./daUseItem-C2nsQrLA.js";
import { t as M } from "./inventory-C3dTNSdC.js";
import { t as N } from "./sendEvent-DH5ZvYwi.js";
import { t as P } from "./all-C4W50BcX.js";
import { t as F } from "./alpha-ObMb3P1S.js";
import { t as I } from "./isArray-PYVr_yCW.js";
import { t as ne } from "./SelectInST-Cub8BYwj.js";
import { t as re } from "./confirm.svelte-DIvsIYos.js";
import { t as ie } from "./ModalTitled-Cp8iG1H6.js";
import { t as L } from "./getValue-BptaB3YA.js";
import { t as R } from "./setValue-CM63wyqh.js";
import { m as z } from "./constants-U9rLdBPe.js";
import { t as B } from "./uniq-Si6ZvuQD.js";
import { t as V } from "./system-BuxcID9h.js";
import { t as H } from "./LinkBtn-D6jijlSz.js";
import { t as ae } from "./LinkBtnBracketed-maQKcmxO.js";
// src/modules/notepad/quickExtract/processResult.js
function U(e) {
	return `${e.amount} x ${z[e.type]}`;
}
var W = [
	[(e) => e.components?.length, (e) => `You successfully extracted 1 '${e.components?.[0].n}' component(s) from 1 resource(s).`],
	[(e) => e.frags, (e) => `You gained ${e.frags.map(U).join(", ")} Fragments by opening the Fragment Stash.`],
	[(e) => e.mailbox_items?.length, (e) => `You received 1 x '${e.mailbox_items?.[0].n}' from the container.`],
	[() => 1, () => "<You failed to extract any components from resource(s)."]
];
function oe(e) {
	return W.find(([t]) => t(e))[1](e);
}
// src/modules/notepad/quickExtract/rollupExtractable.js
var G = (e, t, n) => `fetchitem.php?item_id=${t}&inv_id=${n}&t=1&p=${e}`, K = (e) => `background-image: url(${V}items/${e}.gif)`;
function se(e, t) {
	return B(t, "item_name").map((n) => ({
		...n,
		count: t.filter((e) => e.item_name === n.item_name).length,
		delPending: !1,
		extractIds: t.filter((e) => e.item_name === n.item_name).map((e) => e.inv_id),
		style: K(n.item_id),
		tip: G(e, n.item_id, n.inv_id)
	}));
}
// src/modules/notepad/quickExtract/QuickExtract.svelte
var ce = i("<span class=\"fshRed\"> </span>"), le = i("<li class=\"svelte-13gbaa4\"><!></li>"), ue = i("<span class=\"fshSpinner fshSpinner12\"></span>"), de = i("<tr><td><!></td><td class=\"imgCol svelte-13gbaa4\"><span class=\"imgSpan tip-dynamic svelte-13gbaa4\"></span></td><td> </td></tr>"), fe = i("<tr><td colspan=\"3\"><p style=\"color: red\"> </p></td></tr>"), pe = i("<div class=\"svelte-13gbaa4\">Select which type of plants you wish to extract all of. Only select\n    extractable resources. <br/> <!>&nbsp; <label><input type=\"checkbox\" class=\"svelte-13gbaa4\"/> Main Folder Only</label>&nbsp; <label><input type=\"checkbox\" class=\"svelte-13gbaa4\"/> Disable Prompts</label>&nbsp; <!> <br/> <table class=\"svelte-13gbaa4\"><thead><tr><th class=\"actionCol svelte-13gbaa4\">Actions</th><th colspan=\"2\">Items</th></tr></thead><tbody><tr><td colspan=\"3\"><ol></ol></td></tr><!></tbody></table></div>");
function q(i, o) {
	k(o, !0);
	let p = E(o, "visible", 15, !0), z = "selectMain", B = "disableQuickExtractPrompts", V = w(null), U = null, W = w(null), G = w(C(L(z))), K = w(C(L(B))), q = null, J = w(null), Y = w(C([])), X = (e) => e.item_name === "Zombie Coffin" || e.type === 12 || e.type === 16, me = (e, t) => F(e.item_name, t.item_name), he = (e) => T(W) || !e.is_in_st, ge = (e) => !T(G) || e.folder_id === -1;
	function _e() {
		N("quickExtract", "close"), p(!1);
	}
	function Z() {
		g(J, I(q) && se(U, q.filter(he).filter(ge)), !0);
	}
	function ve() {
		N("quickExtract", "toggleSelectST"), Z();
	}
	function ye() {
		N("quickExtract", "toggleSelectMain"), R(z, T(G)), Z();
	}
	function be() {
		N("quickExtract", "togglePrompts"), R(B, T(K));
	}
	async function Q() {
		let e = await M();
		U = e?.player_id, q = e?.items?.filter(X).sort(me), Z();
	}
	function xe() {
		N("quickExtract", "refresh"), g(Y, [], !0), g(V, Q(), !0);
	}
	_(() => {
		p() && (g(Y, [], !0), g(V, Q(), !0));
	});
	let $;
	function Se(e) {
		return !e?.s && $ !== e?.e?.message && ($ = e?.e?.message, g(Y, [...T(Y), e?.e?.message], !0)), e?.s;
	}
	async function Ce(e) {
		let t = await j(e);
		Se(t) && (g(Y, [...T(Y), oe(t.r)], !0), q = q.filter((t) => t.inv_id !== e));
	}
	async function we(e) {
		N("quickExtract", "extract", T(K)), (T(K) || await re("Are you sure you want to extract all similar items?")) && (T(J)[e].delPending = !0, await P(T(J)[e].extractIds.map(Ce)), T(J)[e]?.count && (T(J)[e].count = 0));
	}
	ie(i, {
		close: _e,
		get visible() {
			return p();
		},
		title: (e) => {
			A();
			var n = d("Quick Extract");
			t(e, n);
		},
		children: (i, o) => {
			var p = pe(), m = h(S(p), 3);
			ne(m, {
				dispatchToggle: ve,
				get inSt() {
					return T(W);
				},
				set inSt(e) {
					g(W, e, !0);
				}
			});
			var _ = h(m, 2), C = S(_);
			O(C), A(), l(_);
			var w = h(_, 2), E = S(w);
			O(E), A(), l(w);
			var k = h(w, 2);
			ae(k, {
				onclick: xe,
				children: (e, n) => {
					A();
					var r = d("Refresh");
					t(e, r);
				},
				$$slots: { default: !0 }
			});
			var j = h(k, 4), M = h(S(j)), N = S(M), P = S(N), F = S(P);
			x(F, 21, () => T(Y), s, (r, i) => {
				var a = le(), o = S(a), s = (n) => {
					var r = ce(), a = b(r, !0);
					e((e) => c(a, e), [() => T(i).slice(1)]), t(n, r);
				}, u = v(() => T(i).startsWith("<")), f = (n) => {
					var r = d();
					e(() => c(r, T(i))), t(n, r);
				};
				n(o, (e) => {
					T(u) ? e(s) : e(f, -1);
				}), l(a), t(r, a);
			}), l(F), l(P), l(N);
			var I = h(N);
			a(I, () => T(V), null, (r) => {
				var i = f(), a = D(i);
				x(a, 17, () => T(J), s, (r, i, a) => {
					let o = () => T(i).count, s = () => T(i).delPending, p = () => T(i).item_name, m = () => T(i).style, g = () => T(i).tip;
					var _ = de(), v = S(_);
					let y;
					var x = S(v), C = (r) => {
						var i = f(), l = D(i), u = (e) => {
							var n = ue();
							t(e, n);
						}, p = (n) => {
							H(n, {
								onclick: () => we(a),
								children: (n, r) => {
									A();
									var i = d();
									e(() => c(i, `Extract ${o() ?? ""}`)), t(n, i);
								},
								$$slots: { default: !0 }
							});
						};
						n(l, (e) => {
							s() ? e(u) : e(p, -1);
						}), t(r, i);
					}, w = (e) => {
						var n = d("Done");
						t(e, n);
					};
					n(x, (e) => {
						o() ? e(C) : e(w, -1);
					}), l(v);
					var E = h(v), O = b(E), k = h(E), j = b(k, !0);
					l(_), e(() => {
						y = u(v, 1, "svelte-13gbaa4", null, y, { delPending: s() }), te(O, "data-tipped", g()), ee(O, m()), c(j, p());
					}), t(r, _);
				}), t(r, i);
			}, (n, r) => {
				var i = fe(), a = S(i), o = S(a), s = b(o, !0);
				l(a), l(i), e(() => c(s, T(r).message)), t(n, i);
			}), l(M), l(j), l(p), r("change", C, ye), y(C, () => T(G), (e) => g(G, e)), r("change", E, be), y(E, () => T(K), (e) => g(K, e)), t(i, p);
		},
		$$slots: {
			title: !0,
			default: !0
		}
	}), m();
}
p(["change"]);
// src/modules/notepad/quickExtract/mountQuickExtract.svelte.js
var J = C({ visible: !0 }), Y = 0;
function X() {
	Y ? J.visible = !0 : Y = o(q, {
		props: J,
		target: document.body
	});
}
export { X as default };

//# sourceMappingURL=mountQuickExtract.svelte-D_aUxaqu.js.map