import { B as e, G as t, H as n, St as r, W as i, _t as a, h as o, nt as s, r as c, v as l, vt as u, xt as d } from "./disclose-version-VpsR00ry.js";
import { t as f } from "./getValue-BptaB3YA.js";
import { t as p } from "./setValue-CM63wyqh.js";
// src/modules/common/SelectInST.svelte
var m = n("<label><input type=\"checkbox\" class=\"svelte-1f42rtn\"/> Select items in ST</label>");
function h(n, i) {
	u(i, !0);
	let h = c(i, "inSt", 15, null), g = "selectST";
	h(f(g));
	function _() {
		p(g, h()), i.dispatchToggle();
	}
	var v = m(), y = s(v);
	l(y), d(), r(v), t("change", y, _), o(y, h), e(n, v), a();
}
i(["change"]);
export { h as t };

//# sourceMappingURL=SelectInST-Cub8BYwj.js.map