import { r as e } from "./rolldown-runtime-DKYsOz5J.js";
import { t } from "./honeybadger-DII5XWkA.js";
import { t as n } from "./isFunction-C6B_K1sl.js";
import { t as r } from "./isUndefined-ChcGs6y7.js";
import { t as i } from "./on-NnM1NZeI.js";
import { t as a } from "./sendException-qRUy0jcs.js";
import { t as o } from "./fallback-BQWg1ttC.js";
// src/modules/support/sch.js
var s = /* @__PURE__ */ e(t(), 1), c = [null];
function l(e, t) {
	return c[e] && c[e].priority < c[t].priority;
}
function u(e, t) {
	let n = c[e];
	c[e] = c[t], c[t] = n;
}
function d(e, t) {
	return e ? t * 2 : t * 2 + 1;
}
function f(e) {
	let t = e;
	for (; t * 2 < c.length;) {
		let e = d(!l(t * 2 + 1, t * 2), t);
		if (l(t, e)) break;
		u(t, e), t = e;
	}
}
function p(e) {
	let t = e;
	for (; t > 1;) {
		let e = t >> 1;
		if (!l(t, e)) break;
		u(t, e), t = e;
	}
}
function m() {
	if (c.length === 1) return;
	let e = c[1].data, t = c.pop();
	return c.length > 1 && (c[1] = t, f(1)), e;
}
function h(e, t) {
	p(c.push({
		data: e,
		priority: t
	}) - 1);
}
function g() {
	return c.length - 1;
}
// src/modules/support/task.js
var _ = !0, v = "fshMessage", y = 0;
function b() {
	g() === 0 ? _ = !0 : (_ = !1, window.postMessage(v, window.location.origin));
}
function x(e) {
	r(e) || a(`pop() was not a function (${typeof e})`);
}
function S() {
	let e = m();
	n(e) ? e() : x(e);
}
function C() {
	try {
		S();
	} catch (e) {
		s.default.notify(e, "taskFailure");
	} finally {
		b();
	}
}
function w(e) {
	let t = e.data;
	e.origin === window.location.origin && t === v && C();
}
function T() {
	y ||= (i(window, "message", w), !0);
}
function E(e, t, r, i) {
	if (n(t)) {
		T();
		let n = o(i, window), a = o(r, []);
		h(t.bind(n, ...a), e), _ && b();
	}
}
export { E as t };

//# sourceMappingURL=task-CtkUwEgr.js.map