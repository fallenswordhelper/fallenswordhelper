import { t } from "./insertHtmlAfterBegin-pPcBHyVi.js";
import { t as e } from "./querySelectorArray-DJXTmWUP.js";
import { t as n } from "./regExpFirstCapture-CngW5js5.js";
// src/modules/profile/buffLevelDisplay.js
var r = "#profileRightColumn img[src*=\"/skills/\"]";
function i(e) {
	let r = n(/Level: (?<lvl>\d+)/, e.dataset.tipped);
	if (!r) return;
	let i = e.nextElementSibling;
	e.nextElementSibling || (i = e.parentNode.nextElementSibling), t(i, `<b>(${r})</b><br>`);
}
function a() {
	e(r).forEach(i);
}
export { a as default };

//# sourceMappingURL=buffLevelDisplay-DeR9g_pT.js.map