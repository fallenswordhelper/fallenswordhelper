import { t } from "./regExpFirstCapture-CngW5js5.js";
import { Y as e } from "./constants-DcTCECZz.js";
import { t as n } from "./querySelectorArray-DJXTmWUP.js";
import { t as r } from "./getTextTrim-CdcfNgkx.js";
import { t as i } from "./_dataAccess-B1JXdQ9J.js";
import { t as a } from "./indexAjaxDoc-NX5PympK.js";
import { t as o } from "./closestTr-D0WlXh9x.js";
import { t as s } from "./attribsToArray-DIU2auYT.js";
import { t as c } from "./view-DJ527ynU.js";
// src/modules/_dataAccess/daMercsView.js
var l = (t) => RegExp(`<td>${t}:</td><td>(\\d+)</td>`);
function u(e) {
	return {
		id: e.src.split("/").at(-1).split(".")[0],
		name: r(o(e).previousElementSibling),
		attributes: [
			"Attack",
			"Defense",
			"Armor",
			"HP",
			"Damage"
		].map((n, r) => ({
			id: r,
			value: Number(t(l(n), e.dataset.tipped))
		}))
	};
}
async function d() {
	var t = await a({
		cmd: "guild",
		subcmd: "mercs"
	});
	return t ? {
		r: { mercs: n("#pCC img[src*=\"/mercs/\"]", t).map(u) },
		s: !0
	} : { s: !1 };
}
function f() {
	return i(c, d);
}
// src/modules/guild/groups/mercEffect.js
var p = (t) => Math.ceil(t * e), m = ({ attributes: t }) => s(t).map(p), h = (t, e) => t.map((t, n) => t + e[n]);
function g(t) {
	return t?.r?.mercs?.map(m).reduce(h, [
		0,
		0,
		0,
		0,
		0
	]) ?? [
		0,
		0,
		0,
		0,
		0
	];
}
export { f as n, g as t };

//# sourceMappingURL=mercEffect-Cqc1Nocl.js.map