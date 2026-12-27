import { t as e } from "./indexAjaxData-_I1Qu9UV.js";
import { t } from "./sendEvent-BICvaXZw.js";
import { t as n } from "./getApp-PgRPnm4m.js";
import { t as p } from "./getElementById-Cbk_S2nL.js";
import { t as f } from "./getText-BSwwOoYz.js";
import { t as a } from "./getTextTrim-CdcfNgkx.js";
import { t as o } from "./querySelectorArray-DJXTmWUP.js";
import { t as m } from "./regExpFirstCapture-CngW5js5.js";
import { t as c } from "./createDocument-BSjx-T-2.js";
import { t as l } from "./_dataAccess-B1JXdQ9J.js";
import { t as u } from "./entries-CziJT7Xb.js";
import { t as d } from "./fromEntries-PBgnAI6i.js";
import { i, r, s } from "./now-DlWxc2Pp.js";
import { n as h, r as g } from "./idb-CURuRLpJ.js";
// src/modules/app/combat/view.js
function _(e) {
	return n({
		cmd: "combat",
		subcmd: "view",
		combat_id: e
	});
}
// src/modules/_dataAccess/daViewCombat.js
var v = (e) => Number(m(/\/(?<id>\d+)/, e.getAttribute("background")));
function y(e, t) {
	let n = RegExp(`${t} = (\\d+)`);
	return Number(m(n, e));
}
function b(e) {
	let n = [[18, "leeched"], [21, "Spell"]].map(([t, n]) => [
		t,
		e.includes(n),
		e.split(" ")[0],
		e.split("'")[1]
	]).find(([, e]) => e);
	return n ? {
		id: n[0],
		params: [n[2], n[3]]
	} : (t("Logs", "Missing PvP Special", e), {
		id: -1,
		params: ["-1", "-1"]
	});
}
function x(e, t) {
	return {
		id: v(e.rows[1].cells[t]),
		name: a(e.rows[0].cells[t])
	};
}
async function S(t) {
	return function(e, t) {
		let n = c(t);
		return {
			r: { combat: function(e, t) {
				return {
					...function(e, t) {
						let n = t.children[0].rows[5].cells[0].children[0];
						return {
							attacker: x(n, 0),
							defender: x(n, 2),
							id: Number(e),
							specials: function(e) {
								return o("#specialsDiv", e).map(a).filter((e) => ["leeched", "Spell"].some((t) => e.includes(t))).map(b);
							}(t)
						};
					}(e, t),
					...function(e) {
						let t = f(e.children[1]);
						return {
							gold_gain: y(t, "goldGain"),
							gold_stolen: y(t, "goldStolen"),
							pvp_prestige_gain: y(t, "prestigeGain"),
							pvp_rating_change: y(t, "pvpRatingChange"),
							winner: y(t, "winner"),
							xp_gain: y(t, "xpGain")
						};
					}(t)
				};
			}(e, p("pCC", n)) },
			s: !0
		};
	}(t, await e({
		cmd: "combat",
		subcmd: "view",
		combat_id: t
	}));
}
// src/modules/logs/playerLogWidgets/getCombat.js
var C = "fsh_pvpCombat", w = null, T = {}, E = {}, D = (e) => ([t, n]) => t === "lastCheck" || n?.logTime > e;
async function O() {
	let e = await h(C);
	return T = e ? (e?.lastCheck ?? 0) < i() ? function(e) {
		let t = u(e).filter(D(s())), n = {
			...d(t),
			lastCheck: r()
		};
		return g(C, n), n;
	}(e) : e : { lastCheck: r() };
}
async function k(e, t) {
	E[t] = function(e) {
		return l(_, S, e);
	}(t);
	let n = await E[t];
	if (!n?.s) delete E[t];
	else return T[t] = {
		...n,
		logTime: e
	}, g(C, T), n;
}
async function A(e, t) {
	w ||= O();
	let n = await w;
	return n[t] ? n[t] : E[t] ? E[t] : k(e, t);
}
export { A as t };

//# sourceMappingURL=getCombat-B6_5Elau.js.map