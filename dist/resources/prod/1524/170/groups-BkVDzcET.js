import { t as e } from "./getMembrList-DnOj1NUw.js";
import { t } from "./currentGuildId-DtMabCH6.js";
import { t as n } from "./insertHtmlBeforeBegin-BSLvStsZ.js";
import { t as r } from "./jQueryNotPresent-BrToAlml.js";
import { t as i } from "./querySelector-BqTxtTyp.js";
import { t as a } from "./querySelectorArray-DpCExRwK.js";
import { t as o } from "./getValue-BptaB3YA.js";
import { t as s } from "./sendEvent-DH5ZvYwi.js";
import { t as c } from "./closestTable-BiLdpL7B.js";
import { t as l } from "./closestTr-BzmKQbTr.js";
import { t as u } from "./csvSplit-C_S-c1Xc.js";
import { t as d } from "./dateUtc-DrHrlL5C.js";
import { t as f } from "./fshOpen-BgAUdV0b.js";
import { Tt as p, ht as m, xt as h, yt as ee } from "./constants-U9rLdBPe.js";
import { t as te } from "./createButton-nWSbnfIH.js";
import { t as ne } from "./createLi-CHxeySvZ.js";
import { t as re } from "./createUl-C1vMd2ZS.js";
import { t as g } from "./chunk-hylqcXCU.js";
import { t as _ } from "./insertElement-DgjegxFX.js";
import { t as v } from "./onclick-DS2SxB93.js";
import { t as y } from "./getArrayByClassName-NybifXES.js";
import { t as b } from "./getText-BSwwOoYz.js";
import { t as x } from "./insertHtmlBeforeEnd-Dmkf6cti.js";
import { t as S } from "./onlineDot-VpsT9_do.js";
import { t as C } from "./partial-Dx0l5SL8.js";
import { t as w } from "./playerLinkFromMembrList-DJiiZYVg.js";
import { t as T } from "./regExpExec-BC8iIfmU.js";
import { t as E } from "./setInnerHtml-0rYBKvhK.js";
import { t as D } from "./daJoinAll-DxFF0-Hf.js";
import { t as O } from "./createDiv-DF8LCUw0.js";
import { t as k } from "./hideElement-Bfb_GUq8.js";
import { t as A } from "./regExpFirstCapture-C6YGwScK.js";
import { t as j } from "./calf-CFMXEH_H.js";
import { t as M } from "./createInput-Bkake827.js";
import { t as N } from "./daGroupStats-CxeaoQVH.js";
import { t as P } from "./attribsToArray-BeG3P8DM.js";
import { t as F } from "./getCustomUrlParameter-BIwBWCXj.js";
// src/modules/common/doBuffLinks.js
function I(e, t) {
	let n = ne(), r = te({
		className: "fshBl fshBls",
		textContent: e
	});
	return v(r, (n) => {
		n.target.blur(), f(`${p}&players=${t}`, "fsQuickBuff", 618, 1e3, ",scrollbars"), s("doBuffLinks", e);
	}), _(n, r), n;
}
function L(e, t, n) {
	return _(e, I(`Buff ${ee[n]} 16`, t.join(","))), e;
}
function R(e) {
	let t = g(16, e), n = re();
	return t.reduce(L, n);
}
// src/modules/guild/groups/doGroupPaint.js
var z = /(?<day>[a-zA-Z]{3}), (?<date>\d{1,2}) (?<month>[a-zA-Z]{3}) (?<hr>\d{1,2}):(?<min>\d{2}):(?<sec>\d{2}) UTC/, B = (e, t) => e?.[t]?.level ?? 0, V = (e, t, n) => B(e, n) - B(e, t), H = (e) => e !== "[none]" && e.indexOf("<font") === -1;
function U(e) {
	let t = (/* @__PURE__ */ new Date()).getFullYear();
	return m[(/* @__PURE__ */ new Date()).getMonth()] === "Dec" && e === "Jan" && (t += 1), t;
}
function W([, , e, t, n, r]) {
	return new Date(d([
		U(t),
		t,
		e,
		n,
		r
	]));
}
function G(e) {
	let t = e.cells[3], n = T(z, b(t));
	n && x(t, `<br><span class="fshBlue fshXSmall">Local: ${W(n).toString().slice(0, 21)}</span>`);
}
function K(e, t) {
	let n = b(t.children[0]);
	return e?.[n] ? `${S({ last_login: e[n].last_login })}&nbsp;<a href="${h}${e[n].id}"><b>${n}</b></a> [${e[n].level}]` : `<b>${n}</b>`;
}
function q(e, t) {
	let n = u(t.innerHTML);
	return n.length > 1 && n.sort(C(V, e)), n;
}
function J(e, t) {
	let n = t.filter(H);
	n.length > 0 && _(e, R(n)), x(e, `<span class="fshXSmall">Members: ${n.length}</span>`);
}
function Y(e, t, n) {
	let r = n.map(C(w, e));
	E(`<span>${r.join(", ")}</span>`, t);
}
function X(e, t) {
	let n = t.cells[0];
	E(K(e, n), n);
	let r = t.cells[1], i = q(e, r);
	J(n, i), Y(e, r, i), G(t);
}
function ie(e) {
	e.target.tagName === "A" && s("groups", "member click"), e.target.tagName === "B" && s("groups", "leader click");
}
function ae(e) {
	y("group-action-container").map((e) => l(e)).forEach(C(X, e)), v(c(i(".group-action-container")), ie);
}
// src/modules/guild/groups/addButton.js
function Z(e, t) {
	let n = M({
		className: "custombutton",
		type: "button",
		value: t
	});
	return x(e, "&nbsp;"), _(e, n), n;
}
// src/modules/guild/groups/fetchGroupStatsButton.js
function oe(e) {
	return `<div class="fshgrpstat"><div>Attack</div><div>${e[0]}</div><div>Defense</div><div>${e[1]}</div><div>Armor</div><div>${e[2]}</div><div>Damage</div><div>${e[4]}</div><div>HP</div><div>${e[3]}</div></div>`;
}
async function se(e) {
	let t = F(e.href, "group_id"), n = await N(t);
	if (n?.r?.attributes) {
		let t = P(n.r.attributes), r = e.parentNode.parentNode.previousElementSibling;
		x(r, oe(t));
	}
}
function ce(e) {
	s("groups", "fetchGroupData");
	let { target: t } = e;
	t.disabled = !0, a("#pCC a[href*=\"=viewstats&\"]").forEach(se);
}
function le(e) {
	e.classList.add("fshRelative");
	let t = Z(e, "Fetch Group Stats");
	t.style.position = "absolute", v(t, ce);
}
// src/modules/guild/groups/groupButtons.js
var ue = (e) => !e.includes("#000099"), de = ([, e]) => e < j.maxGroupSizeToJoin, fe = ([e]) => [
	e,
	O({
		className: "group-action-link fshRelative",
		innerHTML: "<span class=\"fshSpinner fshSpinner12\"></span>",
		style: {
			height: "19px",
			width: "19px"
		}
	}),
	A(/confirmJoin\((?<id>\d+)\)/, e.href)
];
function pe(e) {
	let t = e.parentNode.parentNode.parentNode.cells[1];
	return [e, u(b(t)).filter(ue).length];
}
function me([e, t]) {
	e.replaceWith(t);
}
function Q([, e]) {
	E("<span class=\"fshXSmall fshBlue\" style=\"line-height: 19px;\">Joined</span>", e);
}
async function $() {
	let e = a("#pCC a[href*=\"confirmJoin\"]").map(pe).filter(de).map(fe);
	e.forEach(me), await D(e.map(([, , e]) => e)), e.forEach(Q);
}
function he() {
	s("groups", "joinAllGroupsUnderSize"), $();
}
function ge(e) {
	let t = Z(e, `Join All Groups < ${j.maxGroupSizeToJoin} Members`);
	v(t, he);
}
function _e(e) {
	let t = e.parentNode;
	j.enableMaxGroupSizeToJoin && (k(e), ge(t)), le(t), j.subcmd2 === "joinallgroupsundersize" && $();
}
// src/modules/guild/groups/groups.js
function ve() {
	let e = o("minGroupLevel");
	if (e) {
		let t = i("#pCC table[width=\"650\"]");
		n(i("br", t), `<span class="fshBlue"> Current Min Level Setting: ${e}</span>`);
	}
}
function ye() {
	let e = a("#pCC td.header-dark");
	e.length < 5 || (e[0].setAttribute("width", "20%"), e[1].setAttribute("width", "44%"), e[2].setAttribute("width", "7%"), e[3].setAttribute("width", "22%"), e[4].setAttribute("width", "7%"));
}
async function be() {
	if (!t() || r()) return;
	let n = i("#pCC input[value=\"Join All Available Groups\"]");
	if (!n) return;
	let a = e(!1);
	ve(), _e(n), ye();
	let o = await a;
	o && ae(o);
}
export { be as default };

//# sourceMappingURL=groups-BkVDzcET.js.map