import { t as e } from "./getValue-BptaB3YA.js";
import { t } from "./jsonStringify-c805LwQO.js";
import { t as n } from "./_dataAccess-B1JXdQ9J.js";
import { t as r } from "./indexAjaxJson-DG7gB9Fn.js";
import { t as i } from "./dialog-gRPGbLpJ.js";
import { n as a, t as o } from "./sendItems-C9580Bc2.js";
// src/modules/ajax/moveItem.js
async function s(e, n) {
	let a = await r({
		cmd: "profile",
		subcmd: "sendtofolder",
		inv_list: t(e),
		folder_id: n,
		ajax: 1
	});
	return i(a);
}
// src/modules/app/trade/sendItemsToRecipient.js
function c(t) {
	return a(e("itemRecipient"), t);
}
// src/modules/_dataAccess/daAjaxSendItemsToRecipient.js
function l(t) {
	return o(e("itemRecipient"), t);
}
function u(e) {
	return n(c, l, e);
}
// src/modules/ajax/dropItem.js
async function d(e) {
	let t = await r({
		cmd: "profile",
		subcmd: "dodropitems",
		removeIndex: e,
		ajax: 1
	});
	return i(t);
}
export { u as n, s as r, d as t };

//# sourceMappingURL=dropItem-C8eFmBb5.js.map