import { t as e } from "./indexAjaxData-1q3hX08j.js";
import { t } from "./getApp-DxlUV0qI.js";
import { t as n } from "./_dataAccess-B1JXdQ9J.js";
import { t as r } from "./sendEvent-PavwS0SR.js";
import { t as i } from "./all-C4W50BcX.js";
import { t as a } from "./createSpan-CSxcKkV9.js";
import { t as o } from "./clickThis-RF-LbiGh.js";
import { t as s } from "./closestTr-BzmKQbTr.js";
import { t as c } from "./getArrayByClassName-NybifXES.js";
import { t as l } from "./getElementById-Cbk_S2nL.js";
import { t as u } from "./insertElementAfterBegin-CbKwbRCy.js";
import { t as d } from "./insertHtmlAfterBegin-Dy5PrQfj.js";
import { t as f } from "./jQueryNotPresent-BrToAlml.js";
import { t as p } from "./onclick-DS2SxB93.js";
import { t as m } from "./doStatTotal-B28toskG.js";
import { t as h } from "./layout-DMxM2dzA.js";
import { t as g } from "./getCustomUrlParameter-BIwBWCXj.js";
import { t as _ } from "./getValue-BptaB3YA.js";
import { t as v } from "./system-BuxcID9h.js";
import { t as y } from "./querySelectorArray-DpCExRwK.js";
import { t as b } from "./relatePlayer-Z100cPfq.js";
import { St as x } from "./constants-U9rLdBPe.js";
// src/modules/app/auctionhouse/auctionhouse.js
function S(e) {
	return t({
		cmd: "auctionhouse",
		...e
	});
}
// src/modules/app/auctionhouse/cancel.js
function C(e) {
	return S({
		subcmd: "cancel",
		auction_id: e
	});
}
// src/modules/_dataAccess/daAuctionCancel.js
function w(t) {
	return e({
		cmd: "auctionhouse",
		subcmd: "cancel",
		auction_id: t
	});
}
function T(e) {
	return n(C, w, e);
}
// src/modules/auctionHouse/colourPlayerNames.js
var E = () => y(x, l("resultRows")).filter((e) => !e.href.endsWith("=null")), D = async (e) => (await i(e.map(b))).filter(([, e]) => e), O = {
	guild: "fshGreen",
	ally: "fshBlue",
	enemy: "fshRed"
};
async function k() {
	let e = E();
	if (!e.length) return;
	let t = await D(e);
	t.length && t.forEach(([e, t]) => {
		e.classList.add(O[t]);
	});
}
async function A() {
	await k(), $(document).ajaxSuccess((e, t, n) => {
		n.url.endsWith("=ajaxsearch") && k();
	});
}
// src/modules/auctionHouse/injectAuctionHouse.js
function j() {
	o(l("refresh"));
}
function M(e) {
	let [t] = e.parentNode.parentNode.children[0].children;
	return e.outerHTML = `<img src="${v}ui/misc/spinner.gif" width="14" height="14">`, T(g(t.dataset.tipped, "inv_id"));
}
async function N() {
	r("AH", "cancelAllAH");
	let e = c("auctionCancel", l("resultRows"));
	e.length !== 0 && (await i(e.map(M)), j());
}
function P() {
	let e = s(l("fill"))?.nextElementSibling?.children?.[0];
	if (!e) return;
	let t = a({
		className: "smallLink",
		textContent: "Cancel All"
	});
	e.classList.add("fshCenter"), d(e, "]"), u(e, t), d(e, "["), p(t, N);
}
function F() {
	_("autoFillMinBidPrice") && o(l("auto-fill"));
}
function I() {
	!f() && h() && (P(), F(), m(), A());
}
export { I as default };

//# sourceMappingURL=injectAuctionHouse-Cj0gnRr1.js.map