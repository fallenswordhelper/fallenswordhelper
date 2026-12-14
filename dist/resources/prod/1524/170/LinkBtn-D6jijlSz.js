import { $ as e, B as t, G as n, H as r, St as i, W as a, k as o, nt as s, r as c, wt as l } from "./disclose-version-VpsR00ry.js";
// src/modules/common/LinkBtn.svelte
var u = r("<button type=\"button\" class=\"svelte-1o6o1uz\"><!></button>");
function d(r, a) {
	let d = c(a, "disabled", 3, 0);
	var f = u(), p = s(f);
	o(p, () => a.children ?? l), i(f), e(() => f.disabled = d()), n("click", f, function(...e) {
		a.onclick?.apply(this, e);
	}), t(r, f);
}
a(["click"]);
export { d as t };

//# sourceMappingURL=LinkBtn-D6jijlSz.js.map