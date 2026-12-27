import { t as e } from "./on-NnM1NZeI.js";
import { t } from "./once-CAhwqq6o.js";
import { t as n } from "./partial-Dx0l5SL8.js";
// src/modules/common/draggable.js
var r = 0, i = 0, a = 0, o = 0, s = 0, c = 0;
function l(e) {
	i = e.clientX, a = e.clientY;
}
function u(e) {
	(e.clientX !== i || e.clientY !== a) && (r.style.transform = `matrix(1, 0, 0, 1, ${(e.clientX + o).toString()}, ${(e.clientY + s).toString()})`, l(e));
}
function d(e) {
	return function(e) {
		let t = performance.now();
		t - c > 16 && (u(e), c = t);
	}(e), e.preventDefault(), !1;
}
function f(e) {
	return u(e), (
	// src/modules/common/off.js
	function(e, t, n, r) {
		e instanceof EventTarget && e.removeEventListener(t, n, r);
	})(document.body, "dragover", d), e.preventDefault(), !1;
}
function p(n, u) {
	r = n || u.target, function(e) {
		let t = new Image();
		t.src = "data:image/gif;base64,R0lGODlhAQABAIAAAAUEBAAAACwAAAAAAQABAAACAkQBADs=", e.dataTransfer.setDragImage(t, 0, 0);
	}(u), l(u), function() {
		let e = function(e) {
			if (e === "none") return [0, 0];
			let t = e.split(/[()]/)[1].split(", ");
			return [Number(t[4]), Number(t[5])];
		}(window.getComputedStyle(r, null).transform);
		o = e[0] - i, s = e[1] - a;
	}(), c = 0, u.dataTransfer.setData("text/plain", ""), e(document.body, "dragover", d), t(document.body, "drop", f);
}
function m(t, r) {
	t.draggable = !0, e(t, "dragstart", n(p, r));
}
export { m as t };

//# sourceMappingURL=draggable-DhwV3Cxk.js.map