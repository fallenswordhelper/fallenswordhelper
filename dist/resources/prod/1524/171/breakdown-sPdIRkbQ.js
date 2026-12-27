import { t } from "./createDiv-BVWB432F.js";
import { t as e } from "./getElementById-Cbk_S2nL.js";
import { t as n } from "./insertElement-DgjegxFX.js";
import { t as r } from "./jQueryNotPresent-BYxVr5cR.js";
import { t as i } from "./daLoadInventory-LYwftLn5.js";
import { t as a } from "./flattenItems-eJ9j2wob.js";
import { t as o } from "./sendEvent-BICvaXZw.js";
import { t as s } from "./layout-B0yvanw7.js";
import { t as c } from "./clickThis-RF-LbiGh.js";
import { t as l } from "./fromEntries-PBgnAI6i.js";
import { t as u } from "./getArrayByClassName-Y30SIi-F.js";
import { t as d } from "./insertHtmlBeforeEnd-gTIzfWJW.js";
import { t as f } from "./onclick-CPLOaS-S.js";
import { t as p } from "./partial-Dx0l5SL8.js";
import { t as m } from "./skipGamePrompts-D_nzsJoU.js";
import { t as h } from "./prefCheckbox-DKe2e4BT.js";
// src/modules/common/perfFilter.js
var g = 0, _ = 0;
function v(t) {
	let e = t.id.replace(`${_}-item-`, "");
	g[e] && c(t);
}
function y(t) {
	o("perfFilter", t), u("selectable-item", e(`${_}-items`)).forEach(v);
}
async function b(e) {
	if (r()) return;
	_ = e;
	let o = await i();
	o?.s && (g = l(a(o.r).filter(({ cf: t }) => t === 0).map(({ a: t }) => [t, 1])), function(e) {
		let r = t({ className: "fshAC" });
		d(r, "<button class=\"fshBl\">Perfect</button>"), n(s(), r), f(r, p(y, e));
	}(e));
}
// src/modules/composing/breakdown/breakdown.js
var x = "disableBreakdownPrompts", S = [/^Are you sure you wish to break down the selected items\?$/];
function C() {
	r() || e("breakdown-selected-items") && (b("composing"), m(x, S), function() {
		let e = t({ className: "fshCenter" });
		n(e, h(x)), n(s(), e);
	}());
}
export { C as default };

//# sourceMappingURL=breakdown-sPdIRkbQ.js.map