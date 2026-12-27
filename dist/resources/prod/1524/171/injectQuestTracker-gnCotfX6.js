import { t } from "./getElementsByTagName-BF7GXjp1.js";
import { t as e } from "./getText-BSwwOoYz.js";
import { t as s } from "./insertHtmlBeforeEnd-gTIzfWJW.js";
import { t as r } from "./onclick-CPLOaS-S.js";
import { t as i } from "./layout-B0yvanw7.js";
import { t as a } from "./getUrlParameter-C7ZlvKsp.js";
import { t as o } from "./getValue-CioxCfDY.js";
import { n, t as c } from "./questEvent-DEvaFFB0.js";
function l() {
	i() && ((
	// src/modules/questbook/injectQuestTracker.js
	function() {
		let e = o("lastActiveQuestPage");
		e.length > 0 && (t("a", i())[0].href = e);
	})(), function() {
		let o = t("td", i())[0];
		s(o, n(a("quest_id"), function(s) {
			let r = t("font", s);
			return r.length === 2 ? e(r[1]).replace(/"/g, "") : "";
		}(o))), r(o, c("Quest Tracker"));
	}());
}
export { l as default };

//# sourceMappingURL=injectQuestTracker-gnCotfX6.js.map