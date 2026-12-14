import { t as e } from "./currentGuildId-DtMabCH6.js";
import { n as t } from "./isUndefined-ChcGs6y7.js";
import { t as n } from "./regExpFirstCapture-C6YGwScK.js";
import { it as r, ot as i } from "./constants-U9rLdBPe.js";
import { t as a } from "./hrefStartsWith-BM4_9ghU.js";
import { t as o } from "./querySelectorArray-DpCExRwK.js";
// src/modules/profile/getGuildALink.js
var s = 0, c = 0;
function l() {
	return s ||= (c = o("#pCC a").find(a(i)), !0), c;
}
// src/modules/profile/getIsOwnGuild.js
var u = null;
function d() {
	let e = l();
	if (e) {
		let t = n(r, e.href);
		if (t) return Number(t);
	}
}
function f() {
	return t(u) && (u = d() === e()), u;
}
export { l as n, f as t };

//# sourceMappingURL=getIsOwnGuild-qDQcD7KE.js.map