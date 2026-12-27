import { B as e, Ct as f, G as n, H as c, St as i, W as a, bt as o, h, r, rt as l, v, yt as d } from "./disclose-version-DPjHecZT.js";
import { t } from "./getValue-CioxCfDY.js";
import { t as p } from "./setValue-DbzygwI5.js";
// src/modules/common/SelectInST.svelte
var m = c("<label><input type=\"checkbox\" class=\"svelte-1f42rtn\"/> Select items in ST</label>");
function s(c, a) {
	o(a, !0);
	let s = r(a, "inSt", 15, null), g = "selectST";
	s(t(g));
	var _ = m(), u = l(_);
	v(u), i(), f(_), n("change", u, function() {
		p(g, s()), a.dispatchToggle();
	}), h(u, s), e(c, _), d();
}
a(["change"]);
export { s as t };

//# sourceMappingURL=SelectInST-IMlq5NGW.js.map