import { t } from "./isObject-CDmaKmfU.js";
import { t as e } from "./isArray-PYVr_yCW.js";
import { t as n } from "./entries-CziJT7Xb.js";
import { t as r } from "./partial-Dx0l5SL8.js";
import { t as i } from "./_dataAccess-B1JXdQ9J.js";
import { t as a } from "./indexAjaxJson-DyeplZiI.js";
import { t as o } from "./guild-xgIbQHNI.js";
// src/modules/app/guild/fetchinv.js
function s() {
	return o({ subcmd: "fetchinv" });
}
// src/modules/_dataAccess/daGuildFetchInv.js
function c(t) {
	let e = {
		a: Number(t.a),
		b: Number(t.b),
		l: Number(t.l),
		n: t.extra ? t.extra.name : t.n,
		t: Number(t.t)
	};
	return {
		...t,
		...e
	};
}
async function l() {
	var t = await a({
		cmd: "guild",
		subcmd: "fetchinv"
	});
	return e(t) ? {
		r: t.map(c),
		s: !0
	} : {
		e: {
			code: 0,
			message: "Server Error"
		},
		s: !1
	};
}
function u() {
	return i(s, l);
}
// src/modules/common/extend.js
function d(e, n, [r, i]) {
	e[r] = t(i) && i !== null ? n(i.constructor(), i) : i;
}
function f(e, i) {
	return t(i) && n(i).forEach(r(d, e, f)), e;
}
// src/modules/common/deepClone.js
function p(t) {
	return t?.constructor && f(t.constructor(), t);
}
export { u as n, p as t };

//# sourceMappingURL=deepClone-BZs9GbVx.js.map