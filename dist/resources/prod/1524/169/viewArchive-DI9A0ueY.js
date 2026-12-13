import { n as e, t } from "./setupPref-BH5cGVSv.js";
import { t as n } from "./containsText-BLnQuYL9.js";
import { t as r } from "./getElementsByTagName-BF7GXjp1.js";
import { t as i } from "./getText-BSwwOoYz.js";
import { K as a, T as o } from "./constants-U9rLdBPe.js";
import { t as s } from "./layout-DMxM2dzA.js";
import { t as c } from "./getValue-BptaB3YA.js";
import { t as l } from "./parseDateAsTimestamp-CzH3MU4G.js";
import { t as u } from "./setValue-CM63wyqh.js";
// src/modules/news/viewArchive.js
var d = 0, f = 0;
function p(e) {
	if (f && n("PvP Ladder", e.children[1].children[0])) {
		let t = l(i(e.children[1].children[2]).replace("Posted: ", ""));
		t > d && (u(o, t), d = t);
	}
}
var m = (e) => e > 1;
function h() {
	d = c(o), f = c("trackLadderReset");
	let n = "collapseNewsArchive", i = r(a, s());
	i.length > 2 && (t(n, i[0].rows[1].cells[0]), e({
		prefName: n,
		theTable: i[2],
		headInd: 7,
		articleTest: m,
		extraFn: p
	}));
}
export { h as default };

//# sourceMappingURL=viewArchive-DI9A0ueY.js.map