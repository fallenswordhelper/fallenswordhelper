import { t } from "./sendEvent-BICvaXZw.js";
import { t as e } from "./createAnchor-A2Tml6Cp.js";
import { t as n } from "./createDiv-BVWB432F.js";
import { t as r } from "./currentGuildId-Dez36reP.js";
import { t as i } from "./insertElement-DgjegxFX.js";
import { t as a } from "./insertTextBeforeEnd-BRYu63Cm.js";
import { t as o } from "./onclick-CPLOaS-S.js";
import { t as s } from "./partial-Dx0l5SL8.js";
import { t as c } from "./querySelectorAll-tFTBFfVq.js";
import { t as l } from "./ufsgMonsterLink-DNsZZrVv.js";
import { Ot as u } from "./constants-DcTCECZz.js";
import { t as d } from "./layout-B0yvanw7.js";
function f() {
	d() && ((
	// src/modules/injectTitan.js
	function() {
		if (!r()) return;
		let s = e({
			href: u,
			textContent: "Scout Tower"
		});
		o(s, () => t("titan", "scout tower"));
		let c = n({
			className: "fshBold fshCenter",
			textContent: "[ "
		});
		i(c, s), a(c, " ]"), i(d().children[0].rows[2].cells[0], c);
	})(), c("#pCC table table img[src*=\"/creatures/\"]").forEach(s(l, "titan-log")));
}
export { f as default };

//# sourceMappingURL=injectTitan-B-bFppsa.js.map