import { $ as e, B as t, F as n, G as r, H as i, I as a, L as o, M as s, P as c, R as l, S as u, St as d, T as f, U as p, V as m, W as h, _t as g, at as _, dt as v, gt as y, it as b, j as x, nt as S, pt as C, q as w, r as T, rt as E, vt as D, x as O, y as k } from "./disclose-version-VpsR00ry.js";
import { t as A } from "./getElementById-Cbk_S2nL.js";
import { t as j } from "./interceptSubmit-CS7vQUOT.js";
import { t as M } from "./layout-DMxM2dzA.js";
import ee, { n as te } from "./arena-BHyxacSj.js";
import "./calfSystem-D7CokTde.js";
import { t as ne } from "./addCommas-BmLUa77J.js";
import { t as re } from "./getUrlParameter-B_W3RTHs.js";
import { t as N } from "./system-BuxcID9h.js";
import { t as P } from "./arena-CDSAfVoC.js";
import { t as F } from "./daLoadInventory-CnbiQAYU.js";
import { t as I } from "./inventory-C3dTNSdC.js";
import { t as L } from "./indexAjaxData-1q3hX08j.js";
import { t as R } from "./profile-C13tzY3D.js";
import { t as z } from "./_dataAccess-B1JXdQ9J.js";
import { t as B } from "./htmlResult-Pvfbk9kz.js";
import { t as V } from "./daViewCombatSet-CmECWGl0.js";
import { t as H } from "./retryAjax-BDDIkWhO.js";
import { t as U } from "./all-C4W50BcX.js";
import { t as W } from "./getText-BSwwOoYz.js";
import { t as G } from "./querySelector-BqTxtTyp.js";
import { t as K } from "./querySelectorArray-DpCExRwK.js";
import { t as q } from "./setText-BSCZj5zO.js";
import { t as J } from "./createDocument-BSjx-T-2.js";
import { ct as Y } from "./constants-U9rLdBPe.js";
import { t as X } from "./ItemImg-Cn8NfadB.js";
// src/modules/arena/arenaJoin/ArenaFlag.svelte
var ie = i("<img alt=\"Flag\"/>"), ae = i("<div><div class=\"top svelte-10rozf6\"> </div> <div class=\"bottom svelte-10rozf6\"><!></div></div>");
function Z(r, i) {
	let a = T(i, "title", 3, ""), o = T(i, "flag", 3, 0), s = (e) => String(Number(e));
	var c = ae(), u = S(c), f = b(u, !0), m = _(u, 2), h = S(m), g = (n) => {
		var r = ie();
		e((e) => k(r, "src", `${N ?? ""}ui/arena/specials_${e ?? ""}.png`), [() => s(o())]), t(n, r);
	}, v = (n) => {
		var r = p();
		e(() => l(r, o())), t(n, r);
	};
	n(h, (e) => {
		typeof o() == "boolean" ? e(g) : e(v, -1);
	}), d(m), d(c), e(() => l(f, a())), t(r, c);
}
// src/modules/app/arena/usesetup.js
function oe(e) {
	return P({
		subcmd: "usesetup",
		set_id: e
	});
}
// src/modules/arena/arenaJoin/ArenaMoves.svelte
var se = i("<option> </option>"), ce = i("<img alt=\"Move\"/>"), le = i("<div class=\"ams svelte-18n6qy6\"><select class=\"svelte-18n6qy6\"></select></div> <div class=\"amf svelte-18n6qy6\"></div>", 1);
function ue(n, i) {
	D(i, !0);
	let a = T(i, "res", 3, 0), o = C(0), c = C(0), f = C(0), p = ({ slots: e }) => e.join() === w(o).slots.join();
	(function() {
		v(o, a().current_set, !0), v(f, [...a().sets.some(p) ? [] : [w(o)], ...a().sets], !0), v(c, w(f).find(p).id, !0);
	})();
	async function m() {
		await oe(w(c)), v(o, w(f).find(({ id: e }) => e === w(c)), !0);
	}
	var h = le(), y = E(h), A = S(y);
	x(A, 21, () => w(f), ({ id: e, name: t }) => e, (n, r) => {
		let i = () => w(r).id, a = () => w(r).name;
		var o = se(), s = b(o, !0), c = {};
		e(() => {
			l(s, a()), c !== (c = i()) && (o.value = (o.__value = c) ?? "");
		}), t(n, o);
	}), d(A), u(A), d(y);
	var j = _(y, 2);
	x(j, 21, () => w(o).slots, s, (n, r) => {
		var i = ce();
		e(() => k(i, "src", `${N ?? ""}arena/${w(r) ? w(r) - 1 : "x"}.png`)), t(n, i);
	}), d(j), r("change", A, m), O(A, () => w(c), (e) => v(c, e)), t(n, h), g();
}
h(["change"]);
// src/modules/arena/arenaJoin/ArenaAttribs.svelte
var de = i("<div class=\"ajf svelte-1slddeh\"><!></div>"), fe = i("<div class=\"ajf svelte-1slddeh\"><!> <!> <!> <!> <!></div> <!>", 1), pe = i("<div class=\"ajf svelte-1slddeh\"><div><p class=\"svelte-1slddeh\"> </p></div></div>");
function me(r, i) {
	D(i, !0);
	let o = Number(re("pvp_id")), s = C(0), c = C(0), u = (e) => e.arenas.find((e) => e.id === o);
	async function f() {
		let e = await te();
		if (e.s) v(s, e.r, !0), v(c, u(e.r), !0);
		else throw Error(e.e.message);
	}
	var p = m(), h = E(p);
	a(h, f, null, (e) => {
		var r = fe(), i = E(r), a = S(i);
		Z(a, {
			title: "Players",
			get flag() {
				return `${w(c).players.length ?? ""} / ${w(c).max_players ?? ""}`;
			}
		});
		var o = _(a, 2);
		Z(o, {
			title: "Specials",
			get flag() {
				return w(c).specials;
			}
		});
		var l = _(o, 2);
		Z(l, {
			title: "Hell Forge",
			get flag() {
				return w(c).hellforge;
			}
		});
		var u = _(l, 2);
		Z(u, {
			title: "Epic",
			get flag() {
				return w(c).epic;
			}
		});
		var f = _(u, 2);
		{
			let e = y(() => ne(w(c).equip_level));
			Z(f, {
				title: "Max Equip Level",
				get flag() {
					return w(e);
				}
			});
		}
		d(i);
		var p = _(i, 2), m = (e) => {
			var n = de();
			ue(S(n), { get res() {
				return w(s);
			} }), d(n), t(e, n);
		};
		n(p, (e) => {
			w(c).specials && e(m);
		}), t(e, r);
	}, (n, r) => {
		var i = pe(), a = S(i), o = S(a), s = b(o, !0);
		d(a), d(i), e(() => l(s, w(r).message)), t(n, i);
	}), t(r, p), g();
}
// src/modules/app/profile/usecombatset.js
function he(e) {
	return R({
		subcmd: "usecombatset",
		combatSetId: e
	});
}
// src/modules/_dataAccess/daUseCombatSet.js
async function ge(e) {
	let t = await L({
		cmd: "profile",
		subcmd: "managecombatset",
		submit: "Use",
		combatSetId: e
	});
	return B(t);
}
function _e(e) {
	return z(he, ge, e);
}
// src/modules/arena/arenaJoin/ItemImage.svelte
var ve = i("<div><!></div>");
function Q(r, i) {
	let a = T(i, "class", 3, ""), o = T(i, "item", 3, 0);
	var s = ve(), l = S(s), u = (e) => {
		X(e, {
			get item() {
				return o();
			},
			t: "1"
		});
	};
	n(l, (e) => {
		o() && e(u);
	}), d(s), e(() => f(s, 1, c(a()), "svelte-16yt0xh")), t(r, s);
}
// src/modules/arena/arenaJoin/WearingGrid.svelte
var ye = i("<div class=\"grid svelte-vs4nvm\"><!> <!> <!> <!> <!> <!> <!> <!> <!></div>");
function be(e, n) {
	D(n, !0);
	let r = T(n, "equipment", 3, 0), i = (e, t) => e && e.find((e) => e.t === Y.indexOf(t));
	var a = ye(), o = S(a);
	{
		let e = y(() => i(r(), "Gloves"));
		Q(o, {
			class: "med",
			get item() {
				return w(e);
			}
		});
	}
	var s = _(o, 2);
	{
		let e = y(() => i(r(), "Helmet"));
		Q(s, {
			class: "med",
			get item() {
				return w(e);
			}
		});
	}
	var c = _(s, 2);
	{
		let e = y(() => i(r(), "Amulet"));
		Q(c, {
			class: "sml",
			get item() {
				return w(e);
			}
		});
	}
	var l = _(c, 2);
	{
		let e = y(() => i(r(), "Weapon"));
		Q(l, {
			class: "lrg",
			get item() {
				return w(e);
			}
		});
	}
	var u = _(l, 2);
	{
		let e = y(() => i(r(), "Armor"));
		Q(u, {
			class: "lrg",
			get item() {
				return w(e);
			}
		});
	}
	var f = _(u, 2);
	{
		let e = y(() => i(r(), "Shield"));
		Q(f, {
			class: "lrg",
			get item() {
				return w(e);
			}
		});
	}
	var p = _(f, 2);
	{
		let e = y(() => i(r(), "Ring"));
		Q(p, {
			class: "sml",
			get item() {
				return w(e);
			}
		});
	}
	var m = _(p, 2);
	{
		let e = y(() => i(r(), "Boots"));
		Q(m, {
			class: "med",
			get item() {
				return w(e);
			}
		});
	}
	var h = _(m, 2);
	{
		let e = y(() => i(r(), "Rune"));
		Q(h, {
			class: "sml",
			get item() {
				return w(e);
			}
		});
	}
	d(a), t(e, a), g();
}
// src/modules/arena/arenaJoin/Wearing.svelte
var $ = i("<option> </option>"), xe = i("<div><div class=\"innerColumnHeader svelte-drdg2\"><div class=\"flex svelte-drdg2\">Inventory <select class=\"svelte-drdg2\"></select></div></div> <!></div>");
function Se(n, i) {
	D(i, !0);
	let o = C(0), s = C(0), c = C(0), f = ({ a: e }) => w(o).some(({ a: t }) => t === e), p = ({ items: e }) => e.every(f), h = (e, t) => !e || !t.length ? e || [] : e.map((e) => {
		let n = t.find((t) => t.inv_id === e.a);
		return {
			...e,
			t: n?.type
		};
	});
	async function y() {
		let [e, t, n] = await U([
			F(),
			V(),
			I()
		]);
		if (e?.r && t?.r && n?.items) {
			v(o, h(e.r.equipment, n.items), !0);
			let r = t.r.find(p);
			v(c, r?.id ?? -1, !0);
			let i = t.r.map((e) => ({
				...e,
				items: h(e.items, n.items)
			}));
			v(s, [...r ? [] : [{
				id: -1,
				name: "Primary",
				items: w(o)
			}], ...i], !0);
		}
	}
	let T = (e) => K("table[width=\"300\"] b", e).slice(1).map((e) => G("td", e.parentNode.nextElementSibling.children[0]));
	async function k() {
		await _e(w(c));
		let e = await H(window.location.href);
		v(o, w(s).find(({ id: e }) => e === w(c)).items, !0);
		let t = J(e), n = T(t).map((e) => W(e));
		T().forEach((e, t) => q(n[t], e));
	}
	var A = m(), j = E(A);
	a(j, y, null, (n) => {
		var i = xe(), a = S(i), f = S(a), p = _(S(f));
		x(p, 21, () => w(s), ({ id: e, name: t }) => e, (n, r) => {
			let i = () => w(r).id, a = () => w(r).name;
			var o = $(), s = b(o, !0), u = {};
			e(() => {
				o.disabled = i() === -1 && w(c) !== -1, l(s, a()), u !== (u = i()) && (o.value = (o.__value = u) ?? "");
			}), t(n, o);
		}), d(p), u(p), d(f), d(a), be(_(a, 2), { get equipment() {
			return w(o);
		} }), d(i), r("change", p, k), O(p, () => w(c), (e) => v(c, e)), t(n, i);
	}), t(n, A), g();
}
h(["change"]);
// src/modules/arena/arenaJoin/ArenaJoin.svelte
var Ce = i("<!> <!>", 1);
function we(e) {
	var n = Ce(), r = E(n);
	me(r, {}), Se(_(r, 2), {}), t(e, n);
}
// src/modules/arena/arenaJoin/arenaJoin.js
function Te() {
	return o(we, { target: M() });
}
function Ee() {
	M() && (A("arenaTypeTabs") ? ee() : (j(), Te()));
}
export { Ee as default };

//# sourceMappingURL=arenaJoin-CEKcNomf.js.map