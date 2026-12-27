import { t as e } from "./guildMembers-UyDtHVxe.js";
import { t } from "./currentGuildId-Dez36reP.js";
import { t as s } from "./fromEntries-PBgnAI6i.js";
import { t as u } from "./isArray-PYVr_yCW.js";
import { t as i } from "./isObject-CDmaKmfU.js";
import { t as a } from "./partial-Dx0l5SL8.js";
import { t as o } from "./calf-CFMXEH_H.js";
import { n, t as c } from "./now-DlWxc2Pp.js";
import { n as l, r } from "./idb-CURuRLpJ.js";
async function d(e) {
	return (
	// src/modules/ajax/getMembrList.js
	function(e, t) {
		let s = t || {};
		r("fsh_membrList", $.extend(s, e));
	})(e, await l("fsh_membrList")), e;
}
async function f(t) {
	return function(e, t) {
		if (!u(t)) return;
		let i = s(t.map((e) => [e.username, e]));
		return { [e]: {
			lastUpdate: n(),
			...i
		} };
	}(t, await e(t));
}
async function p(e) {
	let t = await f(e);
	return d(t), t;
}
var m = [
	(e, t) => t,
	(e, t) => i(t),
	(e, t) => i(t[e]),
	(e, t) => typeof t[e].lastUpdate == "number",
	(e, t) => t[e].lastUpdate > c()
];
function h(e, t, s) {
	return s(e, t);
}
async function g(e, t) {
	return e ? p(t) : function(e, t) {
		return m.every(a(h, e, t)) ? t : p(e);
	}(t, await l("fsh_membrList"));
}
async function _(e) {
	let s = t();
	if (s) return function(e, t) {
		if (t) return o.membrList = t[e], o.membrList;
	}(s, await g(e, s));
	throw Error("no guild id");
}
export { _ as t };

//# sourceMappingURL=getMembrList-BZiMSu9z.js.map