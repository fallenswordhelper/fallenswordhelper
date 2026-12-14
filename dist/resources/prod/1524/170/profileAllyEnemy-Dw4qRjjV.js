import { t as e } from "./contains-CNcC6J7L.js";
import { t } from "./getElementsByTagName-BF7GXjp1.js";
import { t as n } from "./insertHtmlBeforeEnd-Dmkf6cti.js";
import { t as r } from "./partial-Dx0l5SL8.js";
import { t as i } from "./querySelectorArray-DpCExRwK.js";
import { K as a } from "./constants-U9rLdBPe.js";
import { t as o } from "./getValue-BptaB3YA.js";
// src/modules/profile/ifSelf/profileAllyEnemy.js
function s(e) {
	return e ? "alliestotal" : "enemiestotal";
}
function c(e, t) {
	return t && t >= e ? `/${t}` : "";
}
function l(e, r) {
	let i = r.parentNode, l = t(a, i.nextElementSibling).length - 1;
	n(i, `<span class="fshBlue">&nbsp;${l.toString()}${c(l, o(s(e)))}</span>`);
}
function u() {
	let t = i("#profileLeftColumn strong");
	t.filter(e("Allies")).forEach(r(l, !0)), t.filter(e("Enemies")).forEach(r(l, !1));
}
export { u as default };

//# sourceMappingURL=profileAllyEnemy-Dw4qRjjV.js.map