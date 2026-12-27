import { L as e, bt as i, d, yt as r } from "./disclose-version-DPjHecZT.js";
import { t } from "./querySelector-BqTxtTyp.js";
import { t as a } from "./layout-B0yvanw7.js";
import "./legacy-BdRjAOoW.js";
import { t as o } from "./sendEvent-BICvaXZw.js";
import { t as s } from "./QuickSelectClasses-uHKcoBNh.js";
import { t as c } from "./getElementById-Cbk_S2nL.js";
import { t as l } from "./insertElementAfter-BhmBIlh2.js";
import { t as u } from "./skipGamePrompts-D_nzsJoU.js";
import { t as n } from "./prefCheckbox-DKe2e4BT.js";
// src/modules/profile/dropitems/DropItems.svelte
function f(e, t) {
	i(t, !1), d(), s(e, {
		dispatchPerf: () => o("drop-items", "doPerf"),
		dispatchSelect: (e) => o("drop-items", "doSelect", e),
		dispatchToggle: () => o("drop-items", "toggleSelectST")
	}), r();
}
// src/modules/profile/dropitems/skipDestroyPrompts.js
var p = "disableDestroyPrompts", m = [/^Destroy \d+ items?\? This cannot be undone\./, /^Are you sure you want to destroy (this item|all items of this type)\?$/];
// src/modules/profile/dropitems/injectProfileDropItems.js
function h() {
	t(".backpack-manage-container") && (e(f, { target: a() }), function() {
		u(p, m);
		let e = c("drop-selected-items");
		if (!e) return;
		let i = n(p);
		i.classList.add("fshDestroyPref"), l(i, e);
	}());
}
export { h as default };

//# sourceMappingURL=injectProfileDropItems-BYEq7l4D.js.map