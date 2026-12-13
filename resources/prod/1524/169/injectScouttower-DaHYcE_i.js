import { t as e } from "./sendEvent-PavwS0SR.js";
import { t } from "./dataRows-g305asML.js";
import { t as n } from "./getElementsByTagName-BF7GXjp1.js";
import { t as r } from "./getText-BSwwOoYz.js";
import { t as i } from "./insertHtmlBeforeEnd-Dmkf6cti.js";
import { t as a } from "./jQueryNotPresent-BrToAlml.js";
import { t as o } from "./onclick-DS2SxB93.js";
import { t as s } from "./querySelector-BqTxtTyp.js";
import { n as c, r as l, t as u } from "./getTitanString-D1PN7ykj.js";
import { t as d } from "./ufsgMonsterLink-jnG-a3Ut.js";
import { t as f } from "./setInnerHtml-0rYBKvhK.js";
import { K as p, nt as m } from "./constants-U9rLdBPe.js";
import { t as h } from "./layout-DMxM2dzA.js";
import { t as ee } from "./getUrlParameter-B_W3RTHs.js";
import { t as g } from "./arrayFrom-BvkfFEPq.js";
import { t as _ } from "./containsText-BLnQuYL9.js";
import { t as v } from "./getPlayerId-BAXGBRsp.js";
import { t as y } from "./hasClass-BvYrBVp7.js";
import { t as b } from "./openQuickBuffById-B0n-Bt1M.js";
import { t as x } from "./roundToString-C-QPBinC.js";
import { $ as S, B as C, F as te, G as w, H as T, I as ne, L as E, M as re, R as D, St as O, Tt as k, U as A, W as j, _t as ie, at as M, dt as N, gt as P, h as F, it as I, j as L, nt as R, ot as ae, pt as z, q as B, rt as V, v as H, vt as U, xt as W, yt as G } from "./disclose-version-VpsR00ry.js";
import { t as K } from "./entries-CziJT7Xb.js";
import { t as q } from "./fromEntries-COvL1suy.js";
import { t as J } from "./uniq-Si6ZvuQD.js";
import { n as Y } from "./now-DlWxc2Pp.js";
import { n as X, r as Z } from "./idb-Ddf5VgTI.js";
import { t as Q } from "./parseDateAsTimestamp-CzH3MU4G.js";
import { t as oe } from "./alpha-ObMb3P1S.js";
import { t as se } from "./closestTable-BiLdpL7B.js";
import { t as ce } from "./LinkBtnBracketed-maQKcmxO.js";
import { t as le } from "./toggleForce-B7-BCbhX.js";
// src/modules/common/getTitle.js
function $(e) {
	return e.getAttribute("oldtitle") || e.getAttribute("title");
}
// src/modules/guild/scoutTower/injectScouttowerBuffLinks.js
function ue(t) {
	t.previousElementSibling && (e("scout tower", "buffIndividual"), b(v(t.previousElementSibling.href)));
}
var de = (e) => v(e.cells[0].children[0].href);
function fe(n) {
	let r = n.parentNode.parentNode.parentNode.parentNode, i = t(r, 3, 0).map(de).join();
	e("scout tower", "buffAll"), b(i);
}
function pe(e) {
	let { target: t } = e;
	_("[b]", t) && ue(t), _("all", t) && fe(t);
}
function me(e) {
	y("fshBl", e.target) && pe(e);
}
function he(e) {
	i(e.cells[0], " <button class=\"fshBl fshXSmall\">[b]</button>");
}
function ge(e) {
	t(e, 3, 0).forEach(he), i(e.rows[0].cells[0], " <button class=\"fshBl fshXSmall\">all</button>");
}
function _e(e, t) {
	return e.rows.length > 1 && t > 1;
}
function ve(e) {
	g(e).filter(_e).forEach(ge), o(e[1], me);
}
function ye(e) {
	e.length > 2 && ve(e);
}
// src/modules/guild/scoutTower/killsSummary.js
function be(e, t, n) {
	return `<br><span class="fshBlue"> (${x(c(n - t, e), 2)}% Current <br>${x(e * 100 / n, 2)}% Total<br>${u(e, n, t)})`;
}
function xe(e) {
	let t = e.hp.split("/");
	i(e.tr.cells[3], be(Number(r(e.tr.cells[3])), Number(t[0]), Number(t[1])));
}
function Se(e) {
	e.active && xe(e);
}
// src/modules/guild/scoutTower/Cooldown.svelte
var Ce = T("<tr><td class=\"svelte-2mevpu\"> </td><td class=\"cd svelte-2mevpu\"> </td><td class=\"svelte-2mevpu\"> </td></tr>"), we = T("<table class=\"svelte-2mevpu\"><tbody><tr><td class=\"header svelte-2mevpu\">Titan</td><td class=\"header svelte-2mevpu\">Cooldown</td><td class=\"header svelte-2mevpu\">Visible</td></tr><!></tbody></table>");
function Te(e, t) {
	U(t, !0);
	let n = ([, e]) => e.coolTime > Y(), r = ([, e], [, t]) => e.coolTime - t.coolTime, i = () => K(t.theTitans).filter(n).sort(r);
	var a = we(), o = R(a), s = M(R(o));
	L(s, 17, i, ([e, t]) => e, (e, t) => {
		var n = P(() => k(B(t), 2));
		let r = () => B(n)[0], i = () => B(n)[1];
		var a = Ce(), o = R(a), s = I(o, !0), c = M(o), l = I(c, !0), u = M(c), d = I(u, !0);
		O(a), S(() => {
			D(s, r()), D(l, i().cooldownText), D(d, i().seen);
		}), C(e, a);
	}), O(o), O(a), C(e, a), ie();
}
// src/modules/guild/scoutTower/TitanFilter.svelte
var Ee = T("<tr><td class=\"header svelte-rzcaop\" colspan=\"3\"></td></tr> <tr><td colspan=\"3\" class=\"svelte-rzcaop\"><label class=\"svelte-rzcaop\"><input type=\"checkbox\"/> Securable</label></td></tr>", 1), De = T("<label class=\"titan-label svelte-rzcaop\"><input type=\"checkbox\"/> </label>"), Oe = T("<div id=\"titan-list\" class=\"svelte-rzcaop\"></div> <div class=\"svelte-rzcaop\"><!> <!></div>", 1), ke = T("<table class=\"svelte-rzcaop\"><tbody><!><tr><td class=\"header svelte-rzcaop\" colspan=\"3\"></td></tr><tr><td colspan=\"3\" class=\"svelte-rzcaop\"><!></td></tr><tr><td class=\"header svelte-rzcaop\" colspan=\"3\"></td></tr></tbody></table>");
function Ae(t, n) {
	U(n, !0);
	let r = "fsh_titanFilter", i = z(!1), a = z(ae([])), o = ([e], [t]) => oe(e, t), s = () => X(r), c = () => Z(r, {
		securable: G(B(i)),
		titans: G(B(a))
	}), u = ({ titanName: e }) => B(a).find(([t]) => t === e)[1], d = () => K({
		...q(K(n.theTitans).map(([e]) => [e, !0])),
		...q(B(a).map(([e, t]) => [l(e), t]))
	}).sort(o), f = (e) => e.securable || !B(i);
	function p(e) {
		return u(e) && f(e);
	}
	function m([e, t]) {
		let n = g(se(e.tr).rows), r = e.tr.rowIndex;
		n.slice(r, r + 6).forEach((e) => le(e, !t)), e.visible = t;
	}
	function h() {
		n.titanRows.map((e) => [e, p(e)]).filter(([e, t]) => e.visible !== t).forEach(m);
	}
	async function _() {
		let e = await s();
		e && (N(i, e.securable, !0), N(a, e.titans, !0)), N(a, d(), !0), h();
	}
	function v() {
		c(), h();
	}
	function y() {
		e("TitanFilter", "toggleSecurable"), v();
	}
	function b() {
		e("TitanFilter", "toggleTitan"), v();
	}
	function x() {
		e("TitanFilter", "selectAll"), N(a, B(a).map(([e]) => [e, !0]), !0), v();
	}
	function T() {
		e("TitanFilter", "selectNone"), N(a, B(a).map(([e]) => [e, !1]), !0), v();
	}
	var E = ke(), j = R(E), I = R(j), J = (e) => {
		var t = Ee(), n = M(V(t), 2), r = R(n), a = R(r), o = R(a);
		H(o), W(), O(a), O(r), O(n), w("change", o, y), F(o, () => B(i), (e) => N(i, e)), C(e, t);
	}, Y = P(() => ee("tab") !== "completed");
	te(I, (e) => {
		B(Y) && e(J);
	});
	var Q = M(I, 2), $ = R(Q), ue = R($);
	ne(ue, _, null, (e) => {
		var t = Oe(), n = V(t);
		L(n, 21, () => B(a), re, (e, t, n) => {
			var r = P(() => k(B(t), 1));
			let i = () => B(r)[0];
			var o = De(), s = R(o);
			H(s);
			var c = M(s);
			O(o), S(() => D(c, ` ${i() ?? ""}`)), w("change", s, b), F(s, () => B(a)[n][1], (e) => B(a)[n][1] = e), C(e, o);
		}), O(n);
		var r = M(n, 2), i = R(r);
		ce(i, {
			onclick: x,
			children: (e, t) => {
				W();
				var n = A("Select All");
				C(e, n);
			},
			$$slots: { default: !0 }
		});
		var o = M(i, 2);
		ce(o, {
			onclick: T,
			children: (e, t) => {
				W();
				var n = A("Select None");
				C(e, n);
			},
			$$slots: { default: !0 }
		}), O(r), C(e, t);
	}), O($), O(Q), W(), O(j), O(E), C(t, E), ie();
}
j(["change"]);
// src/modules/guild/scoutTower/TitanTracker.svelte
var je = T("<tr><td colspan=\"3\"><!> <!></td></tr>");
function Me(e, t) {
	var n = je(), r = R(n), i = R(r);
	Te(i, { get theTitans() {
		return t.theTitans;
	} }), Ae(M(i, 2), {
		get theTitans() {
			return t.theTitans;
		},
		get titanRows() {
			return t.titanRows;
		}
	}), O(r), O(n), C(e, n);
}
// src/modules/guild/scoutTower/titanTracker.js
function Ne(e, t, n) {
	return E(Me, {
		anchor: e.rows[5],
		props: {
			theTitans: t,
			titanRows: n
		},
		target: e.children[0]
	});
}
var Pe = (e) => e?.includes("until") ? Q(e.replace("Cooldown until: ", "")) : 0;
function Fe(e) {
	let t = r(e.nextElementSibling.cells[0]);
	return t.startsWith("Cooldown until: ") || (t = r(e.cells[4])), {
		cooldownText: t,
		coolTime: Pe(t),
		seen: "yes"
	};
}
var Ie = ({ titanName: e, tr: t }) => [e, Fe(t)];
function Le(e, t) {
	return q(K(e).map(([e, t]) => [l(e), t]).filter(([e]) => !t[e]).filter(([, e]) => e.coolTime > Y()).map(([e, t]) => [e, {
		...t,
		seen: "no"
	}]));
}
function Re(e, t) {
	let n = q(J(t, "titanName").map(Ie));
	return {
		...n,
		...e && Le(e, n)
	};
}
async function ze(e, t) {
	let n = Re(await X("fsh_titans"), t);
	e[0].rows.length > 5 && Ne(e[0], n, t), Z("fsh_titans", n);
}
// src/modules/guild/scoutTower/injectScouttower.js
function Be(e) {
	let [t] = e.tr.cells[0].children;
	d("scoutTower", t);
}
function Ve(t) {
	t.target.tagName === "A" && e("scoutTower", "realmLink");
}
function He(e) {
	let [, t] = e.tr.cells, n = r(t);
	f(`<a href="${m}realms&search_name=${n}" target="_blank">${n}</a>`, t), o(t, Ve);
}
function Ue(e) {
	i(e.tr.cells[0], e.titanName);
}
function We(e) {
	Be(e), Ue(e);
}
function Ge(e) {
	Se(e), We(e), He(e);
}
function Ke(e) {
	return $(s("img", e));
}
var qe = (e) => ({
	guildKills: Number(r(e.cells[3])),
	hp: "-",
	titanName: l(Ke(e)),
	tr: e,
	visible: !0
}), Je = (e) => ({
	guildKills: Number(r(e.cells[3])),
	hp: r(e.cells[2]),
	titanName: l(Ke(e)),
	tr: e,
	visible: !0
}), Ye = (e) => ({
	...e,
	active: !e.hp.includes("-"),
	titanHp: e.hp.split("/").map(Number)
}), Xe = (e) => ({
	...e,
	securable: e.active && Math.ceil(e.titanHp[1] / 2 + 1) - e.guildKills <= e.titanHp[0]
}), Ze = (e) => t(e[1], 4, 0)?.map(Je).map(Ye).map(Xe), Qe = (e) => t(e[1], 5, 0)?.map(qe).map(Ye).map(Xe);
function $e() {
	if (a()) return;
	let e = n(p, h());
	if (!e?.length) return;
	ye(e);
	let t = ee("tab") === "completed" ? Qe(e) : Ze(e);
	t && (t.forEach(Ge), ze(e, t));
}
export { $e as default };

//# sourceMappingURL=injectScouttower-DaHYcE_i.js.map