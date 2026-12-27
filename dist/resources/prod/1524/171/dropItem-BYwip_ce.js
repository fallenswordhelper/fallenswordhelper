import { t } from "./getValue-CioxCfDY.js";
import { t as e } from "./jsonStringify-c805LwQO.js";
import { t as a } from "./_dataAccess-B1JXdQ9J.js";
import { t as r } from "./indexAjaxJson-DyeplZiI.js";
import { t as i } from "./dialog-Q9qrEKRj.js";
import { n, t as o } from "./sendItems-DGjf-6wf.js";
// src/modules/ajax/moveItem.js
async function s(t, a) {
	let n = await r({
		cmd: "profile",
		subcmd: "sendtofolder",
		inv_list: e(t),
		folder_id: a,
		ajax: 1
	});
	return i(n);
}
// src/modules/app/trade/sendItemsToRecipient.js
function c(e) {
	return n(t("itemRecipient"), e);
}
// src/modules/_dataAccess/daAjaxSendItemsToRecipient.js
function l(e) {
	return o(t("itemRecipient"), e);
}
function u(t) {
	return a(c, l, t);
}
// src/modules/ajax/dropItem.js
async function d(t) {
	let e = await r({
		cmd: "profile",
		subcmd: "dodropitems",
		removeIndex: t,
		ajax: 1
	});
	return i(e);
}
export { u as n, s as r, d as t };

//# sourceMappingURL=dropItem-BYwip_ce.js.map