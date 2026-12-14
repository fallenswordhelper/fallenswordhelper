import { t as e } from "./sendEvent-DH5ZvYwi.js";
import { t } from "./createAnchor-B7axP26k.js";
import { t as n } from "./containsText-BLnQuYL9.js";
import { t as r } from "./getText-BSwwOoYz.js";
import { t as i } from "./insertElement-DgjegxFX.js";
import { t as a } from "./insertHtmlBeforeEnd-Dmkf6cti.js";
import { t as o } from "./onclick-DS2SxB93.js";
import { t as s } from "./querySelector-BqTxtTyp.js";
import { t as c } from "./xPath-C3l3ItdN.js";
import { i as l } from "./constants-U9rLdBPe.js";
// src/modules/guide/itemsView.js
var u = () => !c(".//*[text() = \"This item is bound\"]"), d = () => !n("Component", c(".//tr[td/b/text() = \"Type:\"]/td[2]")), f = (e) => `https://www.fallensword.com/${l}${e}`;
function p(n) {
	if (!n) return;
	let s = t({
		href: f(r(n)),
		innerHTML: "<b class=\"fshBlue\">AH</b>",
		target: "_blank"
	});
	o(s, () => e("guide", "Item AH Link")), a(n.parentNode, " ["), i(n.parentNode, s), a(n.parentNode, "]");
}
function m() {
	u() && d() && p(s(".tHeader")?.children?.[0]);
}
export { m as default };

//# sourceMappingURL=itemsView-DX4_Xdib.js.map