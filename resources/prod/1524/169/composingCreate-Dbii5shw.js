import { t as e } from "./sendEvent-PavwS0SR.js";
import { t } from "./getElementById-Cbk_S2nL.js";
import { t as n } from "./getText-BSwwOoYz.js";
import { t as r } from "./on-NnM1NZeI.js";
import { t as i } from "./onclick-DS2SxB93.js";
// src/modules/composing/create/composingCreate.js
function a() {
	e("composingCreate", "setMaxVal");
	let r = t("composing-skill-level-input");
	r && (r.value = n(t("composing-skill-level-max")));
}
function o() {
	i(t("composing-add-skill"), a), r(t("composing-skill-select"), "change", a);
}
export { o as default };

//# sourceMappingURL=composingCreate-Dbii5shw.js.map