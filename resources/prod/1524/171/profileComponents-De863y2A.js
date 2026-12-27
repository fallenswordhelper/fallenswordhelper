import { t } from "./indexAjaxDoc-NX5PympK.js";
import { t as e } from "./retryAjax-z3uZ3mK3.js";
import { t as n } from "./all-C4W50BcX.js";
import { t as r } from "./querySelectorAll-tFTBFfVq.js";
import { t as i } from "./querySelectorArray-DJXTmWUP.js";
import { t as a } from "./regExpGroups-fcnJ3OtQ.js";
import { t as o } from "./sum-TfpES_4G.js";
import { $ as s } from "./constants-DcTCECZz.js";
import { t as c } from "./createDocument-BSjx-T-2.js";
// src/modules/_dataAccess/fallbacks/profileComponents.js
function l(t) {
	let { itemId: e, invId: n, vcode: r } = a(s, t.children[0].dataset.tipped);
	return {
		a: Number(n),
		b: Number(e),
		v: r
	};
}
var u = async (t) => c(await e(t.href)), d = (t) => i("a[href*=\"=destroycomponent&\"]", t).map(l), f = (t) => r("td[background*=\"/1x1mini.\"]", t).length, p = (t) => ({
	h: function(t) {
		return { p: [{
			k: 56,
			v: t.map(f).reduce(o, 0)
		}] };
	}(t),
	r: t.flatMap(d),
	s: !0
});
async function m() {
	let e = await t({ cmd: "profile" });
	return p(await n([e, ...function(t) {
		return i("a[href*=\"profile&component_page=\"]", t).slice(1).map(u);
	}(e)]));
}
export { m as t };

//# sourceMappingURL=profileComponents-De863y2A.js.map