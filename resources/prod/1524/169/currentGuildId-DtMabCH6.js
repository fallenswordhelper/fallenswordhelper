import { t as e } from "./getArrayByTagName-D6XYUcUV.js";
import { t } from "./getText-BSwwOoYz.js";
import { t as n } from "./regExpFirstCapture-C6YGwScK.js";
// src/modules/common/currentGuildId.js
var r = 0;
function i(e) {
	let i = n(/\sguildId: (?<id>\d{1,6}),/, t(e));
	i && (r = Number(i));
}
function a() {
	return r || e("script", document.body).forEach(i), r;
}
export { a as t };

//# sourceMappingURL=currentGuildId-DtMabCH6.js.map