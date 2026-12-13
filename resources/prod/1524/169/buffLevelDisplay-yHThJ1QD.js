import { t as e } from "./insertHtmlAfterBegin-Dy5PrQfj.js";
import { t } from "./querySelectorArray-DpCExRwK.js";
import { t as n } from "./regExpFirstCapture-C6YGwScK.js";
// src/modules/profile/buffLevelDisplay.js
var r = "#profileRightColumn img[src*=\"/skills/\"]";
function i(t) {
	let r = n(/Level: (?<lvl>\d+)/, t.dataset.tipped);
	if (!r) return;
	let i = t.nextElementSibling;
	t.nextElementSibling || (i = t.parentNode.nextElementSibling), e(i, `<b>(${r})</b><br>`);
}
function a() {
	t(r).forEach(i);
}
export { a as default };

//# sourceMappingURL=buffLevelDisplay-yHThJ1QD.js.map