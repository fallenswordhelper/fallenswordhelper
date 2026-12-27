import { t } from "./sendEvent-BICvaXZw.js";
import { t as e } from "./formToUrl-BQfdMaAC.js";
import { t as n } from "./getElementsByTagName-BF7GXjp1.js";
import { t as r } from "./on-NnM1NZeI.js";
import { K as i } from "./constants-DcTCECZz.js";
import { t as a } from "./layout-B0yvanw7.js";
// src/modules/topRated/globalQuest.js
function o(n) {
	t("toprated", "globalQuestAllowBack"), e({ target: n.target.form });
}
function s() {
	if (!a()) return;
	let t = n(i, a());
	t.length < 4 || function(t) {
		let [e] = n("select", t);
		$(e).off(), r(a(), "change", o);
	}(t[3]);
}
export { s as default };

//# sourceMappingURL=globalQuest-f1KCX7Hf.js.map