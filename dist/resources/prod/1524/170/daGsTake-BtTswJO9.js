import { t as e } from "./takeItem-CMy80tVE.js";
import { t } from "./guildInventory-Bbrj8-_r.js";
import { t as n } from "./_dataAccess-B1JXdQ9J.js";
// src/modules/app/guild/inventory/takeitem.js
function r(e) {
	return t({
		subcmd2: "takeitem",
		guildstore_id: e
	});
}
// src/modules/_dataAccess/daGsTake.js
function i(e) {
	return e.r === 0 ? { s: !0 } : {
		e: { message: e.m },
		s: !1
	};
}
async function a(t) {
	return i(await e(t));
}
function o(e) {
	return n(r, a, e);
}
export { o as t };

//# sourceMappingURL=daGsTake-BtTswJO9.js.map