import { n } from "./rolldown-runtime-DKYsOz5J.js";
import { t } from "./colouredDots-DZdVAti9.js";
import { t as e } from "./executeAll-B-EIvYhg.js";
import { t as r } from "./interceptSubmit-D2k79xmv.js";
import { t as i } from "./jQueryNotPresent-BYxVr5cR.js";
import { t as a } from "./runDefault-C5NGzMx7.js";
import { t as o } from "./task-D1aNfmzc.js";
import { t as s } from "./getValue-CioxCfDY.js";
import { n as c } from "./isUndefined-ChcGs6y7.js";
import { t as l } from "./playerName-D9lJLxIB.js";
import { t as u } from "./getPlayerName-CmS3H6Rn.js";
import { t as d } from "./doStatTotal-DdpYqnQK.js";
import { t as f } from "./asInt-D8jqZ0mV.js";
import { t as p } from "./getElementById-Cbk_S2nL.js";
import { t as m } from "./getText-BSwwOoYz.js";
import { H as h, U as g, v } from "./constants-DcTCECZz.js";
import { t as _ } from "./intValue-BdBzlTCl.js";
import { t as y } from "./setValue-DbzygwI5.js";
// src/modules/profile/getIsSelf.js
var b = null;
function x() {
	return c(b) && (b = u() === l()), b;
}
// src/modules/profile/ifSelf/storeVL.js
var S = (n) => f(h) === n;
function C() {
	let n = _(m(p(g)));
	S(n) ? y(v, "") : y(v, n);
}
// src/modules/profile/ifSelf/ifSelf.js
async function w() {
	let n = s("fastDebuff"), t = s("disableDeactivatePrompts");
	(n || t) && (await import("./debuff-DoJuo3Sm.js")).default(n, t);
}
function T() {
	s("countAllyEnemy") && a(import("./profileAllyEnemy-MxVQunHC.js"));
}
function E() {
	s("enableQuickDrink") && a(import("./fastWear-FV2RHjfL.js"));
}
function D() {
	s("componentWidgets") && a(import("./components-Dwlm7xLa.js"));
}
function O() {
	s("quickWearLink") && a(import("./quickWearLink-BLLyIW0A.js"));
}
function k() {
	s("selectAllLink") && a(import("./selectAllLink-CitbMFqi.js"));
}
function A() {
	s("nekidButton") && a(import("./nekidBtn-ficq2cNJ.js"));
}
function j() {
	x() && e([
		w,
		T,
		E,
		D,
		O,
		k,
		C,
		A
	]);
}
// src/modules/profile/profile.js
var M = /* @__PURE__ */ n({ default: () => V });
function N() {
	s("showGuildRelationship") && a(import("./profileInjectGuildRel-B33rdDB2.js"));
}
function P() {
	s("showQuickButtons") && a(import("./profileInjectQuickButton-LCgXn-iH.js"));
}
function F() {
	s("injectBuffGuide") && a(import("./updateBuffs-BiBTsJ58.js"));
}
function I() {
	s("statisticsWrap") && a(import("./updateStatistics-Hbiv3CIf.js"));
}
function L() {
	s("highlightPvpProtection") && a(import("./highlightPvpProtection-osVaKeeE.js"));
}
function R() {
	(function() {
		let n = x();
		return n && s("renderSelfBio") || !n && s("renderOtherBios");
	})() && a(import("./bio-Bzw-Ixkr.js"));
}
function z() {
	s("enableBioCompressor") && a(import("./compressBio-BvqOItdq.js").then((n) => n.n));
}
function B() {
	s("showBuffLevel") && a(import("./buffLevelDisplay-DeR9g_pT.js"));
}
function V() {
	i() || (e([
		j,
		N,
		P,
		F,
		I,
		L,
		R,
		z,
		d,
		B
	]), o(3, t), r());
}
export { V as default, x as n, M as t };

//# sourceMappingURL=profile-afHAXMqS.js.map