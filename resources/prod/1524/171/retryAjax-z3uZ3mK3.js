import { t as e } from "./on-NnM1NZeI.js";
// src/modules/ajax/AjaxError.js
function t(e) {
	return e.data ? (delete e.data.fshrnd, $.param(e.data)) : e.url;
}
var n = class e extends Error {
	constructor([n, r, i, a], ...o) {
		super(function(e, n, r, i) {
			let a = `${n.status} ${n.statusText} - `;
			if (n.statusText === i.toString()) return a + t(e);
			let o = `${a + r} ${i} - ${t(e)}`;
			return r === "parsererror" ? `${o} - ${n.responseText}` : o;
		}(n, r, i, a), ...o), Error.captureStackTrace && Error.captureStackTrace(this, e), this.jqSettings = n, this.jqXhr = r, this.jqTextStatus = i, this.jqErrorThrown = a;
	}
};
// src/modules/common/delay.js
function r(e) {
	return new Promise((t) => {
		setTimeout(t, e);
	});
}
function i(t) {
	e(window, "beforeunload", () => t.abort());
}
var a = 900, o = 0, s = 5, c = 0;
async function l() {
	c < s - $.active && performance.now() - o >= a ? (c = s - $.active, o = performance.now()) : await r(100);
}
async function u() {
	for (; c < 1;) await l();
	--c;
}
function d(e) {
	let t = typeof e == "string" ? { url: e } : e;
	return t.beforeSend = i, $.ajax(t).fail((e, t, n) => {
		e.textStatus = t, e.errorThrown = n;
	});
}
function f(e, t) {
	if (![
		0,
		500,
		503
	].includes(t.status)) throw new n([
		e,
		t,
		t.textStatus,
		t.errorThrown
	]);
}
async function p(e, t = 10) {
	await u();
	let n = null;
	try {
		n = await d(e);
	} catch (n) {
		if (t && n.status > 500) return p(e, t - 1);
		f(e, n);
	}
	return n;
}
export { r as n, p as t };

//# sourceMappingURL=retryAjax-z3uZ3mK3.js.map