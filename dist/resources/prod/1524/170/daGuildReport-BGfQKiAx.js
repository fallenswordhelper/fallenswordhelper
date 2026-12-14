import { t as e } from "./indexAjaxDoc-BLNvX20q.js";
import { t } from "./guildInventory-Bbrj8-_r.js";
import { t as n } from "./getTextTrim-HQSCI6A3.js";
import { t as r } from "./querySelectorArray-DpCExRwK.js";
import { t as i } from "./itemId-CkykFAFh.js";
import { t as a } from "./_dataAccess-B1JXdQ9J.js";
// src/modules/app/guild/inventory/report.js
function o() {
	return t({ subcmd2: "report" });
}
// src/modules/_dataAccess/daGuildReport.js
function s(e) {
	if (!e.children[0].href) return {
		a: -1,
		n: "-1",
		t: -1
	};
	let t = Number(i(e.children[0].href)), r = n(e.previousElementSibling), a = { a: t };
	return r.endsWith(" (Potion)") ? (a.n = r.slice(0, -9), a.t = 15) : (a.n = r, a.t = -1), a;
}
function c(e) {
	return e ? {
		r: r("#pCC table table td:nth-of-type(3n)", e).map(s),
		s: !0
	} : { s: !1 };
}
async function l() {
	return c(await e({
		cmd: "guild",
		subcmd: "inventory",
		subcmd2: "report"
	}));
}
function u() {
	return a(o, l);
}
export { u as t };

//# sourceMappingURL=daGuildReport-BGfQKiAx.js.map