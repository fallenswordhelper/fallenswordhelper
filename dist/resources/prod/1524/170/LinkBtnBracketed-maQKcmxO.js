import { B as e, H as t, St as n, V as r, at as i, k as a, nt as o, rt as s, wt as c, xt as l } from "./disclose-version-VpsR00ry.js";
import { t as u } from "./LinkBtn-D6jijlSz.js";
// src/modules/common/LinkBtnBracketed.svelte
var d = t("<span class=\"svelte-1sxqwyk\">[<!>]</span>");
function f(t, f) {
	var p = d(), m = i(o(p));
	u(m, {
		get onclick() {
			return f.onclick;
		},
		children: (t, n) => {
			var i = r(), o = s(i);
			a(o, () => f.children ?? c), e(t, i);
		},
		$$slots: { default: !0 }
	}), l(), n(p), e(t, p);
}
export { f as t };

//# sourceMappingURL=LinkBtnBracketed-maQKcmxO.js.map