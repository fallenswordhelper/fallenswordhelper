import { t } from "./indexAjaxDoc-NX5PympK.js";
import { t as e } from "./profile-DJG4qtVZ.js";
import { t as n } from "./infoBox-SZwQIBLt.js";
import { t as r } from "./_dataAccess-B1JXdQ9J.js";
import { t as i } from "./sendEvent-BICvaXZw.js";
import { t as a } from "./createButton-CABWawdZ.js";
import { t as o } from "./createDiv-BVWB432F.js";
import { t as s } from "./getArrayByTagName-5RZa0gGo.js";
import { t as c } from "./getElementById-Cbk_S2nL.js";
import { t as l } from "./insertElement-DgjegxFX.js";
import { t as u } from "./insertTextBeforeEnd-BRYu63Cm.js";
import { t as d } from "./onclick-CPLOaS-S.js";
import { t as f } from "./regExpFirstCapture-CngW5js5.js";
import { t as p } from "./setInnerHtml-0rYBKvhK.js";
// src/modules/app/profile/unequipitem.js
function m(t) {
	return e({
		subcmd: "unequipitem",
		inventory_id: t
	});
}
async function h(e) {
	let r = await t({
		cmd: "profile",
		subcmd: "unequipitem",
		inventory_id: e
	});
	return r ? (
	// src/modules/_dataAccess/daUnequipItem.js
	function(t) {
		let e = n(t);
		return e ? {
			e: { message: e },
			s: !1
		} : { s: !0 };
	})(r) : { s: !1 };
}
// src/modules/profile/ifSelf/nekidBtn.js
var g = 0;
async function _(t) {
	let e = f(/inventory_id=(?<id>\d+)/, t.href);
	e && function(t, e) {
		e?.s && p("", t.parentNode);
	}(t, await function(t) {
		return r(m, h, t);
	}(e));
}
function v() {
	i("profile", "nekidBtn");
	let t = g.nextElementSibling;
	s("a", t).forEach(_);
}
function y() {
	if (!(g = c("profileCombatSetDiv"))) return;
	let t = g.parentNode.nextElementSibling;
	if (!t) return;
	let e = function() {
		let t = o({ className: "fshCenter" }), e = a({
			className: "fshBl fshBls",
			textContent: "Nekid"
		});
		return u(t, "[ "), l(t, e), u(t, " ]"), d(e, v), t;
	}();
	c("profileRightColumn").replaceChild(e, t);
}
export { y as default };

//# sourceMappingURL=nekidBtn-ficq2cNJ.js.map