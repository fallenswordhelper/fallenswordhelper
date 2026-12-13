import { t as e } from "./sendEvent-PavwS0SR.js";
import { t } from "./insertHtmlBeforeEnd-Dmkf6cti.js";
import { t as n } from "./hasClass-BvYrBVp7.js";
import { t as r } from "./getPlayerId-BAXGBRsp.js";
import { t as i } from "./openQuickBuffById-B0n-Bt1M.js";
// src/modules/common/doBuffLink.js
function a(e) {
	t(e.parentNode, " <button class=\"fshBl fshBls\">[b]</button>");
}
// src/modules/common/doBuffLinkClick.js
var o = (e) => n("fshBl", e) && e.previousElementSibling;
function s(t) {
	o(t.target) && (e("common", "doBuffLinkClick"), i(r(t.target.previousElementSibling.href)));
}
export { a as n, s as t };

//# sourceMappingURL=doBuffLinkClick-CuEesFS-.js.map