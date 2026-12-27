import { t } from "./indexAjaxDoc-NX5PympK.js";
import { t as e } from "./getArrayByClassName-Y30SIi-F.js";
import { t as n } from "./getTextTrim-CdcfNgkx.js";
import { t as r } from "./querySelectorAll-tFTBFfVq.js";
import { t as i } from "./regExpGroups-fcnJ3OtQ.js";
import { Q as a } from "./constants-DcTCECZz.js";
// src/modules/_dataAccess/fallbacks/composingView.js
function o(t) {
	let { h: e, m: n, s: r } = i(a, t);
	return { time_remaining: Number(e) * 60 * 60 + Number(n) * 60 + Number(r) };
}
async function s() {
	return function(t) {
		if (!t) return { s: !1 };
		let i = e("composing-potion", t).length, a = r("[id|=\"composing-template\"]:not(#composing-template-multi)", t).length;
		if (i + a === 0) return { s: !1 };
		let s = e("composing-potion-time", t).map(n).filter((t) => t.endsWith("s")).map(o);
		return {
			r: {
				max_potions: i + a,
				potions: s
			},
			s: !0
		};
	}(await t({ cmd: "composing" }));
}
export { s as t };

//# sourceMappingURL=composingView-ByWhJnFh.js.map