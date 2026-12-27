import { L as e } from "./disclose-version-DPjHecZT.js";
import { t } from "./buffmarket-DQYbcV1X.js";
import { t as n } from "./_dataAccess-B1JXdQ9J.js";
import { t as r } from "./aGenericFallback-EmbOxh8K.js";
import { t as i } from "./dynamicAlert-Bv4llBvH.js";
import { t as a } from "./cElement-C1nJaCWq.js";
import { t as o } from "./createDiv-BVWB432F.js";
import { t as s } from "./fsPostParam-NzVzX-lP.js";
import { t as c } from "./closestTr-D0WlXh9x.js";
import { t as l } from "./closestTd-B127vAt2.js";
import { t as u } from "./getText-BSwwOoYz.js";
import { t as d } from "./jQueryNotPresent-BYxVr5cR.js";
import { t as f } from "./onclick-CPLOaS-S.js";
import { t as p } from "./querySelectorArray-DJXTmWUP.js";
import { t as m } from "./setText-BSCZj5zO.js";
import { t as h } from "./ModalConfirm-ByObVwRP.js";
import { t as g } from "./layout-B0yvanw7.js";
// src/modules/app/buffmarket/feature.js
function _(e) {
	return t({
		subcmd: "feature",
		id: e
	});
}
// src/modules/_dataAccess/daFeatureBuffPackage.js
function v(e) {
	return r({
		cmd: "buffmarket",
		subcmd: "feature",
		id: e
	}, "Buff Package featured for 24 hours!");
}
function y(e) {
	return n(_, v, e);
}
// src/modules/app/buffmarket/deletePackage.js
function b(e) {
	return t({
		subcmd: "delete",
		id: e
	});
}
// src/modules/_dataAccess/daDeleteBuffPackage.js
function x(e) {
	return r({
		cmd: "buffmarket",
		subcmd: "delete",
		id: e
	}, "Buff Package deleted!");
}
function S(e) {
	return n(b, x, e);
}
// src/modules/app/buffmarket/toggle.js
function C(e) {
	return t({
		subcmd: "toggle",
		id: e
	});
}
// src/modules/_dataAccess/daToggleBuffPackage.js
function w(e) {
	return r({
		cmd: "buffmarket",
		subcmd: "toggle",
		id: e
	}, "Buff Package toggled!");
}
function T(e) {
	return n(C, w, e);
}
// src/modules/buffmarket/injectManage.js
function E(e, t) {
	let n = s(e, "id");
	n && (e.removeAttribute("onclick"), delete e.dataset.fsPost, delete e.dataset.fsConfirm, e.setAttribute("data-packageId", n), f(e, t));
}
async function D(e, t) {
	let n = e.target.getAttribute("data-packageId"), r = function() {
		let e = a("td"), t = o({ className: "fshBuffmarketSpinner" });
		return e.append(t), e;
	}(), i = l(e.target);
	i.replaceWith(r);
	let s = await t(n);
	return r.replaceWith(i), s;
}
async function O(e) {
	let t = await D(e, T);
	if (t?.s === !0) {
		let t = c(e.target).children[3];
		m(u(t) === "Yes" ? "No" : "Yes", t), i("Buff Package toggled!");
	} else i(t?.e?.message ?? "Server Error");
}
function k(t) {
	e(h, {
		target: g(),
		props: {
			msg: "Are you sure you want to delete this package?",
			visible: !0,
			resolve: async (e) => {
				if (!e || !t.target.isConnected) return;
				let n = await D(t, S);
				if (n?.s === !0) {
					let e = c(t.target);
					e.nextElementSibling.remove(), e.remove(), i("Buff Package deleted!");
				} else i(n?.e?.message ?? "Server Error");
			}
		}
	});
}
async function A(e) {
	let t = await D(e, y);
	t?.s === !0 ? (m("Yes", c(e.target).children[4]), i("Buff Package featured for 24 hours!")) : i(t?.e?.message ?? "Server Error");
}
function j() {
	g() && !d() && (p("#pCC input[value=Toggle]").forEach((e) => E(e, O)), p("#pCC input[value=Delete]").forEach((e) => E(e, k)), p("#pCC input[value=Feature]").forEach((e) => E(e, A)));
}
export { j as default };

//# sourceMappingURL=injectManage-CJkRzZig.js.map