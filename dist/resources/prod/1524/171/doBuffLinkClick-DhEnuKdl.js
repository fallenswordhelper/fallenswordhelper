import { t } from "./sendEvent-BICvaXZw.js";
import { t as e } from "./insertHtmlBeforeEnd-gTIzfWJW.js";
import { t as n } from "./hasClass-BvYrBVp7.js";
import { t as r } from "./getPlayerId-DGzWwn3H.js";
import { t as i } from "./openQuickBuffById-D1dXkFGG.js";
// src/modules/common/doBuffLink.js
function a(t) {
	e(t.parentNode, " <button class=\"fshBl fshBls\">[b]</button>");
}
// src/modules/common/doBuffLinkClick.js
var o = (t) => n("fshBl", t) && t.previousElementSibling;
function s(e) {
	o(e.target) && (t("common", "doBuffLinkClick"), i(r(e.target.previousElementSibling.href)));
}
export { a as n, s as t };

//# sourceMappingURL=doBuffLinkClick-DhEnuKdl.js.map