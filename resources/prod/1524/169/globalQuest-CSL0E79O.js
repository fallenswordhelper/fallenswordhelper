import { t as e } from "./sendEvent-PavwS0SR.js";
import { t } from "./formToUrl-yxInu-HD.js";
import { t as n } from "./getElementsByTagName-BF7GXjp1.js";
import { t as r } from "./on-NnM1NZeI.js";
import { K as i } from "./constants-U9rLdBPe.js";
import { t as a } from "./layout-DMxM2dzA.js";
// src/modules/topRated/globalQuest.js
function o(n) {
	e("toprated", "globalQuestAllowBack"), t({ target: n.target.form });
}
function s(e) {
	let [t] = n("select", e);
	$(t).off(), r(a(), "change", o);
}
function c() {
	if (!a()) return;
	let e = n(i, a());
	e.length < 4 || s(e[3]);
}
export { c as default };

//# sourceMappingURL=globalQuest-CSL0E79O.js.map