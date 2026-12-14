import { t as e } from "./sendEvent-DH5ZvYwi.js";
import { G as t, nt as n } from "./constants-U9rLdBPe.js";
import { t as r } from "./createAnchor-B7axP26k.js";
import { t as i } from "./insertElement-DgjegxFX.js";
import { t as a } from "./insertElementBefore-Bjm5v3TW.js";
import { t as o } from "./itemIdFromImg-BUKftsTt.js";
import { t as s } from "./onclick-DS2SxB93.js";
// src/modules/common/ufsgItemLink.js
function c(i, a) {
	let o = r({
		href: `${n}items${t}view&item_id=${a}`,
		target: "_blank"
	});
	return s(o, () => e(i, "Ufsg link")), o;
}
function l(e, t) {
	let n = o(t);
	if (!n) return;
	let r = c(e, n);
	a(r, t), i(r, t);
}
export { l as t };

//# sourceMappingURL=ufsgItemLink-Dma4VZZZ.js.map