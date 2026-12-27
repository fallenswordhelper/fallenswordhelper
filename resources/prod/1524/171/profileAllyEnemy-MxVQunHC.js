import { t } from "./contains-CoftlbX1.js";
import { t as e } from "./getElementsByTagName-BF7GXjp1.js";
import { t as n } from "./insertHtmlBeforeEnd-gTIzfWJW.js";
import { t as r } from "./partial-Dx0l5SL8.js";
import { t as i } from "./querySelectorArray-DJXTmWUP.js";
import { K as a } from "./constants-DcTCECZz.js";
import { t as o } from "./getValue-CioxCfDY.js";
function s(t, r) {
	let i = r.parentNode, s = e(a, i.nextElementSibling).length - 1;
	n(i, `<span class="fshBlue">&nbsp;${s.toString()}${function(t, e) {
		return e && e >= t ? `/${e}` : "";
	}(s, o(t ? "alliestotal" : "enemiestotal"))}</span>`);
}
function c() {
	let e = i("#profileLeftColumn strong");
	e.filter(t("Allies")).forEach(r(s, !0)), e.filter(t("Enemies")).forEach(r(s, !1));
}
export { c as default };

//# sourceMappingURL=profileAllyEnemy-MxVQunHC.js.map