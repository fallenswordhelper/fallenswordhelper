import { t as e } from "./indexAjaxDoc-BLNvX20q.js";
import { t } from "./getApp-DxlUV0qI.js";
import { t as n } from "./dataRows-g305asML.js";
import { t as r } from "./getTextTrim-HQSCI6A3.js";
import { t as i } from "./numberIsNaN-CUzBEpyj.js";
import { t as a } from "./querySelector-BqTxtTyp.js";
import { t as o } from "./_dataAccess-B1JXdQ9J.js";
import { t as s } from "./isUndefined-ChcGs6y7.js";
import { t as c } from "./jQueryPresent-DbEnGPBl.js";
import { t as l } from "./querySelectorAll-tFTBFfVq.js";
import { t as u } from "./calf-CFMXEH_H.js";
import { Ct as d } from "./constants-U9rLdBPe.js";
import { n as f } from "./now-DlWxc2Pp.js";
import { t as p } from "./getValue-BptaB3YA.js";
import { t as m } from "./setValue-CM63wyqh.js";
import { t as h } from "./sendEvent-DH5ZvYwi.js";
import { t as g } from "./createAnchor-B7axP26k.js";
import { t as _ } from "./createLi-CHxeySvZ.js";
import { t as v } from "./getElementById-Cbk_S2nL.js";
import { t as y } from "./insertElement-DgjegxFX.js";
import { t as b } from "./onclick-DS2SxB93.js";
// src/modules/chrome/notification/genericNotification.js
function x(e, t, n, r) {
	let i = _({ className: "notification" }), a = r ? ` id="notification-icon-${r}"` : "";
	r && (i.id = `notification-${r}`);
	let o = g({
		href: n,
		innerHTML: `<span${a} class="notification-icon"></span><p class="notification-content">${t}</p>`
	});
	b(o, () => {
		h("notification", e);
	}), y(i, o), y(v("notifications"), i);
}
// src/modules/app/points/points.js
function S(e) {
	return t({
		cmd: "points",
		...e
	});
}
// src/modules/app/points/goldupgrades.js
function C() {
	return S({ subcmd: "goldupgrades" });
}
// src/modules/common/parseGoldUpgrades.js
function w(e, t) {
	let n = Number(r(e.cells[2]).split(" / ")[0]), a = r(e.cells[3]);
	return {
		id: t,
		...!["-", "n/a"].includes(a) && { reset_time: Date.parse(`${a} GMT`) / 1e3 },
		current: i(n) ? 0 : n
	};
}
function T(e) {
	if (!e) return { s: !1 };
	let t = a("#pCC > table", e);
	return t ? {
		s: !0,
		r: n(t, 5, 0).map(w)
	} : { s: !1 };
}
// src/modules/_dataAccess/daUpgradesGold.js
async function E() {
	return T(await e({
		cmd: "points",
		type: 1
	}));
}
function D() {
	return o(C, E);
}
// src/modules/chrome/notification/upgradeAlert.js
function O() {
	return window.location.search.indexOf("cmd=points&type=1") !== -1;
}
function k() {
	O() || x("stamina", "Upgrade stamina with gold", `${d}&type=1`, "fsh-gold-upgrade");
}
function A(e) {
	e.current === 10 ? (m("needToDoUpgrade", !1), m("lastUpgradeCheck", e.reset_time * 1e3)) : (k(), m("needToDoUpgrade", !0));
}
function j() {
	let e = l("#pCC input[name=\"quantity\"]");
	e?.length < 2 || (e[0].value = "100", e[1].value = "10");
}
async function M() {
	if (O() && j(), !u.enableUpgradeAlert) return;
	let e = O() ? T(document) : await D();
	s(e?.r?.[1]?.current) || A(e.r[1]);
}
function N() {
	if (p("needToDoUpgrade")) {
		k();
		return;
	}
	let e = p("lastUpgradeCheck");
	(!e || f() > e) && M();
}
function P() {
	u.enableUpgradeAlert && c() && !O() && N();
}
export { P as n, x as r, M as t };

//# sourceMappingURL=upgradeAlert-0hIpQcE8.js.map