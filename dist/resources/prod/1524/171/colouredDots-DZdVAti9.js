import { t } from "./setInnerHtml-0rYBKvhK.js";
import { t as e } from "./getValue-CioxCfDY.js";
import { t as n } from "./batch-BT2LG3jV.js";
import { t as r } from "./querySelectorArray-DJXTmWUP.js";
import { t as i } from "./lastActivity-B7S8sbW1.js";
import { t as a } from "./onlineDot-Cf0Mu71Q.js";
// src/modules/common/getPlayers.js
function o() {
	return r("#pCC a[data-tipped*=\"Last Activity\"]");
}
// src/modules/common/colouredDots.js
function s(e) {
	let { day: n, hour: r, min: o } = i(e.dataset.tipped);
	t(a({
		min: o,
		hour: r,
		day: n
	}), e.parentNode.previousElementSibling);
}
function c() {
	e("enhanceOnlineDots") && n([
		3,
		o(),
		0,
		s
	]);
}
export { o as n, c as t };

//# sourceMappingURL=colouredDots-DZdVAti9.js.map