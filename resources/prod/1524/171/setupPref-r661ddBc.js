import { t as e } from "./getElementById-Cbk_S2nL.js";
import { t } from "./setValue-DbzygwI5.js";
import { t as n } from "./isFunction-C6B_K1sl.js";
import { t as f } from "./on-NnM1NZeI.js";
import { t as i } from "./fallback-BQWg1ttC.js";
import { t as a } from "./arrayFrom-BvkfFEPq.js";
import { t as o } from "./sendEvent-BICvaXZw.js";
import { t as s } from "./partial-Dx0l5SL8.js";
import { t as c } from "./insertElement-DgjegxFX.js";
import { t as l } from "./onclick-CPLOaS-S.js";
import { t as u } from "./createDiv-BVWB432F.js";
import { t as d } from "./hideElement-Bfb_GUq8.js";
import { r } from "./simpleCheckbox-OGt5tOYl.js";
import { t as p } from "./toggleForce-B7-BCbhX.js";
// src/modules/common/collapse.js
var m = [], h = 0, g = 0;
function _(e, t, n) {
	e.rows.forEach(t), e.open = n;
}
function v(e) {
	d(e.row);
}
function y(e, t) {
	o("collapse", "collapseArt", e), _(t, v, !1);
}
function b(e) {
	m.forEach((t) => {
		t.open && y(e, t);
	});
}
function x(e) {
	p(e.row, !1);
}
function S(e, t) {
	o("collapse", "expandArt", e), _(t, x, !0);
}
function C(e) {
	if (e.tagName === "TR") return function(e) {
		if (e.rowIndex % g === 0) return e;
	}(e);
	if (e.tagName !== "TABLE") return C(e.parentNode);
}
function w(e, t) {
	h && function(e, t) {
		let n = C(t.target);
		if (!n) return;
		let f = m[n.rowIndex / g];
		f.open === !1 ? (b(e), S(e, f)) : y(e, f);
	}(e, t);
}
function T(e, t) {
	let f = t.rowIndex % g, a = (t.rowIndex - f) / g;
	m[a] = i(m[a], {});
	let o = m[a];
	o.rows = o.rows || [], function(e, t, f, a) {
		t === 0 && (f.header = e, function(e) {
			h && e.classList.add("fshPoint");
		}(e), function(e, t) {
			n(e) && e(t);
		}(a.extraFn, e)), a.articleTest(t) && (f.rows[t] = i(f[t], {}), f.rows[t].row = e, function(e, t) {
			h ? (d(e), t.open = !1) : t.open = !0;
		}(e, f));
	}(t, f, o, e);
}
function E(e) {
	e.header.classList.toggle("fshPoint");
}
function D(e) {
	o("collapse", "togglePref", e), h = !h, t(e, h), h ? b(e) : function(e) {
		m.forEach((t) => {
			t.open || S(e, t);
		});
	}(e), m.forEach(E);
}
function O(t) {
	g = t.headInd, function(t) {
		h = e(t).checked, f(e(t), "change", s(D, t));
	}(t.prefName), a(t.theTable.rows).forEach(s(T, t)), l(t.theTable, s(w, t.prefName));
}
// src/modules/guild/hall/setupPref.js
function k(e, t) {
	let n = u({
		className: "fshPref",
		innerHTML: r(e)
	});
	t.classList.add("fshRelative"), c(t, n);
}
export { O as n, k as t };

//# sourceMappingURL=setupPref-r661ddBc.js.map