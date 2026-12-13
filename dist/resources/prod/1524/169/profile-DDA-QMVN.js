import { n as e } from "./rolldown-runtime-DKYsOz5J.js";
import { t } from "./colouredDots-C9OenRvO.js";
import { t as n } from "./executeAll-B-EIvYhg.js";
import { t as r } from "./interceptSubmit-CS7vQUOT.js";
import { t as i } from "./jQueryNotPresent-BrToAlml.js";
import { t as a } from "./runDefault-C5NGzMx7.js";
import { t as o } from "./task-CmjY4tHC.js";
import { t as s } from "./getValue-BptaB3YA.js";
import { n as c } from "./isUndefined-ChcGs6y7.js";
import { t as l } from "./playerName-DcsEZkPi.js";
import { t as u } from "./getElementsByTagName-BF7GXjp1.js";
import { t as d } from "./getText-BSwwOoYz.js";
import { t as f } from "./layout-DMxM2dzA.js";
import { t as p } from "./doStatTotal-B28toskG.js";
import { t as m } from "./asInt-BRsLrRWO.js";
import { t as h } from "./getElementById-Cbk_S2nL.js";
import { H as g, U as _, v } from "./constants-U9rLdBPe.js";
import { t as y } from "./setValue-CM63wyqh.js";
// src/modules/profile/getPlayerName.js
var b = 0;
function x() {
	return b ||= d(u("h1", f())[0]);
}
// src/modules/profile/getIsSelf.js
var S = null;
function C() {
	return c(S) && (S = x() === l()), S;
}
// src/modules/profile/bio/shouldRender.js
function w(e) {
	return e && s("renderSelfBio");
}
function T(e) {
	return !e && s("renderOtherBios");
}
function E() {
	let e = C();
	return w(e) || T(e);
}
// src/modules/profile/ifSelf/storeVL.js
var D = (e) => m(g) === e;
function O() {
	let e = Number(d(h(_)));
	D(e) ? y(v, "") : y(v, e);
}
// src/modules/profile/ifSelf/ifSelf.js
async function k() {
	let e = s("fastDebuff"), t = s("disableDeactivatePrompts");
	(e || t) && (await import("./debuff-DmRrxIKh.js")).default(e, t);
}
function A() {
	s("countAllyEnemy") && a(import("./profileAllyEnemy-Dw4qRjjV.js"));
}
function j() {
	s("enableQuickDrink") && a(import("./fastWear-TBSNmbkX.js"));
}
function M() {
	s("componentWidgets") && a(import("./components-Cw4OZWGg.js"));
}
function N() {
	s("quickWearLink") && a(import("./quickWearLink-Ct3Ez2o7.js"));
}
function P() {
	s("selectAllLink") && a(import("./selectAllLink-VUxbBAt2.js"));
}
function F() {
	s("nekidButton") && a(import("./nekidBtn-BrV25DiJ.js"));
}
function I() {
	C() && n([
		k,
		A,
		j,
		M,
		N,
		P,
		O,
		F
	]);
}
// src/modules/profile/profile.js
var L = /* @__PURE__ */ e({ default: () => q });
function R() {
	s("showGuildRelationship") && a(import("./profileInjectGuildRel-COWDN0up.js"));
}
function z() {
	s("showQuickButtons") && a(import("./profileInjectQuickButton-b8jU4nN_.js"));
}
function B() {
	s("injectBuffGuide") && a(import("./updateBuffs-B5bcXWpp.js"));
}
function V() {
	s("statisticsWrap") && a(import("./updateStatistics-ijDjM_SI.js"));
}
function H() {
	s("highlightPvpProtection") && a(import("./highlightPvpProtection-nqkgVmQ7.js"));
}
function U() {
	E() && a(import("./bio-DAd02zTL.js"));
}
function W() {
	s("enableBioCompressor") && a(import("./compressBio-BJMoYszt.js").then((e) => e.n));
}
function G() {
	s("showBuffLevel") && a(import("./buffLevelDisplay-yHThJ1QD.js"));
}
function K() {
	n([
		I,
		R,
		z,
		B,
		V,
		H,
		U,
		W,
		p,
		G
	]), o(3, t);
}
function q() {
	i() || (K(), r());
}
export { q as default, C as n, x as r, L as t };

//# sourceMappingURL=profile-DDA-QMVN.js.map