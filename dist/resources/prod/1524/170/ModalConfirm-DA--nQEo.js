import { $ as e, B as t, G as n, H as r, R as i, St as a, W as o, _t as s, at as c, it as l, nt as u, r as d, rt as f, vt as p } from "./disclose-version-VpsR00ry.js";
import { t as m } from "./Modal-CwuSd-5w.js";
// src/modules/modal/ModalConfirm.svelte
var h = r("<div class=\"svelte-2mrn1o\"> </div> <div class=\"svelte-2mrn1o\"><button type=\"button\" class=\"svelte-2mrn1o\">Yes</button> <button type=\"button\" class=\"svelte-2mrn1o\">No</button></div>", 1);
function g(r, o) {
	p(o, !0);
	let g = d(o, "msg", 3, "Are you sure?"), _ = d(o, "visible", 15, !0);
	function v() {
		_(!1), o.resolve(!1);
	}
	function y() {
		_(!1), o.resolve(!0);
	}
	m(r, {
		close: v,
		get visible() {
			return _();
		},
		children: (r, o) => {
			var s = h(), d = f(s), p = l(d, !0), m = c(d, 2), _ = u(m), b = c(_, 2);
			a(m), e(() => i(p, g())), n("click", _, y), n("click", b, v), t(r, s);
		},
		$$slots: { default: !0 }
	}), s();
}
o(["click"]);
export { g as t };

//# sourceMappingURL=ModalConfirm-DA--nQEo.js.map