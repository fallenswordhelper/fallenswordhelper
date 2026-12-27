import { t as e } from "./indexAjaxDoc-NX5PympK.js";
import { t } from "./getApp-PgRPnm4m.js";
import { t as f } from "./dataRows-Qd_FgmRu.js";
import { t as r } from "./getTextTrim-CdcfNgkx.js";
import { t as i } from "./numberIsNaN-CUzBEpyj.js";
import { t as a } from "./querySelector-BqTxtTyp.js";
import { t as o } from "./_dataAccess-B1JXdQ9J.js";
import { t as s } from "./isUndefined-ChcGs6y7.js";
import { t as c } from "./jQueryPresent-DfPgNw1j.js";
import { t as l } from "./querySelectorAll-tFTBFfVq.js";
import { t as u } from "./calf-CFMXEH_H.js";
import { Ct as d } from "./constants-DcTCECZz.js";
import { n } from "./now-DlWxc2Pp.js";
import { t as p } from "./getValue-CioxCfDY.js";
import { t as m } from "./setValue-DbzygwI5.js";
import { t as h } from "./sendEvent-BICvaXZw.js";
import { t as g } from "./createAnchor-A2Tml6Cp.js";
import { t as _ } from "./createLi-B1OVaBcc.js";
import { t as v } from "./getElementById-Cbk_S2nL.js";
import { t as y } from "./insertElement-DgjegxFX.js";
import { t as b } from "./onclick-CPLOaS-S.js";
// src/modules/chrome/notification/genericNotification.js
function x(e, t, f, r) {
	let i = _({ className: "notification" }), a = r ? ` id="notification-icon-${r}"` : "";
	r && (i.id = `notification-${r}`);
	let o = g({
		href: f,
		innerHTML: `<span${a} class="notification-icon"></span><p class="notification-content">${t}</p>`
	});
	b(o, () => {
		h("notification", e);
	}), y(i, o), y(v("notifications"), i);
}
// src/modules/app/points/goldupgrades.js
function S() {
	return (
	// src/modules/app/points/points.js
	function(e) {
		return t({
			cmd: "points",
			...e
		});
	})({ subcmd: "goldupgrades" });
}
// src/modules/common/parseGoldUpgrades.js
function C(e, t) {
	let f = Number(r(e.cells[2]).split(" / ")[0]), a = r(e.cells[3]);
	return {
		id: t,
		...!["-", "n/a"].includes(a) && { reset_time: Date.parse(`${a} GMT`) / 1e3 },
		current: i(f) ? 0 : f
	};
}
function w(e) {
	if (!e) return { s: !1 };
	let t = a("#pCC > table", e);
	return t ? {
		s: !0,
		r: f(t, 5, 0).map(C)
	} : { s: !1 };
}
// src/modules/_dataAccess/daUpgradesGold.js
async function T() {
	return w(await e({
		cmd: "points",
		type: 1
	}));
}
// src/modules/chrome/notification/upgradeAlert.js
function E() {
	return window.location.search.indexOf("cmd=points&type=1") !== -1;
}
function D() {
	E() || x("stamina", "Upgrade stamina with gold", `${d}&type=1`, "fsh-gold-upgrade");
}
async function O() {
	if (E() && function() {
		let e = l("#pCC input[name=\"quantity\"]");
		e?.length < 2 || (e[0].value = "100", e[1].value = "10");
	}(), !u.enableUpgradeAlert) return;
	let e = E() ? w(document) : await o(S, T);
	s(e?.r?.[1]?.current) || function(e) {
		e.current === 10 ? (m("needToDoUpgrade", !1), m("lastUpgradeCheck", e.reset_time * 1e3)) : (D(), m("needToDoUpgrade", !0));
	}(e.r[1]);
}
function k() {
	u.enableUpgradeAlert && c() && !E() && function() {
		if (p("needToDoUpgrade")) {
			D();
			return;
		}
		let e = p("lastUpgradeCheck");
		(!e || n() > e) && O();
	}();
}
export { k as n, x as r, O as t };

//# sourceMappingURL=upgradeAlert-j0h1cCBz.js.map