import { t } from "./guildManage-CyPz5cQX.js";
import { t as e } from "./closestTr-D0WlXh9x.js";
import { t as n } from "./currentGuildId-Dez36reP.js";
import { t as r } from "./getTextTrim-CdcfNgkx.js";
import { t as i } from "./lastActivity-B7S8sbW1.js";
import { t as a } from "./partial-Dx0l5SL8.js";
import { t as o } from "./playerIdFromAnchor-DuJho1Jf.js";
import { t as s } from "./querySelectorArray-DJXTmWUP.js";
import { t as c } from "./regExpFirstCapture-CngW5js5.js";
import { t as l } from "./regExpGroups-fcnJ3OtQ.js";
import { t as u } from "./uniq-CsJ5tKin.js";
import { It as d, Mt as f, St as p } from "./constants-DcTCECZz.js";
import { t as m } from "./createDocument-BSjx-T-2.js";
// src/modules/_dataAccess/fallbacks/ranksView.js
var h = (t) => Number(r(e(t)?.cells[4])?.replaceAll(",", "")), g = (t) => r(e(t)?.cells[3]), _ = (t) => Number(c(d, t));
function v(t) {
	return {
		guild_id: n(),
		image_version: 0,
		xp: -1,
		guild_xp: h(t),
		id: o(t),
		name: r(t),
		rank: g(t),
		...function(t) {
			let { stam: e, max: n } = l(f, t);
			return {
				current_stamina: Number(e),
				last_activity: i(t).timestamp,
				level: Number(c(/Level:.+?(?<l>\d+)/, t)),
				max_stamina: Number(n),
				vl: _(t)
			};
		}(t.dataset.tipped)
	};
}
function y(t, e, n) {
	return {
		id: n,
		members: t.filter((t) => t.rank === e.rank),
		name: e.rank,
		permissions: 0,
		tax: -1
	};
}
async function b() {
	let e = await t(), n = m(e).getElementById("pCC");
	if (!n) return {
		e: {
			code: 0,
			message: "Failure"
		},
		s: !1
	};
	let r = s(p, n).map(v);
	return {
		r: u(r, "rank").map(a(y, r)),
		s: !0
	};
}
export { b as t };

//# sourceMappingURL=ranksView-B-p6dSUE.js.map