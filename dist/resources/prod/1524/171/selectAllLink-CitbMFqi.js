import { t } from "./sendEvent-BICvaXZw.js";
import { t as e } from "./createSpan-BUrD96vK.js";
import { t as n } from "./clickThis-RF-LbiGh.js";
import { t as r } from "./getElementById-Cbk_S2nL.js";
import { t as i } from "./getElementsByClassName-atC5sv9x.js";
import { t as a } from "./hrefIs-CAjME22A.js";
import { t as o } from "./insertElement-DgjegxFX.js";
import { t as s } from "./insertElementAfterBegin-CZqEtEWE.js";
import { t as c } from "./insertHtmlBeforeEnd-gTIzfWJW.js";
import { t as l } from "./onclick-CPLOaS-S.js";
import { t as u } from "./querySelectorArray-DJXTmWUP.js";
import { Z as d } from "./constants-DcTCECZz.js";
// src/modules/profile/ifSelf/selectAllLink.js
function f(t) {
	t.dispatchEvent(new MouseEvent("click", {
		bubbles: !0,
		cancelable: !0,
		ctrlKey: !0
	}));
}
function p() {
	t("profile", "select all");
	let e = r("backpack_tabs"), a = `#backpackTab_${i("tab-selected", e)[0]?.getAttribute("data-type")} li:not(.hcsPaginate_hidden) .backpackSlot:not(.fastDone)`, o = u(`${a} .backpackCheckbox:not(:disabled)`);
	o.length > 0 ? o.forEach(n) : u(`${a} .backpackItem`).forEach(f);
}
function m() {
	let t = u("#profileRightColumn a").find(a(d));
	if (!t) return;
	let n = e({
		className: "sendLink",
		textContent: "All"
	});
	l(n, p);
	let r = e({ innerHTML: "[&nbsp;" });
	o(r, n), c(r, "&nbsp;]&nbsp;"), s(t.parentNode, r);
}
export { m as default };

//# sourceMappingURL=selectAllLink-CitbMFqi.js.map