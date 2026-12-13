import { dt as e } from "./constants-U9rLdBPe.js";
import { r as t } from "./now-DlWxc2Pp.js";
import { t as n } from "./regExpGroups-Dj2PHhPZ.js";
// src/modules/common/lastActivity.js
function r(r) {
	let { d: i, h: a, m: o, s } = n(e, r), c = Number(i), l = Number(a) + c * 24, u = Number(o) + l * 60, d = Number(s) + u * 60;
	return {
		day: i,
		days: c,
		hour: a,
		hours: l,
		min: o,
		mins: u,
		sec: s,
		secs: d,
		timestamp: t() - d
	};
}
export { r as t };

//# sourceMappingURL=lastActivity-DkPBQz9a.js.map