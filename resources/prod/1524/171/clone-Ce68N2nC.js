import { Dt as e, Et as t, Tt as n, kt as r } from "./disclose-version-DPjHecZT.js";
// node_modules/svelte/src/internal/shared/clone.js
var i = [];
function a(e, t = !1, n = !1) {
	return o(e, /* @__PURE__ */ new Map(), "", i, null, n);
}
function o(i, a, s, c, l = null, u = !1) {
	if (typeof i == "object" && i) {
		var d = a.get(i);
		if (d !== void 0) return d;
		if (i instanceof Map) return new Map(i);
		if (i instanceof Set) return new Set(i);
		if (e(i)) {
			var f = Array(i.length);
			a.set(i, f), l !== null && a.set(l, f);
			for (var p = 0; p < i.length; p += 1) {
				var m = i[p];
				p in i && (f[p] = o(m, a, s, c, null, u));
			}
			return f;
		}
		if (t(i) === r) {
			f = {}, a.set(i, f), l !== null && a.set(l, f);
			for (var h of Object.keys(i)) n(f, h, {
				value: o(i[h], a, s, c, null, u),
				writable: !0,
				enumerable: !0,
				configurable: !0
			});
			return f;
		}
		if (i instanceof Date) return i.getTime(), structuredClone(i);
		if (typeof i.toJSON == "function" && !u) return o(i.toJSON(), a, s, c, i);
	}
	if (i instanceof EventTarget) return i;
	try {
		return structuredClone(i);
	} catch {
		return i;
	}
}
export { a as t };

//# sourceMappingURL=clone-Ce68N2nC.js.map