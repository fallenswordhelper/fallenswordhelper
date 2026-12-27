import { t as e } from "./getApp-PgRPnm4m.js";
import { t } from "./_dataAccess-B1JXdQ9J.js";
import { t as i } from "./indexAjaxDoc-NX5PympK.js";
import { t as r } from "./uniq-CsJ5tKin.js";
import { n, t as a } from "./buffReportParser-BWl7d8KG.js";
// src/modules/app/quickbuff.js
function o(t, i) {
	return e({
		cmd: "quickbuff",
		subcmd: "activate",
		username: t,
		skill: i
	});
}
// src/modules/common/getBuffId.js
function s(e) {
	let t = n(e);
	return t ? t.id : -1;
}
// src/modules/_dataAccess/daQuickbuff.js
var c = ({ successBuff: e, successLevel: t }) => ({
	id: s(e),
	level: Number(t)
}), l = ({ failBuff: e, failReason: t }) => ({
	id: s(e),
	reason: t
}), u = ({ blockBuff: e, blockReason: t }) => ({
	id: s(e),
	reason: t
}), d = (e) => r(e, "name").map((t) => ({
	player: { name: t.name },
	cast: ((e, t) => e.filter(({ name: e, successBuff: i }) => e === t.name && i).map(c))(e, t),
	failed: ((e, t) => e.filter(({ name: e, failBuff: i }) => e === t.name && i).map(l).concat(((e, t) => e.filter(({ name: e, blockBuff: i }) => e === t.name && i).map(u))(e, t)))(e, t)
}));
function f(e) {
	let [, t, i, r, n, a, o, s, c, l] = e;
	return {
		name: r || o || s,
		successBuff: t,
		successLevel: i,
		failBuff: n,
		failReason: a,
		blockReason: c,
		blockBuff: l
	};
}
async function p(e, t) {
	var r = await i({
		cmd: "quickbuff",
		subcmd: "activate",
		targetPlayers: e.join(),
		skills: t
	});
	return r ? {
		r: d(a(r).map(f)),
		s: !0
	} : { s: !1 };
}
function m(e, i) {
	return t(o, p, e, i);
}
// src/modules/common/quickbuffSuccess.js
function h(e) {
	return e.s && e.r[0].casts.length === 1;
}
export { m as n, h as t };

//# sourceMappingURL=quickbuffSuccess-COljRMiw.js.map