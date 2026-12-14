import { t as e } from "./sendEvent-DH5ZvYwi.js";
import { G as t, mt as n, nt as r } from "./constants-U9rLdBPe.js";
import { t as i } from "./createAnchor-B7axP26k.js";
import { t as a } from "./insertElement-DgjegxFX.js";
import { t as o } from "./insertElementBefore-Bjm5v3TW.js";
import { t as s } from "./onclick-DS2SxB93.js";
import { t as c } from "./regExpFirstCapture-C6YGwScK.js";
// src/modules/common/ufsgMonsterLink.js
function l(n, a, o) {
	let c = o ?? i({});
	return c.href = `${r}creatures${t}view&creature_id=${a}`, c.target = "_blank", s(c, () => e(n, "Ufsg link")), c;
}
function u(e, t) {
	let r = c(n, t.src);
	if (!r) return;
	let i = l(e, r);
	o(i, t), a(i, t);
}
export { l as n, u as t };

//# sourceMappingURL=ufsgMonsterLink-DqKoZbfJ.js.map