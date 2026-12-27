import { B, Ct as p, F, G, H as e, I, L, M, R, St as l, T, U, V, W as t, at as o, bt as O, et as g, ft as _, h, it as y, j, mt as x, ot as S, q, r, rt as u, st as E, tt as D, v, vt as ee, w as te, y as ne, yt as k } from "./disclose-version-DPjHecZT.js";
import { t as A } from "./daUseItem-Bxgie9MX.js";
import { t as b } from "./inventory-CaPIQoA5.js";
import { t as s } from "./sendEvent-BICvaXZw.js";
import { t as N } from "./all-C4W50BcX.js";
import { t as P } from "./alpha-BBbaDYOy.js";
import { t as re } from "./isArray-PYVr_yCW.js";
import { t as ie } from "./SelectInST-IMlq5NGW.js";
import { t as ae } from "./confirm.svelte-CdygMCK8.js";
import { t as oe } from "./ModalTitled-GKK7R9wh.js";
import { t as K } from "./getValue-CioxCfDY.js";
import { t as a } from "./setValue-DbzygwI5.js";
import { m } from "./constants-DcTCECZz.js";
import { t as se } from "./uniq-CsJ5tKin.js";
import { t as c } from "./system-BuxcID9h.js";
import { t as ce } from "./LinkBtn-BiGJjT3_.js";
import { t as le } from "./LinkBtnBracketed-DDPphSnf.js";
// src/modules/notepad/quickExtract/processResult.js
function z(e) {
	return `${e.amount} x ${m[e.type]}`;
}
var ue = [
	[(e) => e.components?.length, (e) => `You successfully extracted 1 '${e.components?.[0].n}' component(s) from 1 resource(s).`],
	[(e) => e.frags, (e) => `You gained ${e.frags.map(z).join(", ")} Fragments by opening the Fragment Stash.`],
	[(e) => e.mailbox_items?.length, (e) => `You received 1 x '${e.mailbox_items?.[0].n}' from the container.`],
	[() => 1, () => "<You failed to extract any components from resource(s)."]
], 
// src/modules/notepad/quickExtract/rollupExtractable.js
i = (e, t, n) => `fetchitem.php?item_id=${t}&inv_id=${n}&t=1&p=${e}`, f = (e) => `background-image: url(${c}items/${e}.gif)`, 
// src/modules/notepad/quickExtract/QuickExtract.svelte
H = e("<span class=\"fshRed\"> </span>"), de = e("<li class=\"svelte-13gbaa4\"><!></li>"), et = e("<span class=\"fshSpinner fshSpinner12\"></span>"), tt = e("<tr><td><!></td><td class=\"imgCol svelte-13gbaa4\"><span class=\"imgSpan tip-dynamic svelte-13gbaa4\"></span></td><td> </td></tr>"), nt = e("<tr><td colspan=\"3\"><p style=\"color: red\"> </p></td></tr>"), rt = e("<div class=\"svelte-13gbaa4\">Select which type of plants you wish to extract all of. Only select\n    extractable resources. <br/> <!>&nbsp; <label><input type=\"checkbox\" class=\"svelte-13gbaa4\"/> Main Folder Only</label>&nbsp; <label><input type=\"checkbox\" class=\"svelte-13gbaa4\"/> Disable Prompts</label>&nbsp; <!> <br/> <table class=\"svelte-13gbaa4\"><thead><tr><th class=\"actionCol svelte-13gbaa4\">Actions</th><th colspan=\"2\">Items</th></tr></thead><tbody><tr><td colspan=\"3\"><ol></ol></td></tr><!></tbody></table></div>");
function d(e, t) {
	O(t, !0);
	let n = r(t, "visible", 15, !0), L = "selectMain", m = "disableQuickExtractPrompts", c = x(null), z = null, d = x(null), W = x(E(K(L))), w = x(E(K(m))), C = null, J = x(null), Y = x(E([])), it = (e) => e.item_name === "Zombie Coffin" || e.type === 12 || e.type === 16, at = (e, t) => P(e.item_name, t.item_name), X = (e) => q(d) || !e.is_in_st, ot = (e) => !q(W) || e.folder_id === -1;
	function Z() {
		_(J, re(C) && function(e, t) {
			return se(t, "item_name").map((n) => ({
				...n,
				count: t.filter((e) => e.item_name === n.item_name).length,
				delPending: !1,
				extractIds: t.filter((e) => e.item_name === n.item_name).map((e) => e.inv_id),
				style: f(n.item_id),
				tip: i(e, n.item_id, n.inv_id)
			}));
		}(z, C.filter(X).filter(ot)), !0);
	}
	function st() {
		s("quickExtract", "toggleSelectST"), Z();
	}
	function ct() {
		s("quickExtract", "toggleSelectMain"), a(L, q(W)), Z();
	}
	function lt() {
		s("quickExtract", "togglePrompts"), a(m, q(w));
	}
	async function Q() {
		let e = await b();
		z = e?.player_id, C = e?.items?.filter(it).sort(at), Z();
	}
	function ut() {
		s("quickExtract", "refresh"), _(Y, [], !0), _(c, Q(), !0);
	}
	D(() => {
		n() && (_(Y, [], !0), _(c, Q(), !0));
	});
	let $;
	async function dt(e) {
		let t = await A(e);
		(function(e) {
			if (e?.s) return !0;
			let t = e?.e?.message ?? "<The item could not be extracted.";
			return $ !== t && ($ = t, _(Y, [...q(Y), t], !0)), !1;
		})(t) && (_(Y, [...q(Y), function(e) {
			return ue.find(([t]) => t(e))[1](e);
		}(t.r)], !0), C = C.filter((t) => t.inv_id !== e));
	}
	async function en(e) {
		s("quickExtract", "extract", q(w)), (q(w) || await ae("Are you sure you want to extract all similar items?")) && (q(J)[e].delPending = !0, await N(q(J)[e].extractIds.map(dt)), q(J)[e]?.count && (q(J)[e].count = 0));
	}
	oe(e, {
		close: function() {
			s("quickExtract", "close"), n(!1);
		},
		get visible() {
			return n();
		},
		title: (e) => {
			l();
			var t = U("Quick Extract");
			B(e, t);
		},
		children: (e, t) => {
			var n = rt(), L = S(u(n), 3);
			ie(L, {
				dispatchToggle: st,
				get inSt() {
					return q(d);
				},
				set inSt(e) {
					_(d, e, !0);
				}
			});
			var O = S(L, 2), x = u(O);
			v(x), l(), p(O);
			var r = S(O, 2), E = u(r);
			v(E), l(), p(r);
			var D = S(r, 2);
			le(D, {
				onclick: ut,
				children: (e, t) => {
					l();
					var n = U("Refresh");
					B(e, n);
				},
				$$slots: { default: !0 }
			});
			var k = S(D, 4), A = S(u(k)), b = u(A), s = u(b), N = u(s);
			j(N, 21, () => q(Y), M, (e, t) => {
				var n = de(), G = u(n), I = (e) => {
					var n = H(), G = o(n, !0);
					g((e) => R(G, e), [() => q(t).slice(1)]), B(e, n);
				}, L = ee(() => q(t).startsWith("<")), M = (e) => {
					var n = U();
					g(() => R(n, q(t))), B(e, n);
				};
				F(G, (e) => {
					q(L) ? e(I) : e(M, -1);
				}), p(n), B(e, n);
			}), p(N), p(s), p(b);
			var P = S(b);
			I(P, () => q(c), null, (e) => {
				var t = V(), n = y(t);
				j(n, 17, () => q(J), M, (e, t, n) => {
					let G = () => q(t).count, I = () => q(t).delPending;
					var L = tt(), M = u(L);
					let O;
					var _ = u(M), h = (e) => {
						var t = V(), L = y(t), M = (e) => {
							var t = et();
							B(e, t);
						}, T = (e) => {
							ce(e, {
								onclick: () => en(n),
								children: (e, t) => {
									l();
									var n = U();
									g(() => R(n, `Extract ${G() ?? ""}`)), B(e, n);
								},
								$$slots: { default: !0 }
							});
						};
						F(L, (e) => {
							I() ? e(M) : e(T, -1);
						}), B(e, t);
					}, j = (e) => {
						var t = U("Done");
						B(e, t);
					};
					F(_, (e) => {
						G() ? e(h) : e(j, -1);
					}), p(M);
					var x = S(M), r = o(x), E = S(x), D = o(E, !0);
					p(L), g(() => {
						O = T(M, 1, "svelte-13gbaa4", null, O, { delPending: I() }), ne(r, "data-tipped", q(t).tip), te(r, q(t).style), R(D, q(t).item_name);
					}), B(e, L);
				}), B(e, t);
			}, (e, t) => {
				var n = nt(), G = u(n), I = u(G), L = o(I, !0);
				p(G), p(n), g(() => R(L, q(t).message)), B(e, n);
			}), p(A), p(k), p(n), G("change", x, ct), h(x, () => q(W), (e) => _(W, e)), G("change", E, lt), h(E, () => q(w), (e) => _(w, e)), B(e, n);
		},
		$$slots: {
			title: !0,
			default: !0
		}
	}), k();
}
t(["change"]);
// src/modules/notepad/quickExtract/mountQuickExtract.svelte.js
var W = E({ visible: !0 }), w = 0;
function n() {
	w ? W.visible = !0 : w = L(d, {
		props: W,
		target: document.body
	});
}
export { n as default };

//# sourceMappingURL=mountQuickExtract.svelte-D95BYE1G.js.map