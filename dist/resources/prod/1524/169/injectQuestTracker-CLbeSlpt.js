import { t as e } from "./getElementsByTagName-BF7GXjp1.js";
import { t } from "./getText-BSwwOoYz.js";
import { t as n } from "./insertHtmlBeforeEnd-Dmkf6cti.js";
import { t as r } from "./onclick-DS2SxB93.js";
import { t as i } from "./layout-DMxM2dzA.js";
import { t as a } from "./getUrlParameter-B_W3RTHs.js";
import { t as o } from "./getValue-BptaB3YA.js";
import { n as s, t as c } from "./questEvent-CKXBY_Sz.js";
// src/modules/questbook/injectQuestTracker.js
function l() {
	let t = o("lastActiveQuestPage");
	t.length > 0 && (e("a", i())[0].href = t);
}
function u(n) {
	let r = e("font", n);
	return r.length === 2 ? t(r[1]).replace(/"/g, "") : "";
}
function d() {
	let t = e("td", i())[0];
	n(t, s(a("quest_id"), u(t))), r(t, c("Quest Tracker"));
}
function f() {
	i() && (l(), d());
}
export { f as default };

//# sourceMappingURL=injectQuestTracker-CLbeSlpt.js.map