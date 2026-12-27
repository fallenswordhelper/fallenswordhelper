import { t } from "./dialog-Q9qrEKRj.js";
import { t as e } from "./indexAjaxJson-DyeplZiI.js";
// src/modules/ajax/takeItem.js
async function n(n) {
	let r = await e({
		cmd: "guild",
		subcmd: "inventory",
		subcmd2: "takeitem",
		guildstore_id: n,
		ajax: 1
	});
	return t(r);
}
export { n as t };

//# sourceMappingURL=takeItem-dqbDEPik.js.map