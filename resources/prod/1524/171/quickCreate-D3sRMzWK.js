import { L as e, bt as i, d as n, yt as r } from "./disclose-version-DPjHecZT.js";
import { t } from "./getElementById-Cbk_S2nL.js";
import { t as a } from "./layout-B0yvanw7.js";
import "./legacy-BdRjAOoW.js";
import { t as o } from "./sendEvent-BICvaXZw.js";
import { t as s } from "./QuickSelectClasses-uHKcoBNh.js";
// src/modules/auctionHouse/QuickCreate.svelte
function c(e, t) {
	i(t, !1), n(), s(e, {
		dispatchPerf: () => o("ahQuickCreate", "doPerf"),
		dispatchSelect: (e) => o("ahQuickCreate", "doSelect", e),
		dispatchToggle: () => o("ahQuickCreate", "toggleSelectST")
	}), r();
}
// src/modules/auctionHouse/quickCreate.js
var l = () => e(c, { target: a() });
function u() {
	t("auction-items") && l();
}
export { u as default };

//# sourceMappingURL=quickCreate-D3sRMzWK.js.map