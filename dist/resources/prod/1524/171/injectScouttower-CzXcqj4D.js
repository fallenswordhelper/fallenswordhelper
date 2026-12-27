import { t as D } from "./sendEvent-BICvaXZw.js";
import { t as M } from "./dataRows-Qd_FgmRu.js";
import { t as er } from "./getElementsByTagName-BF7GXjp1.js";
import { t as r } from "./getText-BSwwOoYz.js";
import { t as i } from "./insertHtmlBeforeEnd-gTIzfWJW.js";
import { t as a } from "./jQueryNotPresent-BYxVr5cR.js";
import { t as o } from "./onclick-CPLOaS-S.js";
import { t as s } from "./querySelector-BqTxtTyp.js";
import { n as c, r as l, t as u } from "./getTitanString-D1PN7ykj.js";
import { t as d } from "./ufsgMonsterLink-DNsZZrVv.js";
import { t as ee } from "./setInnerHtml-0rYBKvhK.js";
import { K, nt as p } from "./constants-DcTCECZz.js";
import { t as m } from "./layout-B0yvanw7.js";
import { t as k } from "./getUrlParameter-C7ZlvKsp.js";
import { t as g } from "./clone-Ce68N2nC.js";
import { t as _ } from "./arrayFrom-BvkfFEPq.js";
import { t as E } from "./containsText-CUHBdO8H.js";
import { t as y } from "./getPlayerId-DGzWwn3H.js";
import { t as b } from "./hasClass-BvYrBVp7.js";
import { t as x } from "./openQuickBuffById-D1dXkFGG.js";
import { t as S } from "./roundToString-fkTqr-YU.js";
import { At as C, B, Ct as T, F as te, G, H as e, I as ne, L, M as re, R, St as A, U, W as t, _t as N, at as P, bt as F, et as I, ft as O, h, it as z, j, mt as V, ot as H, q, rt as W, st, v, vt as ae, yt as f } from "./disclose-version-DPjHecZT.js";
import { t as w } from "./entries-CziJT7Xb.js";
import { t as J } from "./fromEntries-PBgnAI6i.js";
import { t as oe } from "./uniq-CsJ5tKin.js";
import { n as Y } from "./now-DlWxc2Pp.js";
import { n as X, r as Z } from "./idb-CURuRLpJ.js";
import { t as se } from "./parseDateAsTimestamp-DNAvK7qf.js";
import { t as ce } from "./alpha-BBbaDYOy.js";
import { t as le } from "./closestTable-_21sCY9o.js";
import { t as Q } from "./LinkBtnBracketed-DDPphSnf.js";
import { t as ue } from "./toggleForce-B7-BCbhX.js";
var de = (e) => y(e.cells[0].children[0].href);
function et(e) {
	b("fshBl", e.target) && function(e) {
		let { target: t } = e;
		E("[b]", t) && (
		// src/modules/guild/scoutTower/injectScouttowerBuffLinks.js
		function(e) {
			e.previousElementSibling && (D("scout tower", "buffIndividual"), x(y(e.previousElementSibling.href)));
		})(t), E("all", t) && function(e) {
			let t = e.parentNode.parentNode.parentNode.parentNode, n = M(t, 3, 0).map(de).join();
			D("scout tower", "buffAll"), x(n);
		}(t);
	}(e);
}
function tt(e) {
	i(e.cells[0], " <button class=\"fshBl fshXSmall\">[b]</button>");
}
function nt(e) {
	M(e, 3, 0).forEach(tt), i(e.rows[0].cells[0], " <button class=\"fshBl fshXSmall\">all</button>");
}
function rt(e, t) {
	return e.rows.length > 1 && t > 1;
}
// src/modules/guild/scoutTower/Cooldown.svelte
var it = e("<tr><td class=\"svelte-2mevpu\"> </td><td class=\"cd svelte-2mevpu\"> </td><td class=\"svelte-2mevpu\"> </td></tr>"), at = e("<table class=\"svelte-2mevpu\"><tbody><tr><td class=\"header svelte-2mevpu\">Titan</td><td class=\"header svelte-2mevpu\">Cooldown</td><td class=\"header svelte-2mevpu\">Visible</td></tr><!></tbody></table>"), 
// src/modules/guild/scoutTower/TitanFilter.svelte
ot = e("<tr><td class=\"header svelte-rzcaop\" colspan=\"3\"></td></tr> <tr><td colspan=\"3\" class=\"svelte-rzcaop\"><label class=\"svelte-rzcaop\"><input type=\"checkbox\"/> Securable</label></td></tr>", 1), ie = e("<label class=\"titan-label svelte-rzcaop\"><input type=\"checkbox\"/> </label>"), ct = e("<div id=\"titan-list\" class=\"svelte-rzcaop\"></div> <div class=\"svelte-rzcaop\"><!> <!></div>", 1), lt = e("<table class=\"svelte-rzcaop\"><tbody><!><tr><td class=\"header svelte-rzcaop\" colspan=\"3\"></td></tr><tr><td colspan=\"3\" class=\"svelte-rzcaop\"><!></td></tr><tr><td class=\"header svelte-rzcaop\" colspan=\"3\"></td></tr></tbody></table>");
t(["change"]);
// src/modules/guild/scoutTower/TitanTracker.svelte
var ut = e("<tr><td colspan=\"3\"><!> <!></td></tr>");
function dt(e, t) {
	var n = ut(), r = W(n), i = W(r);
	(function(e, t) {
		F(t, !0);
		let n = ([, e]) => e.coolTime > Y(), r = ([, e], [, t]) => e.coolTime - t.coolTime, i = () => w(t.theTitans).filter(n).sort(r);
		var a = at(), o = W(a), s = H(W(o));
		j(s, 17, i, ([e, t]) => e, (e, t) => {
			let n = N(() => C(q(t), 2)), r = () => q(n)[1];
			var i = it(), a = W(i), o = P(a, !0), s = H(a), c = P(s, !0), l = H(s), u = P(l, !0);
			T(i), I(() => {
				R(o, q(n)[0]), R(c, r().cooldownText), R(u, r().seen);
			}), B(e, i);
		}), T(o), T(a), B(e, a), f();
	})(i, { get theTitans() {
		return t.theTitans;
	} }), function(e, t) {
		F(t, !0);
		let n = "fsh_titanFilter", r = V(!1), i = V(st([])), a = ([e], [t]) => ce(e, t), o = ({ titanName: e }) => q(i).find(([t]) => t === e)[1];
		function s([e, t]) {
			let n = _(le(e.tr).rows), r = e.tr.rowIndex;
			n.slice(r, r + 6).forEach((e) => ue(e, !t)), e.visible = t;
		}
		function c() {
			t.titanRows.map((e) => [e, o(e) && (e.securable || !q(r))]).filter(([e, t]) => e.visible !== t).forEach(s);
		}
		function u() {
			Z(n, {
				securable: g(q(r)),
				titans: g(q(i))
			}), c();
		}
		function d() {
			D("TitanFilter", "toggleSecurable"), u();
		}
		function ee() {
			D("TitanFilter", "toggleTitan"), u();
		}
		function K() {
			D("TitanFilter", "selectAll"), O(i, q(i).map(([e]) => [e, !0]), !0), u();
		}
		function p() {
			D("TitanFilter", "selectNone"), O(i, q(i).map(([e]) => [e, !1]), !0), u();
		}
		var m = lt(), E = W(m), y = W(E), b = (e) => {
			var t = ot(), n = H(z(t), 2), i = W(n), a = W(i), o = W(a);
			v(o), A(), T(a), T(i), T(n), G("change", o, d), h(o, () => q(r), (e) => O(r, e)), B(e, t);
		}, x = ae(() => k("tab") !== "completed");
		te(y, (e) => {
			q(x) && e(b);
		});
		var S = H(y, 2), L = W(S), M = W(L);
		ne(M, async function() {
			let e = await X(n);
			e && (O(r, e.securable, !0), O(i, e.titans, !0)), O(i, w({
				...J(w(t.theTitans).map(([e]) => [e, !0])),
				...J(q(i).map(([e, t]) => [l(e), t]))
			}).sort(a), !0), c();
		}, null, (e) => {
			var t = ct(), n = z(t);
			j(n, 21, () => q(i), re, (e, t, n) => {
				let r = N(() => C(q(t), 1));
				var a = ie(), o = W(a);
				v(o);
				var s = H(o);
				T(a), I(() => R(s, ` ${q(r)[0] ?? ""}`)), G("change", o, ee), h(o, () => q(i)[n][1], (e) => q(i)[n][1] = e), B(e, a);
			}), T(n);
			var r = H(n, 2), a = W(r);
			Q(a, {
				onclick: K,
				children: (e, t) => {
					A();
					var n = U("Select All");
					B(e, n);
				},
				$$slots: { default: !0 }
			});
			var o = H(a, 2);
			Q(o, {
				onclick: p,
				children: (e, t) => {
					A();
					var n = U("Select None");
					B(e, n);
				},
				$$slots: { default: !0 }
			}), T(r), B(e, t);
		}), T(L), T(S), A(), T(E), T(m), B(e, m), f();
	}(H(i, 2), {
		get theTitans() {
			return t.theTitans;
		},
		get titanRows() {
			return t.titanRows;
		}
	}), T(r), T(n), B(e, n);
}
var en = (e) => e?.includes("until") ? se(e.replace("Cooldown until: ", "")) : 0, tn = ({ titanName: e, tr: t }) => {
	var n;
	return [e, ((n = r(t.nextElementSibling.cells[0])).startsWith("Cooldown until: ") || (n = r(t.cells[4])), {
		cooldownText: n,
		coolTime: en(n),
		seen: "yes"
	})];
};
async function nn(e, t) {
	let n = function(e, t) {
		let n = J(oe(t, "titanName").map(tn));
		return {
			...n,
			...e && function(e, t) {
				return J(w(e).map(([e, t]) => [l(e), t]).filter(([e]) => !t[e]).filter(([, e]) => e.coolTime > Y()).map(([e, t]) => [e, {
					...t,
					seen: "no"
				}]));
			}(e, n)
		};
	}(await X("fsh_titans"), t);
	e[0].rows.length > 5 && (
	// src/modules/guild/scoutTower/titanTracker.js
	function(e, t, n) {
		return L(dt, {
			anchor: e.rows[5],
			props: {
				theTitans: t,
				titanRows: n
			},
			target: e.children[0]
		});
	})(e[0], n, t), Z("fsh_titans", n);
}
function rn(e) {
	e.target.tagName === "A" && D("scoutTower", "realmLink");
}
function an(e) {
	(function(e) {
		e.active && function(e) {
			let t = e.hp.split("/");
			i(e.tr.cells[3], (
			// src/modules/guild/scoutTower/killsSummary.js
			function(e, t, n) {
				return `<br><span class="fshBlue"> (${S(c(n - t, e), 2)}% Current <br>${S(e * 100 / n, 2)}% Total<br>${u(e, n, t)})`;
			})(Number(r(e.tr.cells[3])), Number(t[0]), Number(t[1])));
		}(e);
	})(e), function(e) {
		(
		// src/modules/guild/scoutTower/injectScouttower.js
		function(e) {
			let [t] = e.tr.cells[0].children;
			d("scoutTower", t);
		})(e), function(e) {
			i(e.tr.cells[0], e.titanName);
		}(e);
	}(e), function(e) {
		let [, t] = e.tr.cells, n = r(t);
		ee(`<a href="${p}realms&search_name=${n}" target="_blank">${n}</a>`, t), o(t, rn);
	}(e);
}
function on(e) {
	var t = s("img", e);
	return t.getAttribute("oldtitle") || t.getAttribute("title");
}
var sn = (e) => ({
	guildKills: Number(r(e.cells[3])),
	hp: "-",
	titanName: l(on(e)),
	tr: e,
	visible: !0
}), cn = (e) => ({
	guildKills: Number(r(e.cells[3])),
	hp: r(e.cells[2]),
	titanName: l(on(e)),
	tr: e,
	visible: !0
}), ln = (e) => ({
	...e,
	active: !e.hp.includes("-"),
	titanHp: e.hp.split("/").map(Number)
}), $ = (e) => ({
	...e,
	securable: e.active && Math.ceil(e.titanHp[1] / 2 + 1) - e.guildKills <= e.titanHp[0]
}), un = (e) => M(e[1], 4, 0)?.map(cn).map(ln).map($), dn = (e) => M(e[1], 5, 0)?.map(sn).map(ln).map($);
function n() {
	if (a()) return;
	let e = er(K, m());
	if (!e?.length) return;
	e.length > 2 && function(e) {
		_(e).filter(rt).forEach(nt), o(e[1], et);
	}(e);
	let t = k("tab") === "completed" ? dn(e) : un(e);
	t && (t.forEach(an), nn(e, t));
}
export { n as default };

//# sourceMappingURL=injectScouttower-CzXcqj4D.js.map