import { t } from "./sendEvent-BICvaXZw.js";
import { G as e, mt as n, nt as r } from "./constants-DcTCECZz.js";
import { t as i } from "./createAnchor-A2Tml6Cp.js";
import { t as a } from "./insertElement-DgjegxFX.js";
import { t as o } from "./insertElementBefore-CZYHIBiS.js";
import { t as s } from "./onclick-CPLOaS-S.js";
import { t as c } from "./regExpFirstCapture-CngW5js5.js";
// src/modules/common/ufsgMonsterLink.js
function l(n, a, o) {
	let c = o ?? i({});
	return c.href = `${r}creatures${e}view&creature_id=${a}`, c.target = "_blank", s(c, () => t(n, "Ufsg link")), c;
}
function u(t, e) {
	let r = c(n, e.src);
	if (!r) return;
	let i = l(t, r);
	o(i, e), a(i, e);
}
export { l as n, u as t };

//# sourceMappingURL=ufsgMonsterLink-DNsZZrVv.js.map