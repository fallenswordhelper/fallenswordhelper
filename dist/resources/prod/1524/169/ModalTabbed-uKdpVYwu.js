import { $ as e, B as t, F as n, G as r, H as i, M as a, O as o, R as s, St as c, T as l, V as u, W as d, _t as f, gt as p, it as m, j as h, nt as g, q as _, r as v, rt as y, vt as b } from "./disclose-version-VpsR00ry.js";
import { t as x } from "./sendEvent-PavwS0SR.js";
import { t as S } from "./ModalTitled-Pvtx9iVz.js";
// src/modules/modal/ModalTabbed.svelte
var C = i("<li><button type=\"button\" class=\"svelte-xj0602\"> </button></li>"), w = i("<ul class=\"svelte-xj0602\"></ul>");
function T(i, d) {
	b(d, !0);
	let T = v(d, "activeTabValue", 15, 0), E = v(d, "tabs", 19, () => []), D = v(d, "visible", 3, !0), O = (e, t) => () => {
		x("ModalTabbed", e), T(t);
	};
	S(i, {
		get close() {
			return d.close;
		},
		get visible() {
			return D();
		},
		title: (n) => {
			var i = w();
			h(i, 21, E, a, (n, i, a) => {
				let o = () => _(i).label;
				var u = C();
				let d;
				var f = g(u), h = p(() => O(o(), a)), v = m(f, !0);
				c(u), e(() => {
					d = l(u, 1, "svelte-xj0602", null, d, { active: T() === a }), s(v, o());
				}), r("click", f, function(...e) {
					_(h)?.apply(this, e);
				}), t(n, u);
			}), c(i), t(n, i);
		},
		children: (e, r) => {
			var i = u(), s = y(i);
			h(s, 17, E, a, (e, r, i) => {
				let a = () => _(r).component;
				var s = u(), c = y(s), l = (e) => {
					let n = p(a);
					var r = u(), i = y(r);
					o(i, () => _(n), (e, t) => {
						t(e, {});
					}), t(e, r);
				};
				n(c, (e) => {
					T() === i && e(l);
				}), t(e, s);
			}), t(e, i);
		},
		$$slots: {
			title: !0,
			default: !0
		}
	}), f();
}
d(["click"]);
export { T as t };

//# sourceMappingURL=ModalTabbed-uKdpVYwu.js.map