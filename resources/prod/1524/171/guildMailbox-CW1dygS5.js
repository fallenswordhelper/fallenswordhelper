import { t } from "./dialog-Q9qrEKRj.js";
import { t as e } from "./retryAjax-z3uZ3mK3.js";
import { t as n } from "./sendEvent-BICvaXZw.js";
import { t as r } from "./clickThis-RF-LbiGh.js";
import { t as i } from "./closestTable-_21sCY9o.js";
import { t as a } from "./getArrayByTagName-5RZa0gGo.js";
import { t as o } from "./InfoBoxFrom-i_wUviPT.js";
import { t as s } from "./insertHtmlBeforeEnd-gTIzfWJW.js";
import { t as c } from "./jQueryNotPresent-BYxVr5cR.js";
import { t as l } from "./onclick-CPLOaS-S.js";
import { t as u } from "./querySelector-BqTxtTyp.js";
import { t as d } from "./setInnerHtml-0rYBKvhK.js";
import { t as f } from "./layout-B0yvanw7.js";
async function p(n) {
	let r = (
	// src/modules/mailbox/guildMailbox.js
	function(t) {
		let e = o(t), n = {
			r: 1,
			m: e
		};
		return e === "Item was transferred to the guild store!" && (n = {
			r: 0,
			m: ""
		}), n;
	})(await e(n));
	return t(r);
}
async function m(t) {
	let { target: e } = t;
	e.tagName === "IMG" && (t.preventDefault(), n("guildMailbox", "Take Item"), function(t, e) {
		e.r === 0 && d("<span class=\"fshGreen\">Taken</span>", i(t).nextElementSibling.rows[0].cells[0]);
	}(e, await p(e.parentNode.href))), e.className === "sendLink" && a("img", f()).forEach(r);
}
function h() {
	c() || (l(f(), m), s(u("#pCC td[height=\"25\"]"), "<span class=\"sendLink\">Take All</span>"));
}
export { h as default };

//# sourceMappingURL=guildMailbox-CW1dygS5.js.map