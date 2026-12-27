import { B as e, Ct as u, H as n, Ot as r, St as i, V as a, it as o, k as s, ot as c, rt as l } from "./disclose-version-DPjHecZT.js";
import { t } from "./LinkBtn-BiGJjT3_.js";
// src/modules/common/LinkBtnBracketed.svelte
var d = n("<span class=\"svelte-1sxqwyk\">[<!>]</span>");
function f(n, f) {
	var p = d(), m = c(l(p));
	t(m, {
		get onclick() {
			return f.onclick;
		},
		children: (u, n) => {
			var i = a(), c = o(i);
			s(c, () => f.children ?? r), e(u, i);
		},
		$$slots: { default: !0 }
	}), i(), u(p), e(n, p);
}
export { f as t };

//# sourceMappingURL=LinkBtnBracketed-DDPphSnf.js.map