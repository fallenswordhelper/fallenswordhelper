import { t as e } from "./setInnerHtml-0rYBKvhK.js";
import { t } from "./getValue-BptaB3YA.js";
import { t as n } from "./batch-By-78nLR.js";
import { t as r } from "./querySelectorArray-DpCExRwK.js";
import { t as i } from "./lastActivity-DkPBQz9a.js";
import { t as a } from "./onlineDot-VpsT9_do.js";
// src/modules/common/getPlayers.js
function o() {
	return r("#pCC a[data-tipped*=\"Last Activity\"]");
}
// src/modules/common/colouredDots.js
function s(t) {
	let { day: n, hour: r, min: o } = i(t.dataset.tipped);
	e(a({
		min: o,
		hour: r,
		day: n
	}), t.parentNode.previousElementSibling);
}
function c() {
	t("enhanceOnlineDots") && n([
		3,
		o(),
		0,
		s
	]);
}
export { o as n, c as t };

//# sourceMappingURL=colouredDots-C9OenRvO.js.map