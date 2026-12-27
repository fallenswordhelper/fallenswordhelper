import { B, Ct as m, F, G as r, H as e, I as a, L as o, M, P as c, R, S, T as d, U, V, W as t, Z, at as g, bt as _, et as v, ft as k, it as b, j, mt as u, ot as C, q, r as T, rt as E, vt as D, x, y, yt as A } from "./disclose-version-DPjHecZT.js";
import { t as O } from "./getElementById-Cbk_S2nL.js";
import { t as s } from "./interceptSubmit-D2k79xmv.js";
import { t as N } from "./layout-B0yvanw7.js";
import ee, { n as te } from "./arena-D_x47owz.js";
import "./legacy-BdRjAOoW.js";
import { t as ne } from "./addCommas-BmLUa77J.js";
import { t as re } from "./getUrlParameter-C7ZlvKsp.js";
import { t as P } from "./system-BuxcID9h.js";
import { t as ie } from "./arena-Dg5UMxYQ.js";
import { t as $ } from "./daLoadInventory-LYwftLn5.js";
import { t as I } from "./inventory-CaPIQoA5.js";
import { t as L } from "./indexAjaxData-_I1Qu9UV.js";
import { t as l } from "./profile-DJG4qtVZ.js";
import { t as z } from "./_dataAccess-B1JXdQ9J.js";
import { t as i } from "./htmlResult-Te0y0Y6F.js";
import { t as p } from "./daViewCombatSet-C_lZdzEs.js";
import { t as H } from "./retryAjax-z3uZ3mK3.js";
import { t as f } from "./all-C4W50BcX.js";
import { t as W } from "./getText-BSwwOoYz.js";
import { t as G } from "./querySelector-BqTxtTyp.js";
import { t as K } from "./querySelectorArray-DJXTmWUP.js";
import { t as w } from "./setText-BSCZj5zO.js";
import { t as J } from "./createDocument-BSjx-T-2.js";
import { ct as Y } from "./constants-DcTCECZz.js";
import { t as ae } from "./ItemImg-BE7Oin1p.js";
// src/modules/arena/arenaJoin/ArenaFlag.svelte
var oe = e("<img alt=\"Flag\"/>"), se = e("<div><div class=\"top svelte-10rozf6\"> </div> <div class=\"bottom svelte-10rozf6\"><!></div></div>");
function X(e, t) {
	let n = T(t, "title", 3, ""), r = T(t, "flag", 3, 0);
	var a = se(), o = E(a), M = g(o, !0), c = C(o, 2), S = E(c), d = (e) => {
		var t = oe();
		v((e) => y(t, "src", `${P ?? ""}ui/arena/specials_${e ?? ""}.png`), [() => ((e) => String(Number(e)))(r())]), B(e, t);
	}, V = (e) => {
		var t = U();
		v(() => R(t, r())), B(e, t);
	};
	F(S, (e) => {
		typeof r() == "boolean" ? e(d) : e(V, -1);
	}), m(c), m(a), v(() => R(M, n())), B(e, a);
}
// src/modules/arena/arenaJoin/ArenaMoves.svelte
var ce = e("<option> </option>"), le = e("<img alt=\"Move\"/>"), ue = e("<div class=\"ams svelte-18n6qy6\"><select class=\"svelte-18n6qy6\"></select></div> <div class=\"amf svelte-18n6qy6\"></div>", 1);
t(["change"]);
// src/modules/arena/arenaJoin/ArenaAttribs.svelte
var de = e("<div class=\"ajf svelte-1slddeh\"><!></div>"), et = e("<div class=\"ajf svelte-1slddeh\"><!> <!> <!> <!> <!></div> <!>", 1), tt = e("<div class=\"ajf svelte-1slddeh\"><div><p class=\"svelte-1slddeh\"> </p></div></div>");
// src/modules/app/profile/usecombatset.js
function nt(e) {
	return l({
		subcmd: "usecombatset",
		combatSetId: e
	});
}
// src/modules/_dataAccess/daUseCombatSet.js
async function rt(e) {
	let t = await L({
		cmd: "profile",
		subcmd: "managecombatset",
		submit: "Use",
		combatSetId: e
	});
	return i(t);
}
// src/modules/arena/arenaJoin/ItemImage.svelte
var h = e("<div><!></div>");
function Q(e, t) {
	let n = T(t, "class", 3, ""), r = T(t, "item", 3, 0);
	var a = h(), o = E(a), M = (e) => {
		ae(e, {
			get item() {
				return r();
			},
			t: "1"
		});
	};
	F(o, (e) => {
		r() && e(M);
	}), m(a), v(() => d(a, 1, c(n()), "svelte-16yt0xh")), B(e, a);
}
// src/modules/arena/arenaJoin/WearingGrid.svelte
var it = e("<div class=\"grid svelte-vs4nvm\"><!> <!> <!> <!> <!> <!> <!> <!> <!></div>"), 
// src/modules/arena/arenaJoin/Wearing.svelte
at = e("<option> </option>"), ot = e("<div><div class=\"innerColumnHeader svelte-drdg2\"><div class=\"flex svelte-drdg2\">Inventory <select class=\"svelte-drdg2\"></select></div></div> <!></div>");
t(["change"]);
// src/modules/arena/arenaJoin/ArenaJoin.svelte
var st = e("<!> <!>", 1);
function ct(e) {
	var t = st(), n = b(t);
	(function(e, t) {
		_(t, !0);
		let n = Number(re("pvp_id")), o = u(0), c = u(0);
		var d = V(), U = b(d);
		a(U, async function() {
			let e = await te();
			if (e.s) k(o, e.r, !0), k(c, e.r.arenas.find((e) => e.id === n), !0);
			else throw Error(e.e.message);
		}, null, (e) => {
			var t = et(), n = b(t), a = E(n);
			X(a, {
				title: "Players",
				get flag() {
					return `${q(c).players.length ?? ""} / ${q(c).max_players ?? ""}`;
				}
			});
			var d = C(a, 2);
			X(d, {
				title: "Specials",
				get flag() {
					return q(c).specials;
				}
			});
			var U = C(d, 2);
			X(U, {
				title: "Hell Forge",
				get flag() {
					return q(c).hellforge;
				}
			});
			var V = C(U, 2);
			X(V, {
				title: "Epic",
				get flag() {
					return q(c).epic;
				}
			});
			var O = C(V, 2);
			{
				let e = D(() => ne(q(c).equip_level));
				X(O, {
					title: "Max Equip Level",
					get flag() {
						return q(e);
					}
				});
			}
			m(n);
			var s = C(n, 2), N = (e) => {
				var t = de();
				(function(e, t) {
					_(t, !0);
					let n = T(t, "res", 3, 0), a = u(0), o = u(0), c = u(0), d = ({ slots: e }) => e.join() === q(a).slots.join();
					k(a, n().current_set, !0), k(c, [...n().sets.some(d) ? [] : [q(a)], ...n().sets], !0), k(o, q(c).find(d).id, !0);
					var U = ue(), V = b(U), D = E(V);
					j(D, 21, () => q(c), ({ id: e, name: t }) => e, (e, t) => {
						var n = ce(), r = g(n, !0), a = {};
						v(() => {
							R(r, q(t).name), a !== (a = q(t).id) && (n.value = (n.__value = a) ?? "");
						}), B(e, n);
					}), m(D), S(D), m(V);
					var O = C(V, 2);
					j(O, 21, () => q(a).slots, M, (e, t) => {
						var n = le();
						v(() => y(n, "src", `${P ?? ""}arena/${q(t) ? q(t) - 1 : "x"}.png`)), B(e, n);
					}), m(O), r("change", D, async function() {
						await (
						// src/modules/app/arena/usesetup.js
						function(e) {
							return ie({
								subcmd: "usesetup",
								set_id: e
							});
						})(q(o)), k(a, q(c).find(({ id: e }) => e === q(o)), !0);
					}), x(D, () => q(o), (e) => k(o, D.multiple ? Z(q(o), e) : e)), B(e, U), A();
				})(E(t), { get res() {
					return q(o);
				} }), m(t), B(e, t);
			};
			F(s, (e) => {
				q(c).specials && e(N);
			}), B(e, t);
		}, (e, t) => {
			var n = tt(), r = E(n), a = E(r), o = g(a, !0);
			m(r), m(n), v(() => R(o, q(t).message)), B(e, n);
		}), B(e, d), A();
	})(n, {}), function(e, t) {
		_(t, !0);
		let n = u(0), o = u(0), M = u(0), c = ({ a: e }) => q(n).some(({ a: t }) => t === e), d = ({ items: e }) => e.every(c), U = (e, t) => !e || !t.length ? e || [] : e.map((e) => {
			let n = t.find((t) => t.inv_id === e.a);
			return {
				...e,
				t: n?.type
			};
		}), y = (e) => K("table[width=\"300\"] b", e).slice(1).map((e) => G("td", e.parentNode.nextElementSibling.children[0]));
		async function O() {
			await function(e) {
				return z(nt, rt, e);
			}(q(M));
			let e = await H(window.location.href);
			k(n, q(o).find(({ id: e }) => e === q(M)).items, !0);
			let t = J(e), r = y(t).map((e) => W(e));
			y().forEach((e, t) => w(r[t], e));
		}
		var s = V(), N = b(s);
		a(N, async function() {
			let [e, t, r] = await f([
				$(),
				p(),
				I()
			]);
			if (e?.r && t?.r && r?.items) {
				k(n, U(e.r.equipment, r.items), !0);
				let B = t.r.find(d);
				k(M, B?.id ?? -1, !0);
				let a = t.r.map((e) => ({
					...e,
					items: U(e.items, r.items)
				}));
				k(o, [...B ? [] : [{
					id: -1,
					name: "Primary",
					items: q(n)
				}], ...a], !0);
			}
		}, null, (e) => {
			var t = ot(), a = E(t), c = E(a), d = C(E(c));
			j(d, 21, () => q(o), ({ id: e, name: t }) => e, (e, t) => {
				let n = () => q(t).id;
				var r = at(), a = g(r, !0), o = {};
				v(() => {
					r.disabled = n() === -1 && q(M) !== -1, R(a, q(t).name), o !== (o = n()) && (r.value = (r.__value = o) ?? "");
				}), B(e, r);
			}), m(d), S(d), m(c), m(a), function(e, t) {
				_(t, !0);
				let n = T(t, "equipment", 3, 0), r = (e, t) => e && e.find((e) => e.t === Y.indexOf(t));
				var a = it(), o = E(a);
				{
					let e = D(() => r(n(), "Gloves"));
					Q(o, {
						class: "med",
						get item() {
							return q(e);
						}
					});
				}
				var M = C(o, 2);
				{
					let e = D(() => r(n(), "Helmet"));
					Q(M, {
						class: "med",
						get item() {
							return q(e);
						}
					});
				}
				var c = C(M, 2);
				{
					let e = D(() => r(n(), "Amulet"));
					Q(c, {
						class: "sml",
						get item() {
							return q(e);
						}
					});
				}
				var R = C(c, 2);
				{
					let e = D(() => r(n(), "Weapon"));
					Q(R, {
						class: "lrg",
						get item() {
							return q(e);
						}
					});
				}
				var S = C(R, 2);
				{
					let e = D(() => r(n(), "Armor"));
					Q(S, {
						class: "lrg",
						get item() {
							return q(e);
						}
					});
				}
				var d = C(S, 2);
				{
					let e = D(() => r(n(), "Shield"));
					Q(d, {
						class: "lrg",
						get item() {
							return q(e);
						}
					});
				}
				var U = C(d, 2);
				{
					let e = D(() => r(n(), "Ring"));
					Q(U, {
						class: "sml",
						get item() {
							return q(e);
						}
					});
				}
				var V = C(U, 2);
				{
					let e = D(() => r(n(), "Boots"));
					Q(V, {
						class: "med",
						get item() {
							return q(e);
						}
					});
				}
				var Z = C(V, 2);
				{
					let e = D(() => r(n(), "Rune"));
					Q(Z, {
						class: "sml",
						get item() {
							return q(e);
						}
					});
				}
				m(a), B(e, a), A();
			}(C(a, 2), { get equipment() {
				return q(n);
			} }), m(t), r("change", d, O), x(d, () => q(M), (e) => k(M, d.multiple ? Z(q(M), e) : e)), B(e, t);
		}), B(e, s), A();
	}(C(n, 2), {}), B(e, t);
}
function n() {
	N() && (O("arenaTypeTabs") ? ee() : (s(), o(ct, { target: N() })));
}
export { n as default };

//# sourceMappingURL=arenaJoin-D6CZcxZ8.js.map