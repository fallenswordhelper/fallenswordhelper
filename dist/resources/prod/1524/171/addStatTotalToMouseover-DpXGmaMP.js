import { t } from "./arrayFrom-BvkfFEPq.js";
import { t as e } from "./createDiv-BVWB432F.js";
import { t as n } from "./closestTable-_21sCY9o.js";
import { t as r } from "./contains-CoftlbX1.js";
import { t as i } from "./getArrayByTagName-5RZa0gGo.js";
import { t as a } from "./getText-BSwwOoYz.js";
import { t as o } from "./getTextTrim-CdcfNgkx.js";
import { t as s } from "./insertHtmlBeforeBegin-5-zZpIxU.js";
import { t as c } from "./insertHtmlBeforeEnd-gTIzfWJW.js";
import { t as l } from "./partial-Dx0l5SL8.js";
function u(t, e, n) {
	let r = o(e.cells[0]).replace(":", "");
	return r && (t[r] = { ind: n }, e.cells[1] && a(e.cells[1]) && (t[r].value = Number(o(e.cells[1]).replace("+", "")))), t;
}
function d(t, e, n) {
	return e + (t[n]?.value ? t[n].value : 0);
}
function f(e) {
	let r = n(e), i = t(r.rows).reduce(u, {}), a = function(t) {
		return [
			"Attack",
			"Defense",
			"Armor",
			"Damage",
			"HP"
		].reduce(l(d, t), 0);
	}(i);
	s(i.Enhancements ? r.rows[i.Enhancements.ind - 1] : r.rows[r.rows.length - 1], `<tr class="fshDodgerBlue"><td>Stat Total:</td><td align="right">${a}&nbsp;</td></tr>`);
}
function p(t) {
	let n = e();
	return c(n, t), i("font", n).filter(r("Bonuses")).forEach(f), n.innerHTML;
}
function m(t) {
	t.url.startsWith("fetchitem") && (t.dataFilter = p);
}
function h() {
	$.ajaxPrefilter(m);
}
export { h as default };

//# sourceMappingURL=addStatTotalToMouseover-DpXGmaMP.js.map