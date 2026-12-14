import { t as e } from "./dialog-gRPGbLpJ.js";
import { t } from "./retryAjax-BDDIkWhO.js";
import { t as n } from "./sendEvent-DH5ZvYwi.js";
import { t as r } from "./clickThis-RF-LbiGh.js";
import { t as i } from "./closestTable-BiLdpL7B.js";
import { t as a } from "./getArrayByTagName-D6XYUcUV.js";
import { t as o } from "./InfoBoxFrom-Cjmw6UwO.js";
import { t as s } from "./insertHtmlBeforeEnd-Dmkf6cti.js";
import { t as c } from "./jQueryNotPresent-BrToAlml.js";
import { t as l } from "./onclick-DS2SxB93.js";
import { t as u } from "./querySelector-BqTxtTyp.js";
import { t as d } from "./setInnerHtml-0rYBKvhK.js";
import { t as f } from "./layout-DMxM2dzA.js";
// src/modules/mailbox/guildMailbox.js
function p(e) {
	let t = o(e), n = {
		r: 1,
		m: t
	};
	return t === "Item was transferred to the guild store!" && (n = {
		r: 0,
		m: ""
	}), n;
}
async function m(n) {
	let r = p(await t(n));
	return e(r);
}
function h(e, t) {
	t.r === 0 && d("<span class=\"fshGreen\">Taken</span>", i(e).nextElementSibling.rows[0].cells[0]);
}
async function g(e) {
	let { target: t } = e;
	t.tagName === "IMG" && (e.preventDefault(), n("guildMailbox", "Take Item"), h(t, await m(t.parentNode.href))), t.className === "sendLink" && a("img", f()).forEach(r);
}
function _() {
	c() || (l(f(), g), s(u("#pCC td[height=\"25\"]"), "<span class=\"sendLink\">Take All</span>"));
}
export { _ as default };

//# sourceMappingURL=guildMailbox-DXXJRriZ.js.map