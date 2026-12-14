import { t as e } from "./sendEvent-DH5ZvYwi.js";
import { t } from "./createSpan-CSxcKkV9.js";
import { t as n } from "./clickThis-RF-LbiGh.js";
import { t as r } from "./getElementById-Cbk_S2nL.js";
import { t as i } from "./getElementsByClassName-atC5sv9x.js";
import { t as a } from "./hrefIs-COBfB42f.js";
import { t as o } from "./insertElement-DgjegxFX.js";
import { t as s } from "./insertElementAfterBegin-CbKwbRCy.js";
import { t as c } from "./insertHtmlBeforeEnd-Dmkf6cti.js";
import { t as l } from "./onclick-DS2SxB93.js";
import { t as u } from "./querySelectorArray-DpCExRwK.js";
import { Z as d } from "./constants-U9rLdBPe.js";
// src/modules/profile/ifSelf/selectAllLink.js
function f(e) {
	e.dispatchEvent(new MouseEvent("click", {
		bubbles: !0,
		cancelable: !0,
		ctrlKey: !0
	}));
}
function p() {
	e("profile", "select all");
	let t = r("backpack_tabs"), a = `#backpackTab_${i("tab-selected", t)[0]?.getAttribute("data-type")} li:not(.hcsPaginate_hidden) .backpackSlot:not(.fastDone)`, o = u(`${a} .backpackCheckbox:not(:disabled)`);
	o.length > 0 ? o.forEach(n) : u(`${a} .backpackItem`).forEach(f);
}
function m() {
	let e = u("#profileRightColumn a").find(a(d));
	if (!e) return;
	let n = t({
		className: "sendLink",
		textContent: "All"
	});
	l(n, p);
	let r = t({ innerHTML: "[&nbsp;" });
	o(r, n), c(r, "&nbsp;]&nbsp;"), s(e.parentNode, r);
}
export { m as default };

//# sourceMappingURL=selectAllLink-C3Q569Zd.js.map