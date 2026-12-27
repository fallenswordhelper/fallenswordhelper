import { t as e } from "./getValue-CioxCfDY.js";
import { t } from "./sendEvent-BICvaXZw.js";
import { t as u } from "./arrayFrom-BvkfFEPq.js";
import { t as r } from "./createAnchor-A2Tml6Cp.js";
import { t as i } from "./getArrayByClassName-Y30SIi-F.js";
import { t as m } from "./onclick-CPLOaS-S.js";
import { t as o } from "./partial-Dx0l5SL8.js";
import { t as s } from "./querySelectorArray-DJXTmWUP.js";
import { t as c } from "./regExpExec-BC8iIfmU.js";
import { t as l } from "./regExpFirstCapture-CngW5js5.js";
import { n, t as d } from "./ufsgMonsterLink-DNsZZrVv.js";
import { Pt as f, T, a, mt as h, nt as g } from "./constants-DcTCECZz.js";
import { t as _ } from "./layout-B0yvanw7.js";
import { t as v } from "./getElementsByClassName-atC5sv9x.js";
import { t as y } from "./getText-BSwwOoYz.js";
import { t as b } from "./hrefIs-CAjME22A.js";
import { t as x } from "./insertHtmlAfterEnd-BVuqBSyc.js";
import { t as S } from "./containsText-CUHBdO8H.js";
import { t as C } from "./parseDateAsTimestamp-DNAvK7qf.js";
import { t as w } from "./setValue-DbzygwI5.js";
// src/modules/news/addUfsgLinks.js
var p = /(?<a> titan has been spotted in )(?<b>[^!]+)(?<c>!)/, E = (e) => r({
	href: `${((e) => `${g}realms&search_name=${encodeURIComponent(e)}`)(e)}`,
	textContent: e,
	target: "_blank"
});
function D(e) {
	return p.test(e.lastChild.nodeValue);
}
function O(e) {
	return h.test(e.dataset.tipped);
}
function k(e) {
	let [, r, i] = u(e.childNodes), o = c(p, i.nodeValue), s = E(o[2]);
	e.replaceChildren(r, o[1], s), m(s, () => t("news", "Titan location link"));
}
// src/modules/news/injectHomePageTwoLink.js
var A = "News", j = "Updates", M = (e) => `View ${e} Page 2`, N = (e, t) => `&nbsp;<a href="${e}&page=2">${M(t)}</a>`, P = (e) => s("#pCC a").find(b(e)), 
// src/modules/news/lookForPvPLadder.js
F = (e) => S("PvP Ladder", e.children[1]), I = (e) => C(y(e.children[2]));
// src/modules/news/news.js
function L() {
	e("pageTwoLinks") && function() {
		let e = P(f);
		if (!e) return;
		x(e, N(f, j));
		let u = P(a);
		x(u, N(a, A));
		let r = v("news_left_column");
		r.length === 1 && m(r[0], (e) => {
			y(e.target) === M(j) && t(A, M(j)), y(e.target) === M(A) && t(A, M(A));
		});
	}(), e("addUfsgLinks") && (s(".news_body img[src*=\"/creatures/\"]").forEach(o(d, "news")), s(".news_body a[data-tipped*=\"/creatures/\"],.news_body_tavern a[data-tipped*=\"/creatures/\"]").filter(O).forEach((e) => {
		let t = l(h, e.dataset.tipped);
		n("news", t, e);
	}), i("news_body_tavern", _()).filter(D).forEach(k)), e("trackLadderReset") && function() {
		let t = i("news_head_tavern", _()).filter(F).map(I), u = Math.max.apply(null, t);
		u > e("lastLadderReset") && w(T, u);
	}();
}
export { L as default };

//# sourceMappingURL=news-DEX_n7WD.js.map