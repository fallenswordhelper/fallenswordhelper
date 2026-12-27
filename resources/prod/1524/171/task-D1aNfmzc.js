import { r as e } from "./rolldown-runtime-DKYsOz5J.js";
import { t } from "./honeybadger-BJnCmGEi.js";
import { t as n } from "./isFunction-C6B_K1sl.js";
import { t as r } from "./isUndefined-ChcGs6y7.js";
import { t as i } from "./on-NnM1NZeI.js";
import { t as a } from "./sendException-Bc6rYFCT.js";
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
// src/modules/support/task.js
var f = !0, p = "fshMessage", m = 0;
function h() {
	c.length - 1 == 0 ? f = !0 : (f = !1, window.postMessage(p, window.location.origin));
}
function g() {
	let e = function() {
		if (c.length === 1) return;
		let e = c[1].data, t = c.pop();
		return c.length > 1 && (c[1] = t, function(e) {
			let t = e;
			for (; t * 2 < c.length;) {
				let e = d(!l(t * 2 + 1, t * 2), t);
				if (l(t, e)) break;
				u(t, e), t = e;
			}
		}(1)), e;
	}();
	n(e) ? e() : function(e) {
		r(e) || a(`pop() was not a function (${typeof e})`);
	}(e);
}
function _(e) {
	let t = e.data;
	e.origin === window.location.origin && t === p && function() {
		try {
			g();
		} catch (e) {
			s.default.notify(e, "taskFailure");
		} finally {
			h();
		}
	}();
}
function v(e, t, r, a) {
	if (n(t)) {
		m ||= (i(window, "message", _), !0);
		let n = o(a, window), s = o(r, []);
		(function(e, t) {
			{
				let n = c.push({
					data: e,
					priority: t
				}) - 1;
				for (; n > 1;) {
					let e = n >> 1;
					if (!l(n, e)) break;
					u(n, e), n = e;
				}
			}
		})(t.bind(n, ...s), e), f && h();
	}
}
export { v as t };

//# sourceMappingURL=task-D1aNfmzc.js.map