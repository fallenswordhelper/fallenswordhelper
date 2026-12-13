import { L as e, _t as t, d as n, vt as r } from "./disclose-version-VpsR00ry.js";
import { t as i } from "./getElementById-Cbk_S2nL.js";
import { t as a } from "./layout-DMxM2dzA.js";
import "./calfSystem-D7CokTde.js";
import { t as o } from "./sendEvent-PavwS0SR.js";
import { t as s } from "./QuickSelectClasses-BkpEkdQH.js";
// src/modules/auctionHouse/QuickCreate.svelte
function c(e, i) {
	r(i, !1), n(), s(e, {
		dispatchPerf: () => o("ahQuickCreate", "doPerf"),
		dispatchSelect: (e) => o("ahQuickCreate", "doSelect", e),
		dispatchToggle: () => o("ahQuickCreate", "toggleSelectST")
	}), t();
}
// src/modules/auctionHouse/quickCreate.js
var l = () => e(c, { target: a() });
function u() {
	i("auction-items") && l();
}
export { u as default };

//# sourceMappingURL=quickCreate-hFKfsWGb.js.map