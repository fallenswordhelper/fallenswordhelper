import "./constants-DcTCECZz.js";
import { t as e } from "./getValue-CioxCfDY.js";
import { t } from "./setValue-DbzygwI5.js";
import { t as n } from "./getCustomUrlParameter-BIwBWCXj.js";
import { t as r } from "./querySelectorArray-DJXTmWUP.js";
import { t as i } from "./sendEvent-BICvaXZw.js";
import { t as a } from "./trim-S2-B_FWF.js";
import { t as o } from "./trade-zFnZXAmO.js";
import { t as s } from "./_dataAccess-B1JXdQ9J.js";
import { t as c } from "./indexAjaxDoc-NX5PympK.js";
import { t as l } from "./aGenericFallback-EmbOxh8K.js";
import { t as u } from "./closestTr-D0WlXh9x.js";
import { t as d } from "./guildGroups-LYKMOCQp.js";
// src/modules/app/trade/sendgold.js
function f(e, t) {
	return o({
		subcmd: "sendgold",
		xc: window.ajaxXC,
		target_username: e,
		gold_amount: t
	});
}
// src/modules/_dataAccess/daTradeSendGold.js
function p(e, t) {
	return l({
		cmd: "trade",
		subcmd: "sendgold",
		xc: window.ajaxXC,
		target_username: e,
		gold_amount: t
	}, "You successfully sent gold!");
}
// src/modules/world/newMap/sendGoldPref.js
var m = 0, h = () => m;
function g() {
	m = e("sendGoldonWorld");
}
async function _() {
	h() && (i("NewMap", "doSendGold"), (await function(e, t) {
		return s(f, p, e, t);
	}($("#HelperSendTo").html(), $("#HelperSendAmt").html().replace(/[^\d]/g, ""))).s && (t("currentGoldSentTotal", parseInt(e("currentGoldSentTotal"), 10) + parseInt(e("goldAmount"), 10)), GameData.fetch(1)));
}
// src/modules/app/guild/groups/view.js
function v() {
	return d({ subcmd2: "view" });
}
var y = (e) => ({
	id: ((e) => Number(n(e.parentElement.href, "group_id")))(e),
	members: [{ name: ((e) => u(e).cells[0].children[0].textContent)(e) }, ...((e) => ((e) => u(e).cells[1].firstChild.textContent)(e).split(",").map(a).filter(Boolean).map((e) => ({ name: e })))(e)]
}), b = (e) => ((e) => r("#pCC img[src$=\"/icon_action_view.png\"]", e))(e).map(y);
async function x() {
	var e = await c({
		cmd: "guild",
		subcmd: "groups"
	});
	return e ? {
		r: b(e),
		s: !0
	} : { s: !1 };
}
function S() {
	return s(v, x);
}
export { g as i, _ as n, h as r, S as t };

//# sourceMappingURL=daViewGroups-DodaoFcX.js.map