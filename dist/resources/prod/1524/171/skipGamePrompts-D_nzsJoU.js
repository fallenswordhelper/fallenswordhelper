import { t } from "./sendEvent-BICvaXZw.js";
import { t as e } from "./getValue-CioxCfDY.js";
// src/modules/common/skipGamePrompts.js
var n = [];
function r(r, i) {
	typeof window.fsConfirm == "function" && (n.length || function() {
		let r = window.fsConfirm;
		window.fsConfirm = (i, a, o) => {
			let s = n.find(({ pref: t, prompts: n }) => e(t) && n.some((t) => t.test(i)));
			s ? (t("skipGamePrompts", s.pref), a?.()) : r(i, a, o);
		};
	}(), n.push({
		pref: r,
		prompts: i
	}));
}
export { r as t };

//# sourceMappingURL=skipGamePrompts-D_nzsJoU.js.map