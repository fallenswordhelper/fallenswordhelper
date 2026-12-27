import { t } from "./indexAjaxDoc-NX5PympK.js";
import { t as e } from "./alpha-BBbaDYOy.js";
import { t as n } from "./profile-DJG4qtVZ.js";
import { t as r } from "./arrayFrom-BvkfFEPq.js";
import { t as i } from "./querySelector-BqTxtTyp.js";
import { t as a } from "./_dataAccess-B1JXdQ9J.js";
// src/modules/app/profile/viewcombatset.js
async function o() {
	let t = await n({ subcmd: "viewcombatset" });
	return t?.r ? {
		...t,
		r: t.r.sort((t, n) => e(t.name, n.name))
	} : t;
}
// src/modules/_dataAccess/daViewCombatSet.js
var s = (t, e) => e > 0, c = (t) => ({ id: Number(t.value) });
async function l() {
	let e = await t({ cmd: "profile" });
	if (!e) return { s: !1 };
	let n = i("select[name=\"combatSetId\"]", e);
	return n ? {
		r: r(n.children).filter(s).map(c),
		s: !0
	} : { s: !1 };
}
function u() {
	return a(o, l);
}
export { u as t };

//# sourceMappingURL=daViewCombatSet-C_lZdzEs.js.map