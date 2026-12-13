import { i as e, n as t, r as n, t as r } from "./injectQuestBookFull-NSrEN-6s.js";
import { t as i } from "./getElementById-Cbk_S2nL.js";
import { t as a } from "./jQueryNotPresent-BrToAlml.js";
import { t as o } from "./querySelector-BqTxtTyp.js";
import { t as s } from "./xPath-C3l3ItdN.js";
import { t as c } from "./formatLocalDateTime-4iAJdpph.js";
import { n as l, t as u } from "./buffReportParser-Brw-p28N.js";
import { t as d } from "./partial-Dx0l5SL8.js";
import { et as f } from "./constants-U9rLdBPe.js";
import { t as p } from "./getValue-BptaB3YA.js";
import { n as m, r as h } from "./idb-Ddf5VgTI.js";
import { t as g } from "./devStdOut-DnXVAaPJ.js";
// src/modules/common/getStamAsString.js
function _(e) {
	let t = l(e);
	return t ? t.stam.toString() : "-";
}
// src/modules/notepad/buffLog/updateBuffLog.js
var v = (e) => ` ${e[0]} (${_(e[1])} stamina)<br>`, y = (e) => ` <span class="fshRed">${e[0]}</span><br>`;
function b(e, t) {
	let n = y(t);
	return t[1] && (n = v(t)), e + n;
}
function x(e) {
	let t = c(/* @__PURE__ */ new Date()), n = u(document).map(d(b, t));
	h(f, n.reverse().join("") + e);
}
async function S() {
	p("keepBuffLog") && x(await m("fsh_buffLog") ?? "");
}
// src/modules/chrome/unknownPage.js
var C = [
	[() => o(".news_left_column"), () => {
		e("unknown.news"), t();
	}],
	[() => i("quickbuff-report"), () => {
		e("unknown.buffLog.updateBuffLog"), S();
	}],
	[() => s("//td[.=\"Quest Name\"]"), () => {
		e("unknown.questBook.injectQuestBookFull"), r();
	}],
	[() => o("#pCC input[value=\"doinvent\"]"), () => {
		e("unknown.recipes.inventing"), n();
	}],
	[() => !1, () => {
		g("Fell through!");
	}]
];
function w() {
	if (a()) return;
	let e = C.find((e) => e[0]());
	e && e[1]();
}
export { w as default };

//# sourceMappingURL=unknownPage-CYb-yKJO.js.map