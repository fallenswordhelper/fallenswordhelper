import { t } from "./createStyle-hBkU64X_.js";
import { t as e } from "./getElementsByTagName-BF7GXjp1.js";
import { t as n } from "./getTextTrim-CdcfNgkx.js";
import { t as r } from "./insertElementBefore-CZYHIBiS.js";
import { t as i } from "./querySelector-BqTxtTyp.js";
import { t as a } from "./querySelectorArray-DJXTmWUP.js";
import { t as o } from "./trim-S2-B_FWF.js";
import { t as s } from "./setInnerHtml-0rYBKvhK.js";
import { K as c } from "./constants-DcTCECZz.js";
// src/modules/profile/updateStatistics.js
var l = ".profile-stat-bonus { font-size: x-small; }\n.fshCharStats { table-layout: fixed; }\n.fshCharStats td:first-of-type { width: 22%; }\n.fshCharStats td:nth-of-type(2) { width: 25%; }\n.fshCharStats td:nth-of-type(3) { width: 18%; }\n.fshCharStats td:nth-of-type(4) { width: 35%; }";
function u(t) {
	let [r, i] = e("td", t);
	s(`<span id="${r.id}">${o(r.innerHTML.replace(/&nbsp;/g, " "))}</span>${function(t) {
		let e = n(t);
		return e ? ` <div class="profile-stat-bonus">${e}</div>` : "";
	}(i)}`, t.parentNode);
}
var d = (t, e, n) => a(`${e}[${n}]`, t).forEach((t) => t.removeAttribute(n));
function f() {
	let e = i("#profileLeftColumn table");
	e && function(e) {
		e.classList.add("fshCharStats"), function(t) {
			d(t, "tr", "style"), d(t, "td", "width"), i("td[colspan]", t)?.removeAttribute("colspan");
		}(e), a(c, e).forEach(u), r(t(l), e);
	}(e);
}
export { f as default };

//# sourceMappingURL=updateStatistics-Hbiv3CIf.js.map