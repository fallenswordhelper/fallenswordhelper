import { t as e } from "./getValue-BptaB3YA.js";
import { t } from "./sendEvent-PavwS0SR.js";
import { t as n } from "./arrayFrom-BvkfFEPq.js";
import { t as r } from "./createAnchor-B7axP26k.js";
import { t as i } from "./getArrayByClassName-NybifXES.js";
import { t as a } from "./onclick-DS2SxB93.js";
import { t as o } from "./partial-Dx0l5SL8.js";
import { t as s } from "./querySelectorArray-DpCExRwK.js";
import { t as c } from "./regExpExec-BC8iIfmU.js";
import { t as l } from "./regExpFirstCapture-C6YGwScK.js";
import { n as u, t as d } from "./ufsgMonsterLink-jnG-a3Ut.js";
import { Pt as f, T as p, a as m, mt as h, nt as g } from "./constants-U9rLdBPe.js";
import { t as _ } from "./layout-DMxM2dzA.js";
import { t as v } from "./getElementsByClassName-atC5sv9x.js";
import { t as y } from "./getText-BSwwOoYz.js";
import { t as b } from "./hrefIs-COBfB42f.js";
import { t as x } from "./insertHtmlAfterEnd-DIXKU6LU.js";
import { t as S } from "./containsText-BLnQuYL9.js";
import { t as C } from "./parseDateAsTimestamp-CzH3MU4G.js";
import { t as w } from "./setValue-CM63wyqh.js";
// src/modules/news/addUfsgLinks.js
var T = /(?<a> titan has been spotted in )(?<b>[^!]+)(?<c>!)/, E = (e) => `${g}realms&search_name=${encodeURIComponent(e)}`, D = (e) => r({
	href: `${E(e)}`,
	textContent: e,
	target: "_blank"
});
function O(e) {
	return T.test(e.lastChild.nodeValue);
}
function k(e) {
	return h.test(e.dataset.tipped);
}
function A(e) {
	let [, r, i] = n(e.childNodes), o = c(T, i.nodeValue), s = D(o[2]);
	e.replaceChildren(r, o[1], s), a(s, () => t("news", "Titan location link"));
}
function j() {
	s(".news_body img[src*=\"/creatures/\"]").forEach(o(d, "news")), s(".news_body a[data-tipped*=\"/creatures/\"],.news_body_tavern a[data-tipped*=\"/creatures/\"]").filter(k).forEach((e) => {
		let t = l(h, e.dataset.tipped);
		u("news", t, e);
	}), i("news_body_tavern", _()).filter(O).forEach(A);
}
// src/modules/news/injectHomePageTwoLink.js
var M = "News", N = "Updates", P = (e) => `View ${e} Page 2`, F = (e, t) => `&nbsp;<a href="${e}&page=2">${P(t)}</a>`, I = (e) => s("#pCC a").find(b(e));
function L() {
	let e = I(f);
	if (!e) return;
	x(e, F(f, N));
	let n = I(m);
	x(n, F(m, M));
	let r = v("news_left_column");
	r.length === 1 && a(r[0], (e) => {
		y(e.target) === P(N) && t(M, P(N)), y(e.target) === P(M) && t(M, P(M));
	});
}
// src/modules/news/lookForPvPLadder.js
var R = (e) => S("PvP Ladder", e.children[1]), z = (e) => C(y(e.children[2]));
function B() {
	let t = i("news_head_tavern", _()).filter(R).map(z), n = Math.max.apply(null, t);
	n > e("lastLadderReset") && w(p, n);
}
// src/modules/news/news.js
function V() {
	e("pageTwoLinks") && L(), e("addUfsgLinks") && j(), e("trackLadderReset") && B();
}
export { V as default };

//# sourceMappingURL=news-DTAyGCGb.js.map