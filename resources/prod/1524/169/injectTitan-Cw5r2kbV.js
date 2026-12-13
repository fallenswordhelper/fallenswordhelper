import { t as e } from "./sendEvent-PavwS0SR.js";
import { t } from "./createAnchor-B7axP26k.js";
import { t as n } from "./createDiv-DF8LCUw0.js";
import { t as r } from "./currentGuildId-DtMabCH6.js";
import { t as i } from "./insertElement-DgjegxFX.js";
import { t as a } from "./insertTextBeforeEnd-Cl3Gm3Vc.js";
import { t as o } from "./onclick-DS2SxB93.js";
import { t as s } from "./partial-Dx0l5SL8.js";
import { t as c } from "./querySelectorAll-tFTBFfVq.js";
import { t as l } from "./ufsgMonsterLink-jnG-a3Ut.js";
import { Ot as u } from "./constants-U9rLdBPe.js";
import { t as d } from "./layout-DMxM2dzA.js";
// src/modules/injectTitan.js
function f() {
	if (!r()) return;
	let s = t({
		href: u,
		textContent: "Scout Tower"
	});
	o(s, () => e("titan", "scout tower"));
	let c = n({
		className: "fshBold fshCenter",
		textContent: "[ "
	});
	i(c, s), a(c, " ]"), i(d().children[0].rows[2].cells[0], c);
}
function p() {
	c("#pCC table table img[src*=\"/creatures/\"]").forEach(s(l, "titan-log"));
}
function m() {
	d() && (f(), p());
}
export { m as default };

//# sourceMappingURL=injectTitan-Cw5r2kbV.js.map