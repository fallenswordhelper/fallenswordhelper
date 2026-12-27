import { B as e, Ct as x, F as n, G as _, H as i, M as a, O as o, R as s, T, V as l, W as u, at as d, bt as f, et as p, it as m, j as h, q as g, r, rt as v, vt as y, yt as b } from "./disclose-version-DPjHecZT.js";
import { t } from "./sendEvent-BICvaXZw.js";
import { t as S } from "./ModalTitled-GKK7R9wh.js";
// src/modules/modal/ModalTabbed.svelte
var C = i("<li><button type=\"button\" class=\"svelte-xj0602\"> </button></li>"), w = i("<ul class=\"svelte-xj0602\"></ul>");
function c(i, u) {
	f(u, !0);
	let c = r(u, "activeTabValue", 15, 0), E = r(u, "tabs", 19, () => []), D = r(u, "visible", 3, !0);
	S(i, {
		get close() {
			return u.close;
		},
		get visible() {
			return D();
		},
		title: (n) => {
			var i = w();
			h(i, 21, E, a, (n, i, a) => {
				let o = () => g(i).label;
				var l = C();
				let u;
				var f = v(l), m = y(() => ((e, x) => () => {
					t("ModalTabbed", e), c(x);
				})(o(), a)), h = d(f, !0);
				x(l), p(() => {
					u = T(l, 1, "svelte-xj0602", null, u, { active: c() === a }), s(h, o());
				}), _("click", f, function(...e) {
					g(m)?.apply(this, e);
				}), e(n, l);
			}), x(i), e(n, i);
		},
		children: (x, _) => {
			var i = l(), s = m(i);
			h(s, 17, E, a, (x, _, i) => {
				let a = () => g(_).component;
				var s = l(), T = m(s), u = (x) => {
					let n = y(a);
					var _ = l(), i = m(_);
					o(i, () => g(n), (e, x) => {
						x(e, {});
					}), e(x, _);
				};
				n(T, (e) => {
					c() === i && e(u);
				}), e(x, s);
			}), e(x, i);
		},
		$$slots: {
			title: !0,
			default: !0
		}
	}), b();
}
u(["click"]);
export { c as t };

//# sourceMappingURL=ModalTabbed-B2LOnvij.js.map