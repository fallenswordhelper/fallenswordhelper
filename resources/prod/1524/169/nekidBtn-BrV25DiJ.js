import { t as e } from "./indexAjaxDoc-BLNvX20q.js";
import { t } from "./profile-C13tzY3D.js";
import { t as n } from "./infoBox-C0lJ8Xwp.js";
import { t as r } from "./_dataAccess-B1JXdQ9J.js";
import { t as i } from "./sendEvent-PavwS0SR.js";
import { t as a } from "./createButton-nWSbnfIH.js";
import { t as o } from "./createDiv-DF8LCUw0.js";
import { t as s } from "./getArrayByTagName-D6XYUcUV.js";
import { t as c } from "./getElementById-Cbk_S2nL.js";
import { t as l } from "./insertElement-DgjegxFX.js";
import { t as u } from "./insertTextBeforeEnd-Cl3Gm3Vc.js";
import { t as d } from "./onclick-DS2SxB93.js";
import { t as f } from "./regExpFirstCapture-C6YGwScK.js";
import { t as p } from "./setInnerHtml-0rYBKvhK.js";
// src/modules/app/profile/unequipitem.js
function m(e) {
	return t({
		subcmd: "unequipitem",
		inventory_id: e
	});
}
// src/modules/_dataAccess/daUnequipItem.js
function h(e) {
	let t = n(e);
	return t ? {
		e: { message: t },
		s: !1
	} : { s: !0 };
}
async function g(t) {
	let n = await e({
		cmd: "profile",
		subcmd: "unequipitem",
		inventory_id: t
	});
	return n ? h(n) : { s: !1 };
}
function _(e) {
	return r(m, g, e);
}
// src/modules/profile/ifSelf/nekidBtn.js
var v = 0;
function y(e, t) {
	t?.s && p("", e.parentNode);
}
async function b(e) {
	let t = f(/inventory_id=(?<id>\d+)/, e.href);
	t && y(e, await _(t));
}
function x() {
	i("profile", "nekidBtn");
	let e = v.nextElementSibling;
	s("a", e).forEach(b);
}
function S() {
	let e = o({ className: "fshCenter" }), t = a({
		className: "fshBl fshBls",
		textContent: "Nekid"
	});
	return u(e, "[ "), l(e, t), u(e, " ]"), d(t, x), e;
}
function C() {
	if (v = c("profileCombatSetDiv"), !v) return;
	let e = v.parentNode.nextElementSibling;
	if (!e) return;
	let t = S();
	c("profileRightColumn").replaceChild(t, e);
}
export { C as default };

//# sourceMappingURL=nekidBtn-BrV25DiJ.js.map