import { t as e } from "./createDiv-DF8LCUw0.js";
import { t } from "./getElementById-Cbk_S2nL.js";
import { t as n } from "./insertElement-DgjegxFX.js";
import { t as r } from "./jQueryNotPresent-BrToAlml.js";
import { t as i } from "./daLoadInventory-CnbiQAYU.js";
import { t as a } from "./flattenItems-Beesvu0m.js";
import { t as o } from "./sendEvent-DH5ZvYwi.js";
import { t as s } from "./layout-DMxM2dzA.js";
import { t as c } from "./clickThis-RF-LbiGh.js";
import { t as l } from "./fromEntries-COvL1suy.js";
import { t as u } from "./getArrayByClassName-NybifXES.js";
import { t as d } from "./insertHtmlBeforeEnd-Dmkf6cti.js";
import { t as f } from "./onclick-DS2SxB93.js";
import { t as p } from "./partial-Dx0l5SL8.js";
import { t as m } from "./skipGamePrompts-BmaYwTxD.js";
import { t as h } from "./prefCheckbox-C3-W9UPd.js";
// src/modules/common/perfFilter.js
var g = 0, _ = 0;
function v(e) {
	let t = e.id.replace(`${_}-item-`, "");
	g[t] && c(e);
}
function y(e) {
	o("perfFilter", e), u("selectable-item", t(`${_}-items`)).forEach(v);
}
function b(t) {
	let r = e({ className: "fshAC" });
	d(r, "<button class=\"fshBl\">Perfect</button>"), n(s(), r), f(r, p(y, t));
}
async function x(e) {
	if (r()) return;
	_ = e;
	let t = await i();
	t?.s && (g = l(a(t.r).filter(({ cf: e }) => e === 0).map(({ a: e }) => [e, 1])), b(e));
}
// src/modules/composing/breakdown/breakdown.js
var S = "disableBreakdownPrompts", C = [/^Are you sure you wish to break down the selected items\?$/];
function w() {
	let t = e({ className: "fshCenter" });
	n(t, h(S)), n(s(), t);
}
function T() {
	r() || t("breakdown-selected-items") && (x("composing"), m(S, C), w());
}
export { T as default };

//# sourceMappingURL=breakdown-Cjxznp0q.js.map