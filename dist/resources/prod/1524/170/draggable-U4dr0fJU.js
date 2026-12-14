import { t as e } from "./on-NnM1NZeI.js";
import { t } from "./once-oapbT-BJ.js";
import { t as n } from "./partial-Dx0l5SL8.js";
// src/modules/common/off.js
function r(e, t, n, r) {
	e instanceof EventTarget && e.removeEventListener(t, n, r);
}
// src/modules/common/draggable.js
var i = 0, a = 0, o = 0, s = 0, c = 0, l = 0;
function u(e, t) {
	i = e || t.target;
}
function d(e) {
	a = e.clientX, o = e.clientY;
}
function f(e) {
	if (e === "none") return [0, 0];
	let t = e.split(/[()]/)[1].split(", ");
	return [Number(t[4]), Number(t[5])];
}
function p() {
	let e = f(window.getComputedStyle(i, null).transform);
	s = e[0] - a, c = e[1] - o;
}
function m(e) {
	(e.clientX !== a || e.clientY !== o) && (i.style.transform = `matrix(1, 0, 0, 1, ${(e.clientX + s).toString()}, ${(e.clientY + c).toString()})`, d(e));
}
function h(e) {
	let t = performance.now();
	t - l > 16 && (m(e), l = t);
}
function g(e) {
	return h(e), e.preventDefault(), !1;
}
function _(e) {
	return m(e), r(document.body, "dragover", g), e.preventDefault(), !1;
}
function v(e) {
	let t = new Image();
	t.src = "data:image/gif;base64,R0lGODlhAQABAIAAAAUEBAAAACwAAAAAAQABAAACAkQBADs=", e.dataTransfer.setDragImage(t, 0, 0);
}
function y(n, r) {
	u(n, r), v(r), d(r), p(), l = 0, r.dataTransfer.setData("text/plain", ""), e(document.body, "dragover", g), t(document.body, "drop", _);
}
function b(t, r) {
	t.draggable = !0, e(t, "dragstart", n(y, r));
}
export { b as t };

//# sourceMappingURL=draggable-U4dr0fJU.js.map