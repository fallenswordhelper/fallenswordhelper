import { t } from "./sendEvent-BICvaXZw.js";
import { t as e } from "./createAnchor-A2Tml6Cp.js";
import { t as n } from "./containsText-CUHBdO8H.js";
import { t as r } from "./getText-BSwwOoYz.js";
import { t as l } from "./insertElement-DgjegxFX.js";
import { t as a } from "./insertHtmlBeforeEnd-gTIzfWJW.js";
import { t as o } from "./onclick-CPLOaS-S.js";
import { t as s } from "./querySelector-BqTxtTyp.js";
import { t as c } from "./xPath-CTSbxW8P.js";
import { i } from "./constants-DcTCECZz.js";
// src/modules/guide/itemsView.js
var u = () => !c(".//*[text() = \"This item is bound\"]"), d = () => !n("Component", c(".//tr[td/b/text() = \"Type:\"]/td[2]")), f = (t) => `https://www.fallensword.com/${i}${t}`;
function p() {
	u() && d() && function(n) {
		if (!n) return;
		let s = e({
			href: f(r(n)),
			innerHTML: "<b class=\"fshBlue\">AH</b>",
			target: "_blank"
		});
		o(s, () => t("guide", "Item AH Link")), a(n.parentNode, " ["), l(n.parentNode, s), a(n.parentNode, "]");
	}(s(".tHeader")?.children?.[0]);
}
export { p as default };

//# sourceMappingURL=itemsView-DkIVN5CW.js.map