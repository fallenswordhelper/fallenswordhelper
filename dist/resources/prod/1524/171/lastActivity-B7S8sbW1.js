import { dt as e } from "./constants-DcTCECZz.js";
import { r } from "./now-DlWxc2Pp.js";
import { t } from "./regExpGroups-fcnJ3OtQ.js";
// src/modules/common/lastActivity.js
function n(n) {
	let { d: i, h: a, m: o, s } = t(e, n), c = Number(i), l = Number(a) + c * 24, u = Number(o) + l * 60, d = Number(s) + u * 60;
	return {
		day: i,
		days: c,
		hour: a,
		hours: l,
		min: o,
		mins: u,
		sec: s,
		secs: d,
		timestamp: r() - d
	};
}
export { n as t };

//# sourceMappingURL=lastActivity-B7S8sbW1.js.map