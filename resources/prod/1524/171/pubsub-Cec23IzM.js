import { t } from "./partial-Dx0l5SL8.js";
import { t as e } from "./devStdOut-DnXVAaPJ.js";
import { t as n } from "./task-D1aNfmzc.js";
// src/modules/support/pubsub.js
var r = {}, i = -1;
function a(t, e) {
	n(3, e.func, [t]);
}
function o(n, i) {
	if (e("publish", n), r[n]) return r[n].forEach(t(a, i)), !0;
}
function s(t, e) {
	r[t] || (r[t] = []), i += 1;
	let n = i.toString();
	return r[t].push({
		token: n,
		func: e
	}), n;
}
function c(t, e) {
	return r[t] ? r[t][0].token : s(t, e);
}
export { s as n, c as r, o as t };

//# sourceMappingURL=pubsub-Cec23IzM.js.map