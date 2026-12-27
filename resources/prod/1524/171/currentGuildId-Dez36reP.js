import { t } from "./getArrayByTagName-5RZa0gGo.js";
import { t as e } from "./getText-BSwwOoYz.js";
import { t as n } from "./regExpFirstCapture-CngW5js5.js";
// src/modules/common/currentGuildId.js
var r = 0;
function i(t) {
	let i = n(/\sguildId: (?<id>\d{1,6}),/, e(t));
	i && (r = Number(i));
}
function a() {
	return r || t("script", document.body).forEach(i), r;
}
export { a as t };

//# sourceMappingURL=currentGuildId-Dez36reP.js.map