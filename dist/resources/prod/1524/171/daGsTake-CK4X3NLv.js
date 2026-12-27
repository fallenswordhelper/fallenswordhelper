import { t } from "./takeItem-dqbDEPik.js";
import { t as e } from "./guildInventory-CYr-_tz-.js";
import { t as n } from "./_dataAccess-B1JXdQ9J.js";
// src/modules/app/guild/inventory/takeitem.js
function r(t) {
	return e({
		subcmd2: "takeitem",
		guildstore_id: t
	});
}
async function i(e) {
	var n = await t(e);
	return n.r === 0 ? { s: !0 } : {
		e: { message: n.m },
		s: !1
	};
}
function a(t) {
	return n(r, i, t);
}
export { a as t };

//# sourceMappingURL=daGsTake-CK4X3NLv.js.map