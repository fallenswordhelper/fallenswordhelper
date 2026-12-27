import { t } from "./querySelector-BqTxtTyp.js";
import { t as e } from "./getUrlParameter-C7ZlvKsp.js";
import { t as n } from "./getValue-CioxCfDY.js";
import { t as r } from "./sendEvent-BICvaXZw.js";
import { t as i } from "./arrayFrom-BvkfFEPq.js";
import { t as a } from "./cElement-C1nJaCWq.js";
import { t as o } from "./clickThis-RF-LbiGh.js";
import { t as s } from "./closestTable-_21sCY9o.js";
import { t as c } from "./contains-CoftlbX1.js";
import { t as l } from "./getArrayByClassName-Y30SIi-F.js";
import { t as u } from "./insertElement-DgjegxFX.js";
import { t as d } from "./on-NnM1NZeI.js";
import { t as f } from "./partial-Dx0l5SL8.js";
import { t as p } from "./layout-B0yvanw7.js";
import { t as m } from "./addLogColoring-DCmB5tz-.js";
// src/modules/logs/addChatTextArea.js
function h(t) {
	r("guildChat", "removeCrlf"), t.value = t.value.replace(/\r\n|\n|\r/g, " ").replace(/'/g, "’").replace(/(?<a>^|\s)(?<b>")/g, "$1“").replace(/"/g, "”").replace("<", "＜");
}
var g = (t) => {
	t.setAttribute("form", "dochat");
};
function _(t, e) {
	e.key === "Enter" && !e.shiftKey && (e.preventDefault(), r("guildChat", "Enter sends message"), o(t));
}
var v = () => !p() || l("header", p()).filter(c("Posted\xA0By")).length !== 1 || !n("enhanceChatTextEntry");
function y() {
	(function() {
		if (v()) return;
		let t = document.forms[0], { msg: e } = t.elements, [n, r] = i(t.elements).filter(({ name: t }) => t === "submit");
		if (!e || !n) return;
		t.id = "dochat", i(t.elements).forEach(g), function(t, e) {
			let n = s(t);
			n.rows[0].cells[0].remove(), u(n.insertRow(-1).insertCell(-1), e), n.rows[0].cells[0].rowSpan = 2;
		}(n, r);
		let o = function() {
			let t = (
			// src/modules/common/cElement/createTextArea.js
			function(t) {
				return a("textarea", t);
			})({
				className: "fshChatTextArea",
				maxLength: 512,
				name: "msg",
				required: !0
			});
			return g(t), t;
		}();
		d(o, "keypress", f(_, n)), e.replaceWith(o), d(t, "submit", f(h, o));
	})(), (
	// src/modules/logs/guildChat.js
	function() {
		let r = t("#pCC table table table table");
		if (!r) return;
		let i = e("chat_type") === "1" ? "Leader" : "Chat", a = r.rows[0].cells.length;
		m(i, 0, a);
		let o = a === 3 ? "fsh-guild-chat" : "fsh-guild-chat-action";
		n("wrapGuildChat") && r.classList.add(o);
	})();
}
export { y as default };

//# sourceMappingURL=guildChat-D-0vnejQ.js.map