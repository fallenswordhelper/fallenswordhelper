import { t as e } from "./getElementById-Cbk_S2nL.js";
import { t } from "./querySelectorArray-DpCExRwK.js";
import { t as n } from "./getValue-BptaB3YA.js";
// src/modules/guide/showAllQuestSteps.js
function r(e) {
	e.style.display = "block";
}
function i() {
	if (!n("showNextQuestSteps")) return;
	let i = e("next_stage_button");
	i && (t("div[id^=\"stage\"]").forEach(r), i.style.display = "none");
}
export { i as default };

//# sourceMappingURL=showAllQuestSteps-Dcrkbh0a.js.map