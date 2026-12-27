import { t } from "./profile-DJG4qtVZ.js";
import { t as e } from "./_dataAccess-B1JXdQ9J.js";
import { t as n } from "./aGenericFallback-EmbOxh8K.js";
import { t as r } from "./sendEvent-BICvaXZw.js";
import { t as i } from "./errorDialog-S9tHdfiC.js";
import { t as a } from "./getElementById-Cbk_S2nL.js";
import { t as o } from "./hideQTip-DFnp4Eit.js";
import { t as s } from "./onclick-CPLOaS-S.js";
import { t as c } from "./skipGamePrompts-D_nzsJoU.js";
import { t as l } from "./setInnerHtml-0rYBKvhK.js";
import { t as u } from "./getCustomUrlParameter-BIwBWCXj.js";
// src/modules/app/profile/removeskill.js
function d(e) {
	return t({
		subcmd: "removeskill",
		skill_id: e
	});
}
// src/modules/_dataAccess/daRemoveSkill.js
function f(t) {
	return n({
		cmd: "profile",
		subcmd: "removeskill",
		skill_id: t
	}, "Skill de-activated successfully.");
}
// src/modules/profile/ifSelf/debuff.js
var p = [/^Are you sure you wish to remove the .+ skill\?$/];
async function m(t) {
	r("profile", "doDebuff");
	let n = await function(t) {
		return e(d, f, t);
	}(u(t.href, "skill_id"));
	i(n), n?.s && l("", t.parentNode);
}
var h = (t) => !("confirm" in t.dataset) || !!window.jQuery?.(t).data("fsConfirmed");
function g(t) {
	var e;
	if (t.defaultPrevented) return;
	let n = (e = t.target).tagName === "IMG" ? (o(e), e.parentNode) : e;
	n.tagName === "A" && h(n) && (t.preventDefault(), m(n));
}
function _(t, e) {
	e && c("disableDeactivatePrompts", p);
	let n = a("profileRightColumn");
	t && n && s(n.lastElementChild, g);
}
export { _ as default };

//# sourceMappingURL=debuff-DoJuo3Sm.js.map