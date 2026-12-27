import { t } from "./indexAjaxDoc-NX5PympK.js";
import { t as e } from "./guildInventory-CYr-_tz-.js";
import { t as n } from "./getTextTrim-CdcfNgkx.js";
import { t as r } from "./querySelectorArray-DJXTmWUP.js";
import { t as i } from "./itemId-BWhk1eLY.js";
import { t as a } from "./_dataAccess-B1JXdQ9J.js";
// src/modules/app/guild/inventory/report.js
function o() {
	return e({ subcmd2: "report" });
}
// src/modules/_dataAccess/daGuildReport.js
function s(t) {
	if (!t.children[0].href) return {
		a: -1,
		n: "-1",
		t: -1
	};
	let e = Number(i(t.children[0].href)), r = n(t.previousElementSibling), a = { a: e };
	return r.endsWith(" (Potion)") ? (a.n = r.slice(0, -9), a.t = 15) : (a.n = r, a.t = -1), a;
}
async function c() {
	var e = await t({
		cmd: "guild",
		subcmd: "inventory",
		subcmd2: "report"
	});
	return e ? {
		r: r("#pCC table table td:nth-of-type(3n)", e).map(s),
		s: !0
	} : { s: !1 };
}
function l() {
	return a(o, c);
}
export { l as t };

//# sourceMappingURL=daGuildReport-D84uIuah.js.map