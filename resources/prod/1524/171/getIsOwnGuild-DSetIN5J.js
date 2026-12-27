import { t } from "./currentGuildId-Dez36reP.js";
import { n } from "./isUndefined-ChcGs6y7.js";
import { t as e } from "./regExpFirstCapture-CngW5js5.js";
import { it as r, ot as i } from "./constants-DcTCECZz.js";
import { t as a } from "./hrefStartsWith-BnEGtmtY.js";
import { t as o } from "./querySelectorArray-DJXTmWUP.js";
// src/modules/profile/getGuildALink.js
var s = 0, c = 0;
function l() {
	return s ||= (c = o("#pCC a").find(a(i)), !0), c;
}
// src/modules/profile/getIsOwnGuild.js
var u = null;
function d() {
	return n(u) && (u = function() {
		let t = l();
		if (t) {
			let n = e(r, t.href);
			if (n) return Number(n);
		}
	}() === t()), u;
}
export { l as n, d as t };

//# sourceMappingURL=getIsOwnGuild-DSetIN5J.js.map