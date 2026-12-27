import { t as oe } from "./jQueryNotPresent-BYxVr5cR.js";
import { t } from "./partial-Dx0l5SL8.js";
import { t as n } from "./getValue-CioxCfDY.js";
import { t as r } from "./sendEvent-BICvaXZw.js";
import { t as i } from "./all-C4W50BcX.js";
import { t as a } from "./getText-BSwwOoYz.js";
import { t as o } from "./insertHtmlAfterEnd-BVuqBSyc.js";
import { t as p } from "./onclick-CPLOaS-S.js";
import { t as c } from "./querySelectorArray-DJXTmWUP.js";
import { St as l, T, X, gt as f, s } from "./constants-DcTCECZz.js";
import { t as m } from "./getCustomUrlParameter-BIwBWCXj.js";
import { n as h, t as g } from "./relatePlayer-CcvbYBUD.js";
import { t as _ } from "./closestTr-D0WlXh9x.js";
import { t as v } from "./getTextTrim-CdcfNgkx.js";
import { t as y } from "./insertHtmlBeforeEnd-gTIzfWJW.js";
import { t as b } from "./createDiv-BVWB432F.js";
import { t as x } from "./insertElement-DgjegxFX.js";
import { t as S } from "./insertHtmlAfterBegin-pPcBHyVi.js";
import { t as C } from "./querySelector-BqTxtTyp.js";
import { t as w } from "./addCommas-BmLUa77J.js";
import { t as u } from "./getCombat-B6_5Elau.js";
import { t as E } from "./getLogTime-zUq4F_1T.js";
import { t as D } from "./setText-BSCZj5zO.js";
import { t as O } from "./createStyle-hBkU64X_.js";
import { t as k } from "./entries-CziJT7Xb.js";
import { n as A } from "./addLogColoring-DCmB5tz-.js";
import { t as j } from "./parseDateAsTimestamp-DNAvK7qf.js";
import { t as M } from "./setValue-DbzygwI5.js";
// src/modules/logs/playerLogWidgets/addAttackLink.js
var N = (e) => [e, m(e.href, "target_username")], P = async ([e, t]) => [
	e,
	t,
	await h(t)
], F = (e) => e ? " class=\"pmAttackUrl\"" : "";
function I(e, [t, n]) {
	o(t, ` | <a${F(e)} href="${s}${n}">Attack</a>`), e || p(t.parentNode, (e) => {
		a(e.target) === "Attack" && r("playerLogWidgets", "Attack");
	});
}
var L = (e, t) => `<a${e ? " class=\"pmIgnoreUrl\"" : ""} href="${X}${v(t)}" data-tooltip="Add to Ignore List">Ignore</a>`;
function ee(e, [t, n]) {
	y(n.cells[1], `<font size="1"><br>[ ${L(e, t)} ]</font>`), e || p(n.cells[1], (e) => {
		a(e.target) === "Ignore" && r("playerLogWidgets", "Ignore");
	});
}
// src/modules/logs/playerLogWidgets/addPvPSummary.js
var R = "fshGreen", z = "fshRed", B = ([, e]) => C(l, e), V = async ([e, t, n]) => [
	t,
	n,
	await u(E(t), m(e.href, "combat_id"))
], H = ([, , e]) => e?.s, U = (e) => [
	18,
	21,
	31
].includes(e.id), W = (e) => `<span class="fshRed fshBold">${e}.</span>`;
function G(e) {
	return e.id === 18 ? W(`${e.params[0]} leeched the buff '${e.params[1]}'`) : e.id === 21 ? W(`${e.params[0]} was mesmerized by Spell Breaker, losing the '${e.params[1]}' buff`) : W(`${e.params[0]} activated Fist Fight`);
}
function K(e, t, n) {
	return e === 0 ? "" : `${t}:<span class="${n}">${w(e)}</span> `;
}
function q([e, t, n]) {
	let [r, i] = t.includes("You were victorious over") ? [R, `You were <span class="${R}">victorious</span> over `] : t.includes("You were defeated by") ? [z, `You were <span class="${z}">defeated</span> by `] : ["", null];
	i && (e.cells[2].firstChild.remove(), S(e.cells[2], i));
	let a = function(e, t) {
		let n = e.specials?.filter(U).map(G), r = K(e.xp_gain, "XP stolen", t) + K(e.gold_gain, "Gold lost", t) + K(e.gold_stolen, "Gold stolen", t) + K(e.pvp_prestige_gain, "Prestige gain", t) + K(e.pvp_rating_change, "PvP change", t);
		return r + (r && n?.length ? "<br>" : "") + (n?.length ? `${n.join("<br>")}` : "");
	}(n.r.combat, r);
	a && x(e.cells[2], b({ innerHTML: a }));
}
async function J(e) {
	let [, t] = await g(e);
	return [`.fshPlayerColoring tr:nth-of-type(${_(e).rowIndex + 1}) td:nth-of-type(3) > a:first-of-type`, t];
}
function Y(e, [t, n]) {
	return e[n] ? e[n].push(t) : e[n] = [t], e;
}
var d = {
	guild: "green",
	ally: "blue",
	enemy: "red"
};
function Z([e, t]) {
	return `${t.join(", ")} { color: ${d[e]}; }`;
}
var Q = ([, e]) => e, 
// src/modules/logs/playerLogWidgets/processLadder.js
$ = 0, te = /You ranked \w{3,4} in your PvP Band! You have gained \d x PvP Ladder Token/;
function ne(e) {
	return te.test(a(e.cells[2]));
}
function re(e) {
	let t = j(v(e.cells[1]));
	t > $ && (M(T, t), $ = t);
}
// src/modules/logs/playerLogWidgets/addLogWidgets.js
var ie = [
	["addIgnoreLink", function(e, t) {
		let n = c(l, e);
		n.length !== 0 && n.map((e) => [e, _(e)]).forEach((e) => ee(t, e));
	}],
	["colorPlayerNames", async function(e, t) {
		let n = c(l, e);
		n.length && function(e, t, n) {
			let r = function(e) {
				return k(e.filter(Q).reduce(Y, {})).map(Z);
			}(t);
			r.length && ((
			// src/modules/logs/playerLogWidgets/colorPlayers.js
			function(e, t) {
				let [, , n] = e.rows[0].cells;
				n && !t && y(n, "&nbsp;&nbsp;<span class=\"fshWhite\">(Guild mates show up in <span class=\"fshGreen\">green</span>)</span>");
			})(e, n), e.classList.add("fshPlayerColoring"), x(document.body, O(r.join("\n"))));
		}(e, await i(n.map(J)), t);
	}],
	["addAttackLinkToLog", async function(e, t) {
		let n = c("a[href*=\"=createsecure&\"]", e);
		if (!n.length) return;
		let r = n.map(N);
		(await i(r.map(P))).filter(([, , e]) => !e).forEach((e) => I(t, e));
	}],
	["changeButtonLabels", 
	// src/modules/logs/playerLogWidgets/changeLabels.js
	function(e) {
		c("a[href*=\"=trade&\"]", e).filter((e) => !m(e.href, "subcmd")).forEach((e) => D("Trade", e)), c("a[href*=\"=createsecure&\"]", e).forEach((e) => D("ST", e));
	}],
	["trackLadderReset", function(e) {
		$ = n(T), c(f, e).map(_).filter(ne).forEach(re);
	}],
	["showPvPSummaryInLog", async function(e) {
		let t = c("a[href*=\"&combat_id=\"]", e);
		t.length !== 0 && (await i(t.map((e) => [e, _(e)]).filter(B).map(([e, t]) => [
			e,
			t,
			t.cells[2].innerHTML
		]).map(V))).filter(H).forEach(q);
	}]
];
function ae(e, t, [r, i]) {
	n(r) && i(e, t);
}
function e(e) {
	if (oe()) return;
	let n = A();
	n && ie.forEach(t(ae, n, e));
}
export { e as t };

//# sourceMappingURL=addLogWidgets--3VOROI3.js.map