import { t } from "./sendEvent-BICvaXZw.js";
import { n, t as e } from "./quickwear-O3vg31IV.js";
import { t as r } from "./createSpan-BUrD96vK.js";
import { t as i } from "./insertElement-DgjegxFX.js";
import { t as a } from "./insertElementAfterBegin-CZqEtEWE.js";
import { t as o } from "./insertHtmlBeforeEnd-gTIzfWJW.js";
import { t as s } from "./hrefIs-CAjME22A.js";
import { t as c } from "./onclick-CPLOaS-S.js";
import { t as l } from "./querySelectorArray-DJXTmWUP.js";
import { p as u } from "./constants-DcTCECZz.js";
// src/modules/profile/ifSelf/quickWearLink.js
function d() {
	t("profile", "insertQuickWear"), n(e);
}
function f() {
	let t = l("#profileRightColumn a").find(s(`${u}profile&subcmd=togglesection&section_id=2`));
	if (!t) return;
	let n = r({ innerHTML: "[&nbsp;" }), e = r({
		className: "sendLink",
		innerHTML: "Quick&nbsp;Wear"
	});
	i(n, e), o(n, "&nbsp;]&nbsp;"), a(t.parentNode, n), c(e, d);
}
export { f as default };

//# sourceMappingURL=quickWearLink-BLLyIW0A.js.map