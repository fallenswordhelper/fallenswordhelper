import { B as e, Ct as m, G as n, H as d, R as i, W as a, at as o, bt as s, et as c, it as l, ot as u, r, rt as f, yt as p } from "./disclose-version-DPjHecZT.js";
import { t } from "./Modal-Cj2n-UKw.js";
// src/modules/modal/ModalConfirm.svelte
var h = d("<div class=\"msg svelte-2mrn1o\"> </div> <div class=\"buttons svelte-2mrn1o\"><button class=\"custombutton\" type=\"button\">Yes</button> <button class=\"custombutton\" type=\"button\">No</button></div>", 1);
function g(d, a) {
	s(a, !0);
	let g = r(a, "msg", 3, "Are you sure?"), _ = r(a, "visible", 15, !0);
	function v() {
		_(!1), a.resolve(!1);
	}
	function y() {
		_(!1), a.resolve(!0);
	}
	t(d, {
		close: v,
		gameStyle: !0,
		get visible() {
			return _();
		},
		children: (d, a) => {
			var s = h(), r = l(s), p = o(r, !0), t = u(r, 2), _ = f(t), b = u(_, 2);
			m(t), c(() => i(p, g())), n("click", _, y), n("click", b, v), e(d, s);
		},
		$$slots: { default: !0 }
	}), p();
}
a(["click"]);
export { g as t };

//# sourceMappingURL=ModalConfirm-ByObVwRP.js.map