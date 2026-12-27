import { t as e } from "./guild-xgIbQHNI.js";
import { t } from "./_dataAccess-B1JXdQ9J.js";
import { t as n } from "./ranksView-B-p6dSUE.js";
import { t as r } from "./arrayFrom-BvkfFEPq.js";
import { t as i } from "./batch-BT2LG3jV.js";
import { t as a } from "./getText-BSwwOoYz.js";
import { t as o } from "./insertHtmlBeforeEnd-gTIzfWJW.js";
import { t as s } from "./jQueryNotPresent-BYxVr5cR.js";
import { t as c } from "./partial-Dx0l5SL8.js";
import { t as l } from "./layout-B0yvanw7.js";
import { t as u } from "./indexAjaxData-_I1Qu9UV.js";
import { t as d } from "./sendEvent-BICvaXZw.js";
import { t as f } from "./fsPostParam-NzVzX-lP.js";
import { t as p } from "./insertElementBefore-CZYHIBiS.js";
import { t as m } from "./onclick-CPLOaS-S.js";
import { t as h } from "./playerName-D9lJLxIB.js";
import { t as g } from "./toLowerCase-CGmpTCTz.js";
import { t as _ } from "./getValue-CioxCfDY.js";
import { t as v } from "./bitwiseAnd-Cv3nR4UG.js";
import { t as y } from "./createButton-CABWawdZ.js";
import { t as b } from "./createSpan-BUrD96vK.js";
import { t as x } from "./insertElement-DgjegxFX.js";
import { t as S } from "./insertHtmlAfterBegin-pPcBHyVi.js";
import { t as C } from "./once-CAhwqq6o.js";
import { t as w } from "./querySelector-BqTxtTyp.js";
import { t as T } from "./roundToString-fkTqr-YU.js";
import { t as E } from "./sum-TfpES_4G.js";
// src/modules/app/guild/ranks/ranks.js
function D(t) {
	return e({
		subcmd: "ranks",
		...t
	});
}
// src/modules/app/guild/ranks/position.js
function O(e, t) {
	return D({
		subcmd2: e,
		rank_id: t
	});
}
// src/modules/_dataAccess/daRankPosition.js
async function k(e, t) {
	return await u({
		cmd: "guild",
		subcmd: "ranks",
		subcmd2: e,
		rank_id: t
	}), { s: !0 };
}
// src/modules/guild/ranks/doButtons.js
var A = 0, j = (e) => ["Up", "Down"].includes(e.target.value);
function M(e) {
	j(e) && function(e) {
		let n = f(e.target, "rank_id");
		if (!n) return;
		d("ranks", "overrideUpDown");
		let r = e.target.parentNode.parentNode.parentNode, i = r.rowIndex + (e.target.value === "Up" ? -1 : 2);
		A >= Math.min(r.rowIndex, i) || i < 1 || i > r.parentNode.rows.length || function(e, n, r, i) {
			{
				let n = g(e.target.value);
				t(O, k, n, i);
			}
			let a = n.parentNode.rows[r];
			p(n, a);
			let o = e.target.value === "Up" ? -22 : 22;
			window.scrollBy(0, o), e.stopPropagation();
		}(e, r, i, n);
	}(e);
}
// src/modules/guild/ranks/weightings.js
var N = [
	[2, 5],
	[4, 4],
	[64, 5],
	[256, .1],
	[512, .2],
	[4096, .5],
	[32768, .2],
	[524288, .1],
	[65536, 5],
	[4194304, 4]
], P = (e, [, t]) => e + t - 1, F = (e) => T(((e) => N.filter(([t]) => v(e, t)).reduce(P, 0))(e) + (e >>> 0).toString(2).split("").map(Number).reduce(E, 0), 1);
function I(e, t) {
	let [n] = t.children, r = a(n.firstChild), i = e.find((e) => e && e.name === r);
	i && S(n, `<span class="fshBlue">(${F(i.permissions)}) Tax:(${i.tax ?? 0}%)</span> `);
}
function L(e, t) {
	d("ranks", "fetchRankData"), e.forEach(c(I, t));
}
function R(e, t) {
	let n = t.children[0], r = a(n), i = e.find((e) => e.name === r);
	if (i?.members.length) {
		let e = i.members.map((e) => e.name);
		(function(e, t) {
			t.includes(h()) && (A = e.rowIndex);
		})(t, e), o(n, ` <span class="fshBlue">- ${e.join(", ")}</span>`);
	}
}
async function z() {
	if (s()) return;
	let e = await t(D, n);
	e?.s && function(e) {
		let t = (
		// src/modules/guild/ranks/rank.js
		function() {
			let e = l().lastElementChild.previousElementSibling.rows?.[7]?.children[0]?.children[0]?.rows;
			if (e) return r(e);
		})();
		t && (i([
			3,
			t,
			1,
			c(R, e)
		]), function(e, t) {
			let n = w("#pCC a[href*=\"=ranks&subcmd2=add\"]");
			n && function(e, t, n) {
				let r = b({
					className: "fsh-weightings",
					innerHTML: "[ "
				}), i = y({
					className: "fshBl fsh-bli",
					textContent: "Get Rank Weightings"
				});
				C(i, "click", c(L, e, t)), x(r, i), o(r, " ]");
				let a = n.parentNode.parentNode;
				x(a, r);
			}(e, t, n);
		}(t, e), A && _("ajaxifyRankControls") && m(l(), M, !0));
	}(e.r);
}
export { z as default };

//# sourceMappingURL=rank-GsXkAuYf.js.map