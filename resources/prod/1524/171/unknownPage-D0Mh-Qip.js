import { i, n, r, t } from "./injectQuestBookFull-C8pdd44a.js";
import { t as e } from "./getElementById-Cbk_S2nL.js";
import { t as a } from "./jQueryNotPresent-BYxVr5cR.js";
import { t as o } from "./querySelector-BqTxtTyp.js";
import { t as s } from "./xPath-CTSbxW8P.js";
import { t as c } from "./formatLocalDateTime-CN-1_RNU.js";
import { n as l, t as u } from "./buffReportParser-BWl7d8KG.js";
import { t as d } from "./partial-Dx0l5SL8.js";
import { et as f } from "./constants-DcTCECZz.js";
import { t as p } from "./getValue-CioxCfDY.js";
import { n as m, r as h } from "./idb-CURuRLpJ.js";
import { t as g } from "./devStdOut-DnXVAaPJ.js";
// src/modules/notepad/buffLog/updateBuffLog.js
var _ = (i) => ` ${i[0]} (${(
// src/modules/common/getStamAsString.js
function(i) {
	let n = l(i);
	return n ? n.stam.toString() : "-";
})(i[1])} stamina)<br>`, v = (i) => ` <span class="fshRed">${i[0]}</span><br>`;
function y(i, n) {
	let r = v(n);
	return n[1] && (r = _(n)), i + r;
}
async function b() {
	p("keepBuffLog") && function(i) {
		let n = c(/* @__PURE__ */ new Date()), r = u(document).map(d(y, n));
		h(f, r.reverse().join("") + i);
	}(await m("fsh_buffLog") ?? "");
}
// src/modules/chrome/unknownPage.js
var x = [
	[() => o(".news_left_column"), () => {
		i("unknown.news"), n();
	}],
	[() => e("quickbuff-report"), () => {
		i("unknown.buffLog.updateBuffLog"), b();
	}],
	[() => s("//td[.=\"Quest Name\"]"), () => {
		i("unknown.questBook.injectQuestBookFull"), t();
	}],
	[() => o("#pCC input[value=\"doinvent\"]"), () => {
		i("unknown.recipes.inventing"), r();
	}],
	[() => !1, () => {
		g("Fell through!");
	}]
];
function S() {
	if (a()) return;
	let i = x.find((i) => i[0]());
	i && i[1]();
}
export { S as default };

//# sourceMappingURL=unknownPage-D0Mh-Qip.js.map