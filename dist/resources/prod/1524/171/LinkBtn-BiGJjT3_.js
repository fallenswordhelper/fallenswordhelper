import { B as e, Ct as t, G as n, H as c, Ot as i, W as a, et as o, k as s, r, rt as l } from "./disclose-version-DPjHecZT.js";
// src/modules/common/LinkBtn.svelte
var u = c("<button type=\"button\" class=\"svelte-1o6o1uz\"><!></button>");
function d(c, a) {
	let d = r(a, "disabled", 3, 0);
	var f = u(), p = l(f);
	s(p, () => a.children ?? i), t(f), o(() => f.disabled = d()), n("click", f, function(...e) {
		a.onclick?.apply(this, e);
	}), e(c, f);
}
a(["click"]);
export { d as t };

//# sourceMappingURL=LinkBtn-BiGJjT3_.js.map