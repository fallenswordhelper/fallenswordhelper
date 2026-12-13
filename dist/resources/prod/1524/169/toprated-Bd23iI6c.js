import { t as e } from "./createInput-Bkake827.js";
import { t } from "./functionPasses-Co3JWflT.js";
import { t as n } from "./getElementsByTagName-BF7GXjp1.js";
import { t as r } from "./getTextTrim-HQSCI6A3.js";
import { t as i } from "./insertElementAfterBegin-CbKwbRCy.js";
import { t as a } from "./jQueryPresent-DbEnGPBl.js";
import { t as o } from "./onclick-DS2SxB93.js";
import { t as s } from "./layout-DMxM2dzA.js";
import { t as c } from "./getProfile-DI3VbVQq.js";
import { t as l } from "./sendEvent-PavwS0SR.js";
import { t as u } from "./all-C4W50BcX.js";
import { t as d } from "./createSpan-CSxcKkV9.js";
import { t as f } from "./closestTable-BiLdpL7B.js";
import { t as p } from "./hideQTip-DFnp4Eit.js";
import { t as m } from "./querySelectorArray-DpCExRwK.js";
import { St as h, it as g } from "./constants-U9rLdBPe.js";
import { t as _ } from "./currentGuildId-DtMabCH6.js";
import { t as v } from "./insertHtmlBeforeEnd-Dmkf6cti.js";
import { n as y, t as b } from "./isUndefined-ChcGs6y7.js";
import { i as x, n as S } from "./levelHighlight-DmEr1Y_1.js";
import { t as C } from "./onlineDot-VpsT9_do.js";
import { t as w } from "./regExpFirstCapture-C6YGwScK.js";
import { s as T } from "./now-DlWxc2Pp.js";
import { t as E } from "./getValue-BptaB3YA.js";
// src/modules/topRated/decoratePlayer.js
var D = null, O = 0;
function k() {
	return y(D) && (D = E("highlightPlayersNearMyLvl")), D;
}
function A() {
	return O = _();
}
var j = [
	() => k(),
	(e, t) => b(t) || t !== (O || A()),
	(e) => e.last_login >= T(),
	(e) => e.virtual_level >= S(),
	(e) => e.virtual_level <= x()
];
function M(e) {
	if (e.rows[0].cells[0].children[0]) return Number(w(g, e.rows[0].cells[0].children[0].href));
}
function N(e, t) {
	return j.every((n) => n(t, e));
}
function P(e, t) {
	let n = M(e);
	v(e.rows[0], `<td>${C({ last_login: t.last_login })}</td>`), N(n, t) && e.parentNode.parentNode.classList.add("lvlHighlight");
}
// src/modules/topRated/findOnlinePlayers.js
var F = (e) => [f(e), r(e)];
function I(e) {
	p(e);
	let t = d({
		className: "fshCurveContainer fshTopListSpinner",
		innerHTML: "<div class=\"fshCurveEle fshCurveLbl fshOldSpinner\"></div>"
	});
	return e.parentNode.replaceChild(t, e), t;
}
async function L([e, t]) {
	let n = await c(t);
	n && P(e, n);
}
async function R() {
	let e = m(h, s()).map(F);
	await u(e.map(L));
}
async function z(e) {
	l("toprated", "FindOnlinePlayers");
	let t = I(e.target);
	await R(), t.remove();
}
// src/modules/topRated/toprated.js
function B() {
	let t = n("td", s())[0];
	t.children[0].className = "fshTopListWrap";
	let r = e({
		id: "fshFindOnlinePlayers",
		className: "custombutton tip-static",
		type: "button",
		value: "Find Online Players",
		dataset: { tipped: "Fetch the online status of the top 250 players (warning ... takes a few seconds)." }
	});
	i(t, r), o(r, z);
}
var V = [
	() => a(),
	() => s()?.children?.[0]?.rows?.length > 2,
	() => r(s().children[0].rows[1]).startsWith("Last Updated")
];
function H() {
	return V.every(t);
}
function U() {
	H() && B();
}
export { U as default };

//# sourceMappingURL=toprated-Bd23iI6c.js.map