import { t as e } from "./sendEvent-PavwS0SR.js";
import { n as t, t as n } from "./quickwear-ELEbHO0M.js";
import { t as r } from "./createSpan-CSxcKkV9.js";
import { t as i } from "./insertElement-DgjegxFX.js";
import { t as a } from "./insertElementAfterBegin-CbKwbRCy.js";
import { t as o } from "./insertHtmlBeforeEnd-Dmkf6cti.js";
import { t as s } from "./hrefIs-COBfB42f.js";
import { t as c } from "./onclick-DS2SxB93.js";
import { t as l } from "./querySelectorArray-DpCExRwK.js";
import { p as u } from "./constants-U9rLdBPe.js";
// src/modules/profile/ifSelf/quickWearLink.js
function d() {
	e("profile", "insertQuickWear"), t(n);
}
function f() {
	let e = l("#profileRightColumn a").find(s(`${u}profile&subcmd=togglesection&section_id=2`));
	if (!e) return;
	let t = r({ innerHTML: "[&nbsp;" }), n = r({
		className: "sendLink",
		innerHTML: "Quick&nbsp;Wear"
	});
	i(t, n), o(t, "&nbsp;]&nbsp;"), a(e.parentNode, t), c(n, d);
}
export { f as default };

//# sourceMappingURL=quickWearLink-Ct3Ez2o7.js.map