import { t as e } from "./profile-C13tzY3D.js";
import { t } from "./_dataAccess-B1JXdQ9J.js";
import { t as n } from "./aGenericFallback-vDVYP0TB.js";
import { t as r } from "./sendEvent-DH5ZvYwi.js";
import { t as i } from "./errorDialog-mB7P2KP2.js";
import { t as a } from "./getElementById-Cbk_S2nL.js";
import { t as o } from "./hideQTip-DFnp4Eit.js";
import { t as s } from "./onclick-DS2SxB93.js";
import { t as c } from "./skipGamePrompts-BmaYwTxD.js";
import { t as l } from "./setInnerHtml-0rYBKvhK.js";
import { t as u } from "./getCustomUrlParameter-BIwBWCXj.js";
// src/modules/app/profile/removeskill.js
function d(t) {
	return e({
		subcmd: "removeskill",
		skill_id: t
	});
}
// src/modules/_dataAccess/daRemoveSkill.js
function f(e) {
	return n({
		cmd: "profile",
		subcmd: "removeskill",
		skill_id: e
	}, "Skill de-activated successfully.");
}
function p(e) {
	return t(d, f, e);
}
// src/modules/profile/ifSelf/debuff.js
var m = [/^Are you sure you wish to remove the .+ skill\?$/];
function h(e, t) {
	t?.s && l("", e.parentNode);
}
async function g(e) {
	r("profile", "doDebuff");
	let t = await p(u(e.href, "skill_id"));
	i(t), h(e, t);
}
function _(e) {
	return e.tagName === "IMG" ? (o(e), e.parentNode) : e;
}
var v = (e) => !("confirm" in e.dataset) || !!window.jQuery?.(e).data("fsConfirmed");
function y(e) {
	if (e.defaultPrevented) return;
	let t = _(e.target);
	t.tagName === "A" && v(t) && (e.preventDefault(), g(t));
}
function b(e, t) {
	t && c("disableDeactivatePrompts", m);
	let n = a("profileRightColumn");
	e && n && s(n.lastElementChild, y);
}
export { b as default };

//# sourceMappingURL=debuff-WinV31VZ.js.map