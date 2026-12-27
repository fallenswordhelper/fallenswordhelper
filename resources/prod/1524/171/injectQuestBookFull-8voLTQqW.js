import { t as e } from "./getElementsByTagName-BF7GXjp1.js";
import { t } from "./interceptSubmit-D2k79xmv.js";
import { t as h } from "./partial-Dx0l5SL8.js";
import { K as r } from "./constants-DcTCECZz.js";
import { t as i } from "./layout-B0yvanw7.js";
import { t as a } from "./getValue-CioxCfDY.js";
import { t as o } from "./setValue-DbzygwI5.js";
import { t as s } from "./dataRows-Qd_FgmRu.js";
import { t as c } from "./getTextTrim-CdcfNgkx.js";
import { t as l } from "./hideElement-Bfb_GUq8.js";
import { t as u } from "./onclick-CPLOaS-S.js";
import { t as d } from "./replaceDoubleSpace-DjVU_D-l.js";
import { t as f } from "./setInnerHtml-0rYBKvhK.js";
import { t as p } from "./getCustomUrlParameter-BIwBWCXj.js";
import { t as m } from "./shouldBeArray-DJg4MMj-.js";
import { n, t as g } from "./questEvent-DEvaFFB0.js";
function _(e, t) {
	let h = d(c(t.cells[0]));
	if (e.includes(h)) {
		let e = t;
		l(e);
		for (let t = 0; t < 3; t++) e = e.nextElementSibling, l(e);
	}
	let r = p(t.cells[0].children[0].href, "quest_id");
	f(n(r, h), t.cells[4]);
}
// src/modules/questbook/injectQuestBookFull.js
var v = 0, y = 0, b = 0, x = 0, S = 0, C = 0, w = [
	0,
	3,
	0,
	1,
	2
], T = [
	"lastNormalActiveQuestPage",
	"lastNormalCompletedQuestPage",
	"lastNormalNotStartedQuestPage",
	"lastSeasonalActiveQuestPage",
	"lastSeasonalCompletedQuestPage",
	"lastSeasonalNotStartedQuestPage"
];
function E(e, t, h, r) {
	return e[r].children[0].getAttribute("color") === "#FF0000" ? t + h : t;
}
function D(e) {
	return a(e);
}
function O(e, t) {
	t.length > 0 && e.setAttribute("href", t);
}
function k(e, t) {
	O(b, e[t]), O(x, e[t + 1]), O(S, e[t + 2]);
}
function A() {
	t(), a("storeLastQuestPage") && (function() {
		let t = e("a", i());
		[v, y, b, x, S] = t, C = w.reduce(h(E, t), 0);
	}(), function() {
		let e = window.location.search;
		o("lastActiveQuestPage", e), o(T[C], e);
	}(), function() {
		let e = T.map(D), t = [
			e[3],
			e[4],
			e[5],
			e[0],
			e[1],
			e[2]
		];
		C < 3 ? (O(y, t[C]), k(e, 0)) : (O(v, t[C]), k(e, 3));
	}());
	let c = e(r, i())[5];
	c && function(e) {
		let t = a("hideQuests") ? m("hideQuestNames") : [];
		s(e, 5, 0).forEach(h(_, t)), u(e, g("Quest Book"));
	}(c);
}
export { A as default };

//# sourceMappingURL=injectQuestBookFull-8voLTQqW.js.map