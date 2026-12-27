import { t } from "./task-D1aNfmzc.js";
import { t as e } from "./isFunction-C6B_K1sl.js";
// src/modules/common/batch.js
function n(t, e, n) {
	return n && performance.now() < t && e < n.length;
}
function r([i, a, o, s, c]) {
	let l = performance.now() + 5, u = o;
	for (; n(l, u, a);) s(a[u], u, a), u += 1;
	u < a.length ? t(i, r, [[
		i,
		a,
		u,
		s,
		c
	]]) : e(c) && t(i, c);
}
export { r as t };

//# sourceMappingURL=batch-BT2LG3jV.js.map