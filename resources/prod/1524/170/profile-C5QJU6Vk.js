import { n as e } from "./rolldown-runtime-DKYsOz5J.js";
import { t } from "./colouredDots-BU5k_ooZ.js";
import { t as n } from "./executeAll-B-EIvYhg.js";
import { t as r } from "./interceptSubmit-CS7vQUOT.js";
import { t as i } from "./jQueryNotPresent-BrToAlml.js";
import { t as a } from "./runDefault-C5NGzMx7.js";
import { t as o } from "./task-CtkUwEgr.js";
import { t as s } from "./getValue-BptaB3YA.js";
import { n as c } from "./isUndefined-ChcGs6y7.js";
import { t as l } from "./playerName-DcsEZkPi.js";
import { t as u } from "./getPlayerName-CWvM--63.js";
import { t as d } from "./doStatTotal-B28toskG.js";
import { t as f } from "./asInt-BRsLrRWO.js";
import { t as p } from "./getElementById-Cbk_S2nL.js";
import { t as m } from "./getText-BSwwOoYz.js";
import { H as h, U as g, v as _ } from "./constants-U9rLdBPe.js";
import { t as v } from "./setValue-CM63wyqh.js";
// src/modules/profile/getIsSelf.js
var y = null;
function b() {
	return c(y) && (y = u() === l()), y;
}
// src/modules/profile/bio/shouldRender.js
function x(e) {
	return e && s("renderSelfBio");
}
function S(e) {
	return !e && s("renderOtherBios");
}
function C() {
	let e = b();
	return x(e) || S(e);
}
// src/modules/profile/ifSelf/storeVL.js
var w = (e) => f(h) === e;
function T() {
	let e = Number(m(p(g)));
	w(e) ? v(_, "") : v(_, e);
}
// src/modules/profile/ifSelf/ifSelf.js
async function E() {
	let e = s("fastDebuff"), t = s("disableDeactivatePrompts");
	(e || t) && (await import("./debuff-WinV31VZ.js")).default(e, t);
}
function D() {
	s("countAllyEnemy") && a(import("./profileAllyEnemy-Dw4qRjjV.js"));
}
function O() {
	s("enableQuickDrink") && a(import("./fastWear-BUajX2zG.js"));
}
function k() {
	s("componentWidgets") && a(import("./components-Dab9ia2F.js"));
}
function A() {
	s("quickWearLink") && a(import("./quickWearLink-DaeSylHE.js"));
}
function j() {
	s("selectAllLink") && a(import("./selectAllLink-C3Q569Zd.js"));
}
function M() {
	s("nekidButton") && a(import("./nekidBtn-Cxrdqefr.js"));
}
function N() {
	b() && n([
		E,
		D,
		O,
		k,
		A,
		j,
		T,
		M
	]);
}
// src/modules/profile/profile.js
var P = /* @__PURE__ */ e({ default: () => W });
function F() {
	s("showGuildRelationship") && a(import("./profileInjectGuildRel-Ck3OGHqY.js"));
}
function I() {
	s("showQuickButtons") && a(import("./profileInjectQuickButton-B3Os3aKP.js"));
}
function L() {
	s("injectBuffGuide") && a(import("./updateBuffs-B5bcXWpp.js"));
}
function R() {
	s("statisticsWrap") && a(import("./updateStatistics-ijDjM_SI.js"));
}
function z() {
	s("highlightPvpProtection") && a(import("./highlightPvpProtection-nqkgVmQ7.js"));
}
function B() {
	C() && a(import("./bio-CqFBZBWh.js"));
}
function V() {
	s("enableBioCompressor") && a(import("./compressBio-DsEKTIB6.js").then((e) => e.n));
}
function H() {
	s("showBuffLevel") && a(import("./buffLevelDisplay-yHThJ1QD.js"));
}
function U() {
	n([
		N,
		F,
		I,
		L,
		R,
		z,
		B,
		V,
		d,
		H
	]), o(3, t);
}
function W() {
	i() || (U(), r());
}
export { W as default, b as n, P as t };

//# sourceMappingURL=profile-C5QJU6Vk.js.map