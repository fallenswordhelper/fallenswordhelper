import { t as e } from "./inventing-CFILotm7.js";
import { t } from "./_dataAccess-B1JXdQ9J.js";
import { t as c } from "./aGenericFallback-EmbOxh8K.js";
import { t as m } from "./dynamicAlert-Bv4llBvH.js";
import { t as i } from "./sendEvent-BICvaXZw.js";
import { t as a } from "./arrayFromRadioNodeList-kMegzvQ3.js";
import { t as o } from "./createSpan-BUrD96vK.js";
import { t as s } from "./closestTr-D0WlXh9x.js";
import { n, t as l } from "./selfIdIs-DX9CIOJs.js";
import { t as u } from "./insertElementAfter-BhmBIlh2.js";
import { t as d } from "./insertHtmlBeforeEnd-gTIzfWJW.js";
import { t as f } from "./on-NnM1NZeI.js";
import { t as p } from "./querySelector-BqTxtTyp.js";
import { r } from "./simpleCheckbox-OGt5tOYl.js";
import { t as h } from "./getCustomUrlParameter-BIwBWCXj.js";
import { t as g } from "./getValue-CioxCfDY.js";
import { t as _ } from "./setValue-DbzygwI5.js";
// src/modules/app/inventing/domoverecipes.js
function v(t, c) {
	return e({
		subcmd: "domoverecipes",
		target_folder_id: t,
		recipe_selected: c
	});
}
// src/modules/_dataAccess/daRecipeMove.js
function y(e, t) {
	return c({
		cmd: "inventing",
		subcmd: "domoverecipes",
		recipe_selected: t,
		target_folder_id: e
	}, "Selected recipes have been moved to the target folder.");
}
// src/modules/inventing/inventing.js
var b = "ajaxifyMoveRecipe", x = 0, S = [[l(b), function() {
	i("inventing", "toggle ajaxify pref"), x = !x, _(b, x);
}]];
function C(e) {
	e.parentNode.classList.add("fshRelative"), e.classList.add("hideCheckbox"), u(o({ className: "fshSpinner fshSpinner12" }), e);
}
function w(e) {
	let t = s(e);
	t && (t.nextElementSibling.remove(), t.remove());
}
function T(e) {
	e.classList.remove("hideCheckbox"), e.nextElementSibling.remove();
}
async function E(e, c) {
	i("inventing", "Move recipes by AJAX"), c.forEach(C), function(e, t) {
		t.s ? e.forEach(w) : (m(t.e.message), e.forEach(T));
	}(c, await function(e, c) {
		return t(v, y, e, c);
	}(e, c.map((e) => Number(e.value))));
}
function D(e) {
	if (!x) return;
	e.preventDefault();
	let t = function() {
		let e = p("#pCC img[src*=\"/folder_on.\"]").parentNode.href;
		return h(e, "folder_id");
	}(), { elements: c } = e.target, m = c.target_folder_id.value;
	t !== m && function(e, t) {
		let c = e["recipe_selected[]"];
		if (!c) return;
		let m = a(c).filter((e) => e.checked);
		m.length && E(t, m);
	}(c, m);
}
function O() {
	let e = p("input[value=\"Move Recipes\"]");
	e && (function(e) {
		d(e.parentNode, `&nbsp;&nbsp;${r(b)}`), f(e.parentNode, "change", n(S));
	}(e), x = g(b), f(e.form, "submit", D));
}
export { O as default };

//# sourceMappingURL=inventing-rnTpQxne.js.map