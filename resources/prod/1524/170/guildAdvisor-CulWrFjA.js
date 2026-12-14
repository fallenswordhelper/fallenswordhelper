import { t as e } from "./getMembrList-DnOj1NUw.js";
import { t } from "./sendEvent-DH5ZvYwi.js";
import { t as n } from "./arrayFrom-BvkfFEPq.js";
import { t as r } from "./createAnchor-B7axP26k.js";
import { t as i } from "./cElement-BV_CYGPl.js";
import { t as a } from "./currentGuildId-DtMabCH6.js";
import { t as o } from "./getElementsByClassName-atC5sv9x.js";
import { t as s } from "./getElementsByTagName-BF7GXjp1.js";
import { t as ee } from "./getText-BSwwOoYz.js";
import { t as c } from "./getTextTrim-HQSCI6A3.js";
import { t as l } from "./insertElement-DgjegxFX.js";
import { t as u } from "./interceptSubmit-CS7vQUOT.js";
import { t as d } from "./jQueryNotPresent-BrToAlml.js";
import { t as f } from "./loadDataTables-D-o5SeK-.js";
import { t as p } from "./onclick-DS2SxB93.js";
import { t as m } from "./partial-Dx0l5SL8.js";
import { t as h } from "./playerLinkFromMembrList-DJiiZYVg.js";
import { t as te } from "./calf-CFMXEH_H.js";
import { p as g } from "./constants-U9rLdBPe.js";
import { t as _ } from "./layout-DMxM2dzA.js";
import { t as v } from "./createDiv-DF8LCUw0.js";
import { t as y } from "./createTable-BnWmnLB8.js";
import { t as b } from "./trim-S2-B_FWF.js";
import { t as x } from "./chromeHandlers-DvmXxx12.js";
import { t as S } from "./task-CtkUwEgr.js";
import { t as C } from "./indexAjaxDoc-BLNvX20q.js";
import { t as w } from "./guild-DiCSeQjA.js";
import { t as T } from "./querySelector-BqTxtTyp.js";
import { t as E } from "./intValue-BdBzlTCl.js";
import { t as D } from "./_dataAccess-B1JXdQ9J.js";
import { t as O } from "./all-C4W50BcX.js";
import { t as k } from "./insertHtmlBeforeEnd-Dmkf6cti.js";
import { t as A } from "./isArray-PYVr_yCW.js";
import { t as j } from "./setInnerHtml-0rYBKvhK.js";
import { t as M } from "./addCommas-BmLUa77J.js";
// src/modules/common/cElement/createTFoot.js
function N(e) {
	return i("tfoot", e);
}
// src/modules/common/replaceChild.js
function P(e, t) {
	return t?.parentNode?.replaceChild?.(e, t);
}
// src/modules/guild/advisor/helpers.js
var F = [
	{ title: "<div class=\"fshBold\">Member</div>" },
	{
		title: "<div class=\"fshBold\">Lvl</div>",
		class: "dt-center"
	},
	{
		title: "<div class=\"fshBold\">Rank</div>",
		class: "dt-center dt-nowrap"
	},
	{
		title: "<div class=\"fshBold\">Gold From Deposits</div>",
		class: "dt-center"
	},
	{
		title: "<div class=\"fshBold\">Gold From Tax</div>",
		class: "dt-center"
	},
	{
		title: "<div class=\"fshBold\">Gold Total</div>",
		class: "dt-center"
	},
	{
		title: "<div class=\"fshBold\">FSP</div>",
		class: "dt-center"
	},
	{
		title: "<div class=\"fshBold\">Skill Cast</div>",
		class: "dt-center"
	},
	{
		title: "<div class=\"fshBold\">Group Create</div>",
		class: "dt-center"
	},
	{
		title: "<div class=\"fshBold\">Group Join</div>",
		class: "dt-center"
	},
	{
		title: "<div class=\"fshBold\">Relic</div>",
		class: "dt-center"
	},
	{
		title: "<div class=\"fshBold\">XP Contrib</div>",
		class: "dt-center"
	}
];
function I(e, t) {
	return t[e] ? t[e].level : "";
}
function L(e, t) {
	return t[e] ? `<div class="fshAdvRank">${b(t[e].rank_name)}</div>` : "";
}
function R(e, t, n) {
	$(e).DataTable({
		autoWidth: !1,
		columnDefs: [{
			targets: [
				1,
				3,
				4,
				5,
				6,
				7,
				8,
				9,
				10,
				11
			],
			orderSequence: ["desc", "asc"]
		}],
		columns: F,
		data: t,
		deferRender: !0,
		initComplete: n,
		lengthMenu: [[
			25,
			50,
			-1
		], [
			25,
			50,
			"All"
		]],
		pageLength: 25,
		stateDuration: 0,
		stateSave: !0
	});
}
var z = (e) => t("advisor", e), B = (e) => () => {
	t("advisor", e);
};
function V(e, t, n) {
	P(t, e), x(n, B, z);
}
function H(e, t, n) {
	S(3, V, [
		e,
		t,
		n
	]);
}
function U(e, t, n) {
	let r = v(), i = y({ className: "fshDataTable fshXSmall hover" });
	return l(r, i), l(i, t), S(3, R, [
		i,
		n,
		m(H, e, r, i)
	]), r;
}
// src/modules/app/guild/advisorView.js
function ne(e) {
	return w({
		subcmd: "advisor",
		subcmd2: "view",
		period: e
	});
}
// src/modules/_dataAccess/daAdvisor.js
var W = (e) => E(c(e));
function G(e) {
	return {
		player: {
			level: 0,
			name: c(e.cells[0])
		},
		stats: [
			3,
			4,
			5,
			6,
			7,
			9,
			1,
			2,
			8
		].map((t) => W(e.cells[t]))
	};
}
function K(e) {
	if (!e) return { s: !1 };
	let t = T("#pCC table table", e);
	return {
		r: n(t.rows).slice(1, -1).map(G),
		s: !0
	};
}
async function q(e) {
	return K(await C({
		cmd: "guild",
		subcmd: "advisor",
		subcmd2: "view",
		period: e
	}));
}
function J(e) {
	return D(ne, q, e);
}
// src/modules/guild/advisor/injectAdvisorWeekly.js
function Y(e, t, n) {
	return k(e.lastElementChild.lastElementChild, ` day ${t},`), n.r;
}
async function X(e, t) {
	return Y(e, t, await J(t));
}
function Z(e, t, n) {
	return t + e[n];
}
function re(e, t, n) {
	return {
		...t,
		stats: t.stats.map(m(Z, e[n].stats))
	};
}
function ie(e, t) {
	return e.map(m(re, t));
}
function ae(e) {
	return {
		player: e.player,
		stats: [
			e.stats[6],
			e.stats[7],
			e.stats[6] + e.stats[7],
			e.stats[1],
			e.stats[2],
			e.stats[3],
			e.stats[4],
			e.stats[8],
			e.stats[5]
		]
	};
}
function oe(e) {
	return e.slice(1).reduce(ie, e[0]).map(ae);
}
function se(e, t) {
	return t.stats.map(m(Z, e));
}
function ce(e, t) {
	return `${e}<td><u>${t}</u></td>`;
}
function le(e) {
	return N({ innerHTML: `<tr><td class="fshRight" colspan="3">Total: </td>${e.slice(1).reduce(se, e[0].stats).map(M).reduce(ce, "")}</tr>` });
}
function ue(e, t) {
	let n = t.stats.map(M);
	return [
		h(e, t.player.name),
		I(t.player.name, e),
		L(t.player.name, e)
	].concat(n);
}
function de(e, [t, ...n]) {
	if (!n.every((e) => A(e))) return;
	let r = oe(n);
	U(e, le(r), r.map(m(ue, t)));
}
async function fe(t) {
	j("<span class=\"fshCurveContainer fshFlex\"><span class=\"fshCurveEle fshCurveLbl fshOldSpinner\"></span><span class=\"fshSpinnerMsg\">&nbsp;Retrieving daily data ...</span></span>", t);
	let n = [e(!1)].concat([
		1,
		2,
		3,
		4,
		5,
		6,
		7,
		8
	].map(m(X, t)));
	de(t, await O(n));
}
function pe(e) {
	fe(e);
}
// src/modules/guild/advisor/guildAdvisor.js
function me(e) {
	let t = e.rows[e.rows.length - 1].cloneNode(!0), n = N();
	l(n, t);
	let r = t.cells[0];
	return r.className = "fshRight", r.setAttribute("colspan", "3"), n;
}
function Q(e, t) {
	return t === 0 ? c(e) : ee(e);
}
function he(e, t) {
	let r = n(t.cells, Q);
	return r.splice(0, 1, h(e, r[0]), I(r[0], e), L(r[0], e)), r;
}
function ge(e, t) {
	return n(e.rows).slice(1, -1).map(m(he, t));
}
function _e() {
	let e = o("custombutton", _());
	if (!e.length) return;
	let n = e[0].parentNode;
	n.classList.add("fshRelative");
	let i = r({
		className: "summary-link",
		href: `${g}guild&subcmd=advisor&subcmd2=weekly`,
		textContent: "7-Day Summary"
	});
	p(i, () => t("advisor", "summary")), l(n, i);
}
function ve(e, t) {
	let n = ge(e, t);
	U(e, me(e), n), _e();
}
async function ye(t) {
	if (te.subcmd2 === "weekly") pe(t);
	else {
		let n = await e(!1);
		if (!n) return;
		ve(t, n);
	}
}
async function be() {
	if (d() || !a()) return;
	let e = s("table", _())[1];
	e && (u(), await f(), ye(e));
}
export { be as default };

//# sourceMappingURL=guildAdvisor-CulWrFjA.js.map