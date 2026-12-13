import { t as e } from "./indexAjaxDoc-BLNvX20q.js";
import { t } from "./getArrayByClassName-NybifXES.js";
import { t as n } from "./getTextTrim-HQSCI6A3.js";
import { t as r } from "./querySelectorAll-tFTBFfVq.js";
import { t as i } from "./regExpGroups-Dj2PHhPZ.js";
import { Q as a } from "./constants-U9rLdBPe.js";
// src/modules/_dataAccess/fallbacks/composingView.js
function o(e) {
	let { h: t, m: n, s: r } = i(a, e);
	return { time_remaining: Number(t) * 60 * 60 + Number(n) * 60 + Number(r) };
}
function s(e) {
	if (!e) return { s: !1 };
	let i = t("composing-potion", e).length, a = r("[id|=\"composing-template\"]:not(#composing-template-multi)", e).length;
	if (i + a === 0) return { s: !1 };
	let s = t("composing-potion-time", e).map(n).filter((e) => e.endsWith("s")).map(o);
	return {
		r: {
			max_potions: i + a,
			potions: s
		},
		s: !0
	};
}
async function c() {
	return s(await e({ cmd: "composing" }));
}
export { c as t };

//# sourceMappingURL=composingView-D3bXPu8x.js.map