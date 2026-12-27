import { t as e } from "./createInput-jIufy6rq.js";
import { t } from "./functionPasses-Co3JWflT.js";
import { t as y } from "./getElementsByTagName-BF7GXjp1.js";
import { t as r } from "./getTextTrim-CdcfNgkx.js";
import { t as x } from "./insertElementAfterBegin-CZqEtEWE.js";
import { t as a } from "./jQueryPresent-DfPgNw1j.js";
import { t as o } from "./onclick-CPLOaS-S.js";
import { t as T } from "./layout-B0yvanw7.js";
import { t as c } from "./getProfile-DlJjjdgw.js";
import { t as l } from "./sendEvent-BICvaXZw.js";
import { t as u } from "./all-C4W50BcX.js";
import { t as d } from "./createSpan-BUrD96vK.js";
import { t as f } from "./closestTable-_21sCY9o.js";
import { t as p } from "./hideQTip-DFnp4Eit.js";
import { t as m } from "./querySelectorArray-DJXTmWUP.js";
import { St as h, it as g } from "./constants-DcTCECZz.js";
import { t as _ } from "./currentGuildId-Dez36reP.js";
import { t as v } from "./insertHtmlBeforeEnd-gTIzfWJW.js";
import { n, t as b } from "./isUndefined-ChcGs6y7.js";
import { i, n as S } from "./levelHighlight--emNp6Gv.js";
import { t as C } from "./onlineDot-Cf0Mu71Q.js";
import { t as w } from "./regExpFirstCapture-CngW5js5.js";
import { s } from "./now-DlWxc2Pp.js";
import { t as E } from "./getValue-CioxCfDY.js";
// src/modules/topRated/decoratePlayer.js
var D = null, O = 0, k = [
	() => (n(D) && (D = E("highlightPlayersNearMyLvl")), D),
	(e, t) => b(t) || t !== (O ||= _()),
	(e) => e.last_login >= s(),
	(e) => e.virtual_level >= S(),
	(e) => e.virtual_level <= i()
], 
// src/modules/topRated/findOnlinePlayers.js
A = (e) => [f(e), r(e)];
async function j([e, t]) {
	let y = await c(t);
	y && function(e, t) {
		let y = function(e) {
			if (e.rows[0].cells[0].children[0]) return Number(w(g, e.rows[0].cells[0].children[0].href));
		}(e);
		v(e.rows[0], `<td>${C({ last_login: t.last_login })}</td>`), function(e, t) {
			return k.every((y) => y(t, e));
		}(y, t) && e.parentNode.parentNode.classList.add("lvlHighlight");
	}(e, y);
}
async function M() {
	let e = m(h, T()).map(A);
	await u(e.map(j));
}
async function N(e) {
	l("toprated", "FindOnlinePlayers");
	let t = function(e) {
		p(e);
		let t = d({
			className: "fshCurveContainer fshTopListSpinner",
			innerHTML: "<div class=\"fshCurveEle fshCurveLbl fshOldSpinner\"></div>"
		});
		return e.parentNode.replaceChild(t, e), t;
	}(e.target);
	await M(), t.remove();
}
var P = [
	() => a(),
	() => T()?.children?.[0]?.rows?.length > 2,
	() => r(T().children[0].rows[1]).startsWith("Last Updated")
];
function F() {
	P.every(t) && (
	// src/modules/topRated/toprated.js
	function() {
		let t = y("td", T())[0];
		t.children[0].className = "fshTopListWrap";
		let r = e({
			id: "fshFindOnlinePlayers",
			className: "custombutton tip-static",
			type: "button",
			value: "Find Online Players",
			dataset: { tipped: "Fetch the online status of the top 250 players (warning ... takes a few seconds)." }
		});
		x(t, r), o(r, N);
	})();
}
export { F as default };

//# sourceMappingURL=toprated-BBUzccVH.js.map