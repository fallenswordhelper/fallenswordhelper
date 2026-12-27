import { t } from "./trade-zFnZXAmO.js";
import { t as e } from "./indexAjaxData-_I1Qu9UV.js";
import { t as n } from "./htmlResult-Te0y0Y6F.js";
// src/modules/app/trade/senditems.js
function r(e, n) {
	return t({
		subcmd: "senditems",
		xc: window.ajaxXC,
		target_username: e,
		items: n
	});
}
// src/modules/_dataAccess/fallbacks/sendItems.js
async function i(t, r) {
	let i = await e({
		cmd: "trade",
		subcmd: "senditems",
		xc: window.ajaxXC,
		target_username: t,
		sendItemList: r
	});
	return n(i);
}
export { r as n, i as t };

//# sourceMappingURL=sendItems-DGjf-6wf.js.map