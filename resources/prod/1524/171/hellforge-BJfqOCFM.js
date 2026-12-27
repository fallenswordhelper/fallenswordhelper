import { t } from "./daLoadInventory-LYwftLn5.js";
import { t as e } from "./flattenItems-eJ9j2wob.js";
import { t as n } from "./createStyle-hBkU64X_.js";
import { t as r } from "./getElementById-Cbk_S2nL.js";
import { t as i } from "./insertElement-DgjegxFX.js";
import { t as a } from "./jQueryPresent-DfPgNw1j.js";
import { t as o } from "./layout-B0yvanw7.js";
// src/modules/hellforge.js
var s = ({ a: t }) => `div[id$="-highlight-${t}"] {
  background-color: rgba(255, 255, 0, 0.3);
}`;
async function c() {
	let r = await t();
	if (!r?.s) return;
	let a = e(r.r).filter(({ hf: t }) => t !== 5).filter(({ cf: t }) => t === 0).map(s).join("\n");
	i(o(), n(a));
}
function l() {
	let t = r("hellforge-items");
	a() && t && c();
}
export { l as default };

//# sourceMappingURL=hellforge-BJfqOCFM.js.map