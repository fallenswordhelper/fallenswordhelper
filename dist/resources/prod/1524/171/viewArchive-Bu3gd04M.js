import { n, t } from "./setupPref-r661ddBc.js";
import { t as e } from "./containsText-CUHBdO8H.js";
import { t as r } from "./getElementsByTagName-BF7GXjp1.js";
import { t as i } from "./getText-BSwwOoYz.js";
import { K as a, T as o } from "./constants-DcTCECZz.js";
import { t as s } from "./layout-B0yvanw7.js";
import { t as c } from "./getValue-CioxCfDY.js";
import { t as l } from "./parseDateAsTimestamp-DNAvK7qf.js";
import { t as u } from "./setValue-DbzygwI5.js";
// src/modules/news/viewArchive.js
var d = 0, f = 0;
function p(n) {
	if (f && e("PvP Ladder", n.children[1].children[0])) {
		let t = l(i(n.children[1].children[2]).replace("Posted: ", ""));
		t > d && (u(o, t), d = t);
	}
}
var m = (n) => n > 1;
function h() {
	d = c(o), f = c("trackLadderReset");
	let e = "collapseNewsArchive", i = r(a, s());
	i.length > 2 && (t(e, i[0].rows[1].cells[0]), n({
		prefName: e,
		theTable: i[2],
		headInd: 7,
		articleTest: m,
		extraFn: p
	}));
}
export { h as default };

//# sourceMappingURL=viewArchive-Bu3gd04M.js.map