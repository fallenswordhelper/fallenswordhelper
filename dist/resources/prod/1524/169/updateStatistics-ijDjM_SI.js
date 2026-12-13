import { t as e } from "./createStyle-F58PAJ0O.js";
import { t } from "./getElementsByTagName-BF7GXjp1.js";
import { t as n } from "./getTextTrim-HQSCI6A3.js";
import { t as r } from "./insertElementBefore-Bjm5v3TW.js";
import { t as i } from "./querySelector-BqTxtTyp.js";
import { t as a } from "./querySelectorArray-DpCExRwK.js";
import { t as o } from "./trim-S2-B_FWF.js";
import { t as s } from "./setInnerHtml-0rYBKvhK.js";
import { K as c } from "./constants-U9rLdBPe.js";
// src/modules/profile/updateStatistics.js
var l = ".profile-stat-bonus { font-size: x-small; }\n.fshCharStats { table-layout: fixed; }\n.fshCharStats td:first-of-type { width: 22%; }\n.fshCharStats td:nth-of-type(2) { width: 25%; }\n.fshCharStats td:nth-of-type(3) { width: 18%; }\n.fshCharStats td:nth-of-type(4) { width: 35%; }";
function u(e) {
	let t = n(e);
	return t ? ` <div class="profile-stat-bonus">${t}</div>` : "";
}
function d(e) {
	let [n, r] = t("td", e);
	s(`<span id="${n.id}">${o(n.innerHTML.replace(/&nbsp;/g, " "))}</span>${u(r)}`, e.parentNode);
}
var f = (e, t, n) => a(`${t}[${n}]`, e).forEach((e) => e.removeAttribute(n));
function p(e) {
	f(e, "tr", "style"), f(e, "td", "width"), i("td[colspan]", e)?.removeAttribute("colspan");
}
function m(t) {
	t.classList.add("fshCharStats"), p(t), a(c, t).forEach(d), r(e(l), t);
}
function h() {
	let e = i("#profileLeftColumn table");
	e && m(e);
}
export { h as default };

//# sourceMappingURL=updateStatistics-ijDjM_SI.js.map