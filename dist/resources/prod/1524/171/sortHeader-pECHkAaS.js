import { t } from "./closestTd-B127vAt2.js";
import { t as e } from "./onclick-CPLOaS-S.js";
// src/modules/common/sortHeader.js
function n(t, { col: e, desc: n }) {
	[...t.cells].forEach((t, r) => {
		t.classList.toggle("fshSortAsc", r === e && !n), t.classList.toggle("fshSortDesc", r === e && n);
	});
}
function r({ draw: r, header: i, save: a, sort: o, textCols: s = /* @__PURE__ */ new Set() }) {
	let c = o;
	function l() {
		r(c), n(i, c);
	}
	return i.classList.add("fshSortHead"), e(i, function(e) {
		let n = t(e.target);
		if (!n?.querySelector("a, button") || e.ctrlKey || e.metaKey || e.shiftKey) return;
		e.preventDefault();
		let r = n.cellIndex;
		c = {
			col: r,
			desc: r === c.col ? !c.desc : !s.has(r)
		}, a(c), l();
	}), l(), l;
}
export { r as t };

//# sourceMappingURL=sortHeader-pECHkAaS.js.map