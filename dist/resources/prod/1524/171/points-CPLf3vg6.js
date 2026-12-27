import { t as e } from "./getUrlParameter-C7ZlvKsp.js";
import { t } from "./sendEvent-BICvaXZw.js";
import { t as y } from "./createSpan-BUrD96vK.js";
import { t as r } from "./closestTr-D0WlXh9x.js";
import { t as i } from "./getElementById-Cbk_S2nL.js";
import { t as a } from "./getText-BSwwOoYz.js";
import { t as o } from "./insertElement-DgjegxFX.js";
import { t as s } from "./insertTextBeforeEnd-BRYu63Cm.js";
import { t as c } from "./numberIsNaN-CUzBEpyj.js";
import { t as l } from "./on-NnM1NZeI.js";
import { t as u } from "./partial-Dx0l5SL8.js";
import { t as d } from "./querySelector-BqTxtTyp.js";
import { t as f } from "./querySelectorArray-DJXTmWUP.js";
import { t as g } from "./regExpFirstCapture-CngW5js5.js";
import { t as m } from "./setInnerHtml-0rYBKvhK.js";
import { t as h } from "./setText-BSCZj5zO.js";
import { p } from "./constants-DcTCECZz.js";
import { t as _ } from "./intValue-BdBzlTCl.js";
import { t as v } from "./setValue-DbzygwI5.js";
import { n } from "./system-BuxcID9h.js";
import { t as b } from "./upgradeAlert-j0h1cCBz.js";
// src/modules/upgrades.js
var x = 0, S = 0, C = {};
function w(e, t) {
	return a(t).includes(e);
}
function T(e) {
	return x.find(u(w, e));
}
function E(e, t, y) {
	if (!C[e][y]) {
		let r = function(e, t) {
			return t === "amount" ? RegExp(`\\+(\\d+) ${e}`) : /(?<cost>\d{1,3})\xA0/u;
		}(e, y), i = g(r, a(t));
		C[e][y] = i;
	}
	return C[e][y];
}
function D(e, r, i) {
	t("upgrades", "updateStamCount");
	let { target: a } = i, l = Number(a.value), u = function(e, t) {
		if (C[e] || (C[e] = {}), !C[e].span) {
			let r = y();
			s(t, " "), o(t, r), C[e].span = r;
		}
		return C[e].span;
	}(e, r);
	c(l) || l === 0 ? u.className = "fshHide" : function(e, t, y, r) {
		let i = E(e, t, "amount"), a = E(e, t.nextElementSibling, "cost"), o = Math.floor(S / a) * i;
		y * a <= S ? (o = y * i, r.className = "fshBlue") : r.className = "fshRed", h(`(+${o} stamina)`, r);
	}(e, r, l, u);
}
function O(e) {
	let t = T(e);
	l(d("input[name=\"quantity\"]", r(t)), "keyup", u(D, e, t));
}
function k(e, t) {
	let y = T(e).nextElementSibling.nextElementSibling;
	if (y) {
		let e = Number(g(/(?<value>\d{1,3}) \/ 115/, y.innerHTML));
		v(t, e + 5);
	}
}
// src/modules/chrome/pageSwitcher/points.js
function A() {
	e("type") === "1" ? b() : (x = f("#pCC > table:last-of-type > tbody > tr:nth-child(even) > td:first-child")).length < 1 || (k("+1 Max Allies", "alliestotal"), k("+1 Max Enemies", "enemiestotal"), S = _(a(i("statbar-fsp"))), O("Current"), O("Maximum"), m(`<a href="${n}${p}marketplace">Sell at Marketplace</a>`, T("Gold").nextElementSibling.nextElementSibling.nextElementSibling));
}
export { A as default };

//# sourceMappingURL=points-CPLf3vg6.js.map