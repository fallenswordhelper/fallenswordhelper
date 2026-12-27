import { t } from "./getElementById-Cbk_S2nL.js";
import { t as e } from "./querySelectorArray-DJXTmWUP.js";
import { t as n } from "./getValue-CioxCfDY.js";
// src/modules/guide/showAllQuestSteps.js
function r(t) {
	t.style.display = "block";
}
function i() {
	if (!n("showNextQuestSteps")) return;
	let i = t("next_stage_button");
	i && (e("div[id^=\"stage\"]").forEach(r), i.style.display = "none");
}
export { i as default };

//# sourceMappingURL=showAllQuestSteps-BX7xK3BN.js.map