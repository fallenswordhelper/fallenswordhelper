import { t } from "./sendEvent-BICvaXZw.js";
import { G as e, nt as n } from "./constants-DcTCECZz.js";
import { t as r } from "./createAnchor-A2Tml6Cp.js";
import { t as i } from "./insertElement-DgjegxFX.js";
import { t as a } from "./insertElementBefore-CZYHIBiS.js";
import { t as o } from "./itemIdFromImg-BUKftsTt.js";
import { t as s } from "./onclick-CPLOaS-S.js";
function c(c, l) {
	let u = o(l);
	if (!u) return;
	let d = (
	// src/modules/common/ufsgItemLink.js
	function(i, a) {
		let o = r({
			href: `${n}items${e}view&item_id=${a}`,
			target: "_blank"
		});
		return s(o, () => t(i, "Ufsg link")), o;
	})(c, u);
	a(d, l), i(d, l);
}
export { c as t };

//# sourceMappingURL=ufsgItemLink-DYI6_LCe.js.map