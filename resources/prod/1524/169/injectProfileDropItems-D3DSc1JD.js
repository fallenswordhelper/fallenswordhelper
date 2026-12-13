import { L as e, _t as t, d as n, vt as r } from "./disclose-version-VpsR00ry.js";
import { t as i } from "./querySelector-BqTxtTyp.js";
import { t as a } from "./layout-DMxM2dzA.js";
import "./calfSystem-D7CokTde.js";
import { t as o } from "./sendEvent-PavwS0SR.js";
import { t as s } from "./QuickSelectClasses-BkpEkdQH.js";
import { t as c } from "./getElementById-Cbk_S2nL.js";
import { t as l } from "./insertElementAfter-CNjgBdJ7.js";
import { t as u } from "./skipGamePrompts-DiCmO2hc.js";
import { t as d } from "./prefCheckbox-C3-W9UPd.js";
// src/modules/profile/dropitems/DropItems.svelte
function f(e, i) {
	r(i, !1), n(), s(e, {
		dispatchPerf: () => o("drop-items", "doPerf"),
		dispatchSelect: (e) => o("drop-items", "doSelect", e),
		dispatchToggle: () => o("drop-items", "toggleSelectST")
	}), t();
}
// src/modules/profile/dropitems/skipDestroyPrompts.js
var p = "disableDestroyPrompts", m = [/^Are you absolutely sure you wish to destroy the selected items\?$/, /^Are you sure you want to destroy (this item|all items of this type)\?$/];
function h() {
	u(p, m);
	let e = c("drop-selected-items");
	if (!e) return;
	let t = d(p);
	t.classList.add("fshDestroyPref"), l(t, e);
}
// src/modules/profile/dropitems/injectProfileDropItems.js
function g() {
	i(".backpack-manage-container") && (e(f, { target: a() }), h());
}
export { g as default };

//# sourceMappingURL=injectProfileDropItems-D3DSc1JD.js.map