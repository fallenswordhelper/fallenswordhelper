import { t } from "./devStdOut-DnXVAaPJ.js";
import { t as e } from "./posthog-CndllWJo.js";
// src/modules/analytics/sendEvent.js
function n(t) {
	return String(t).replaceAll(" ", "_");
}
var r = {};
function i(i, a, o) {
	if (!i) {
		t("sendEvent", i, a, o);
		return;
	}
	let s = function(t, e) {
		let r = n(t);
		return e && (r += `__${n(e)}`), r;
	}(i, a), c = function(t, e) {
		let r = t;
		return e && (r += `__${n(e)}`), r;
	}(s, o);
	r[c] || (r[c] = !0, e(s, o ? { eventLabel: o } : null));
}
export { i as t };

//# sourceMappingURL=sendEvent-BICvaXZw.js.map