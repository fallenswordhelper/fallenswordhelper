import { t as e } from "./indexAjaxDoc-NX5PympK.js";
import { t } from "./sendEvent-BICvaXZw.js";
import { t as n } from "./profile-DJG4qtVZ.js";
import { t as r } from "./infoBox-SZwQIBLt.js";
import { t as i } from "./regExpFirstCapture-CngW5js5.js";
import { m as a } from "./constants-DcTCECZz.js";
import { t as o } from "./devStdOut-DnXVAaPJ.js";
import { t as s } from "./_dataAccess-B1JXdQ9J.js";
// src/modules/app/profile/useitem.js
function c(e) {
	return n({
		subcmd: "useitem",
		inventory_id: e
	});
}
// src/modules/_dataAccess/daUseItem.js
var l = (e, t) => ({
	r: { [t]: [{ n: i(/'(?<id>.*)'/, e) }] },
	s: !0
});
function u(e) {
	let t = e.split(" x ");
	return {
		amount: t[0],
		type: a.indexOf(t[1])
	};
}
var d = [
	["You successfully used", () => ({ s: !0 })],
	["You successfully extracted", (e) => l(e, "components")],
	["You failed to extract", () => ({
		r: {},
		s: !0
	})],
	["You gained", function(e) {
		let n = i(/You gained {1,2}(?<fragList>.*) Fragment\(s\)/, e);
		if (n) return {
			r: { frags: n.split(", ").map(u) },
			s: !0
		};
		t("da/useItem", "Bad Msg", e), o("da/useItem", "Bad Msg", e);
	}],
	["You received", (e) => l(e, "mailbox_items")]
];
async function f(n) {
	let i = await e({
		cmd: "profile",
		subcmd: "useitem",
		inventory_id: n
	});
	return i ? function(e) {
		let n = r(e);
		if (n) {
			let e = d.find((e) => n.startsWith(e[0]));
			if (e) return e[1](n);
		} else return t("da/useItem", "No Info"), o("da/useItem", "No Info"), {
			e: { message: "No Info" },
			s: !1
		};
		return {
			e: { message: n },
			s: !1
		};
	}(i) : { s: !1 };
}
function p(e) {
	return s(f, c, e);
}
export { p as t };

//# sourceMappingURL=daUseItem-Bxgie9MX.js.map