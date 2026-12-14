import { t as e } from "./getTextTrim-HQSCI6A3.js";
import { t } from "./hrefIs-COBfB42f.js";
import { t as n } from "./querySelectorArray-DpCExRwK.js";
import { Ct as r } from "./constants-U9rLdBPe.js";
// src/modules/profile/highlightPvpProtection.js
function i() {
	let i = n("#profileLeftColumn a").find(t(r));
	i && e(i.parentNode.nextSibling) !== "N/A" && i.parentNode.parentNode.classList.add("fshPvpWarn");
}
export { i as default };

//# sourceMappingURL=highlightPvpProtection-nqkgVmQ7.js.map