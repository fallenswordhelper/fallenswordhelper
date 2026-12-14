import { t as e } from "./daLoadInventory-CnbiQAYU.js";
import { t } from "./flattenItems-Beesvu0m.js";
import { t as n } from "./createStyle-F58PAJ0O.js";
import { t as r } from "./getElementById-Cbk_S2nL.js";
import { t as i } from "./insertElement-DgjegxFX.js";
import { t as a } from "./jQueryPresent-DbEnGPBl.js";
import { t as o } from "./layout-DMxM2dzA.js";
// src/modules/hellforge.js
var s = ({ a: e }) => `div[id$="-highlight-${e}"] {
  background-color: rgba(255, 255, 0, 0.3);
}`;
async function c() {
	let r = await e();
	if (!r?.s) return;
	let a = t(r.r).filter(({ hf: e }) => e !== 5).filter(({ cf: e }) => e === 0).map(s).join("\n");
	i(o(), n(a));
}
function l() {
	let e = r("hellforge-items");
	a() && e && c();
}
export { l as default };

//# sourceMappingURL=hellforge-CseRmGq8.js.map