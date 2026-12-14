import { t as e } from "./dialog-gRPGbLpJ.js";
import { t } from "./indexAjaxJson-DG7gB9Fn.js";
// src/modules/ajax/takeItem.js
async function n(n) {
	let r = await t({
		cmd: "guild",
		subcmd: "inventory",
		subcmd2: "takeitem",
		guildstore_id: n,
		ajax: 1
	});
	return e(r);
}
export { n as t };

//# sourceMappingURL=takeItem-CMy80tVE.js.map