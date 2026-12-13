import { t as e } from "./querySelector-BqTxtTyp.js";
import { t } from "./getUrlParameter-B_W3RTHs.js";
import { t as n } from "./getValue-BptaB3YA.js";
import { t as r } from "./sendEvent-PavwS0SR.js";
import { t as i } from "./arrayFrom-BvkfFEPq.js";
import { t as a } from "./cElement-BV_CYGPl.js";
import { t as o } from "./clickThis-RF-LbiGh.js";
import { t as s } from "./closestTable-BiLdpL7B.js";
import { t as c } from "./contains-CNcC6J7L.js";
import { t as l } from "./getArrayByClassName-NybifXES.js";
import { t as u } from "./insertElement-DgjegxFX.js";
import { t as d } from "./on-NnM1NZeI.js";
import { t as f } from "./partial-Dx0l5SL8.js";
import { t as p } from "./layout-DMxM2dzA.js";
import { t as m } from "./addLogColoring-Btl2Ae0d.js";
// src/modules/common/cElement/createTextArea.js
function h(e) {
	return a("textarea", e);
}
// src/modules/logs/addChatTextArea.js
function g(e) {
	r("guildChat", "removeCrlf"), e.value = e.value.replace(/\r\n|\n|\r/g, " ").replace(/'/g, "’").replace(/(?<a>^|\s)(?<b>")/g, "$1“").replace(/"/g, "”").replace("<", "＜");
}
var _ = (e) => {
	e.setAttribute("form", "dochat");
};
function v(e) {
	e.id = "dochat", i(e.elements).forEach(_);
}
function y(e, t) {
	let n = s(e);
	n.rows[0].cells[0].remove(), u(n.insertRow(-1).insertCell(-1), t), n.rows[0].cells[0].rowSpan = 2;
}
function b(e, t) {
	t.key === "Enter" && !t.shiftKey && (t.preventDefault(), r("guildChat", "Enter sends message"), o(e));
}
function x() {
	let e = h({
		className: "fshChatTextArea",
		maxLength: 512,
		name: "msg",
		required: !0
	});
	return _(e), e;
}
var S = () => !p() || l("header", p()).filter(c("Posted\xA0By")).length !== 1 || !n("enhanceChatTextEntry");
function C() {
	if (S()) return;
	let e = document.forms[0], { msg: t } = e.elements, [n, r] = i(e.elements).filter(({ name: e }) => e === "submit");
	if (!t || !n) return;
	v(e), y(n, r);
	let a = x();
	d(a, "keypress", f(b, n)), t.replaceWith(a), d(e, "submit", f(g, a));
}
// src/modules/logs/guildChat.js
function w() {
	let r = e("#pCC table table table table");
	if (!r) return;
	let i = t("chat_type") === "1" ? "Leader" : "Chat", a = r.rows[0].cells.length;
	m(i, 0, a);
	let o = a === 3 ? "fsh-guild-chat" : "fsh-guild-chat-action";
	n("wrapGuildChat") && r.classList.add(o);
}
function T() {
	C(), w();
}
export { T as default };

//# sourceMappingURL=guildChat-DcSDpunS.js.map