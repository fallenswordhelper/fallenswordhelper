import { t as e } from "./guildManage-BfrB7IIG.js";
import { t } from "./closestTr-BzmKQbTr.js";
import { t as n } from "./currentGuildId-DtMabCH6.js";
import { t as r } from "./getTextTrim-HQSCI6A3.js";
import { t as i } from "./lastActivity-DkPBQz9a.js";
import { t as a } from "./partial-Dx0l5SL8.js";
import { t as o } from "./playerIdFromAnchor-IUb5b0JN.js";
import { t as s } from "./querySelectorArray-DpCExRwK.js";
import { t as c } from "./regExpFirstCapture-C6YGwScK.js";
import { t as l } from "./regExpGroups-Dj2PHhPZ.js";
import { t as u } from "./uniq-Si6ZvuQD.js";
import { It as d, Mt as f, St as p } from "./constants-U9rLdBPe.js";
import { t as m } from "./createDocument-BSjx-T-2.js";
// src/modules/_dataAccess/fallbacks/ranksView.js
var h = (e) => Number(r(t(e)?.cells[4])?.replaceAll(",", "")), g = (e) => r(t(e)?.cells[3]), _ = (e) => Number(c(d, e));
function v(e) {
	return {
		guild_xp: h(e),
		id: o(e),
		name: r(e),
		rank: g(e)
	};
}
function y(e) {
	let { stam: t, max: n } = l(f, e);
	return {
		current_stamina: Number(t),
		last_activity: i(e).timestamp,
		level: Number(c(/Level:.+?(?<l>\d+)/, e)),
		max_stamina: Number(n),
		vl: _(e)
	};
}
function b(e) {
	return {
		guild_id: n(),
		image_version: 0,
		xp: -1,
		...v(e),
		...y(e.dataset.tipped)
	};
}
function x(e, t, n) {
	return {
		id: n,
		members: e.filter((e) => e.rank === t.rank),
		name: t.rank,
		permissions: 0,
		tax: -1
	};
}
async function S() {
	let t = await e(), n = m(t).getElementById("pCC");
	if (!n) return {
		e: {
			code: 0,
			message: "Failure"
		},
		s: !1
	};
	let r = s(p, n).map(b);
	return {
		r: u(r, "rank").map(a(x, r)),
		s: !0
	};
}
export { S as t };

//# sourceMappingURL=ranksView-BIOYfJ_X.js.map