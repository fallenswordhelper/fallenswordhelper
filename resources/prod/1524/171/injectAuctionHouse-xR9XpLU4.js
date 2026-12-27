import { t as e } from "./indexAjaxData-_I1Qu9UV.js";
import { t } from "./getApp-PgRPnm4m.js";
import { t as n } from "./_dataAccess-B1JXdQ9J.js";
import { t as r } from "./sendEvent-BICvaXZw.js";
import { t as i } from "./all-C4W50BcX.js";
import { t as a } from "./createSpan-BUrD96vK.js";
import { t as o } from "./clickThis-RF-LbiGh.js";
import { t as s } from "./closestTr-D0WlXh9x.js";
import { t as c } from "./getArrayByClassName-Y30SIi-F.js";
import { t as l } from "./getElementById-Cbk_S2nL.js";
import { t as u } from "./insertElementAfterBegin-CZqEtEWE.js";
import { t as d } from "./insertHtmlAfterBegin-pPcBHyVi.js";
import { t as f } from "./jQueryNotPresent-BYxVr5cR.js";
import { t as p } from "./onclick-CPLOaS-S.js";
import { t as m } from "./doStatTotal-DdpYqnQK.js";
import { t as h } from "./layout-B0yvanw7.js";
import { t as g } from "./getCustomUrlParameter-BIwBWCXj.js";
import { t as _ } from "./getValue-CioxCfDY.js";
import { t as v } from "./system-BuxcID9h.js";
import { t as y } from "./querySelectorArray-DJXTmWUP.js";
import { t as b } from "./relatePlayer-CcvbYBUD.js";
import { St as x } from "./constants-DcTCECZz.js";
// src/modules/app/auctionhouse/cancel.js
function S(e) {
	return (
	// src/modules/app/auctionhouse/auctionhouse.js
	function(e) {
		return t({
			cmd: "auctionhouse",
			...e
		});
	})({
		subcmd: "cancel",
		auction_id: e
	});
}
// src/modules/_dataAccess/daAuctionCancel.js
function C(t) {
	return e({
		cmd: "auctionhouse",
		subcmd: "cancel",
		auction_id: t
	});
}
// src/modules/auctionHouse/colourPlayerNames.js
var w = () => y(x, l("resultRows")).filter((e) => !e.href.endsWith("=null")), T = async (e) => (await i(e.map(b))).filter(([, e]) => e), E = {
	guild: "fshGreen",
	ally: "fshBlue",
	enemy: "fshRed"
};
async function D() {
	let e = w();
	if (!e.length) return;
	let t = await T(e);
	t.length && t.forEach(([e, t]) => {
		e.classList.add(E[t]);
	});
}
async function O() {
	await D(), $(document).ajaxSuccess((e, t, n) => {
		n.url.endsWith("=ajaxsearch") && D();
	});
}
function k(e) {
	let [t] = e.parentNode.parentNode.children[0].children;
	return e.outerHTML = `<img src="${v}ui/misc/spinner.gif" width="14" height="14">`, function(e) {
		return n(S, C, e);
	}(g(t.dataset.tipped, "inv_id"));
}
async function A() {
	r("AH", "cancelAllAH");
	let e = c("auctionCancel", l("resultRows"));
	e.length !== 0 && (await i(e.map(k)), o(l("refresh")));
}
function j() {
	!f() && h() && (function() {
		let e = s(l("fill"))?.nextElementSibling?.children?.[0];
		if (!e) return;
		let t = a({
			className: "smallLink",
			textContent: "Cancel All"
		});
		e.classList.add("fshCenter"), d(e, "]"), u(e, t), d(e, "["), p(t, A);
	}(), _("autoFillMinBidPrice") && o(l("auto-fill")), m(), O());
}
export { j as default };

//# sourceMappingURL=injectAuctionHouse-xR9XpLU4.js.map