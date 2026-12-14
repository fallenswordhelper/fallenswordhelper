import { $ as e, B as t, H as n, T as r, _t as i, r as a, vt as o, y as s } from "./disclose-version-VpsR00ry.js";
import { t as c } from "./system-BuxcID9h.js";
import { t as l } from "./playerId-l1HJJFYQ.js";
// src/modules/common/ItemImg.svelte
var u = n("<img/>");
function d(n, d) {
	o(d, !0);
	let f = a(d, "item", 3, 0), p = a(d, "small", 3, 0), m = a(d, "t", 3, 0), h = (e) => `${c}composing/${e.x.d}_${e.x.c}.png`, g = (e) => `${c}items/${e.b}.gif`, _ = (e) => e.b === 13699 ? h(e) : g(e), v = (e) => `fetchitem.php?item_id=${e.b}&inv_id=${e.a}&t=${m()}&p=${l()}`;
	var y = u();
	let b;
	e((e, t) => {
		s(y, "alt", f().n), b = r(y, 1, "tip-dynamic svelte-17ckqu1", null, b, { small: p() }), s(y, "data-tipped", e), s(y, "src", t);
	}, [() => v(f()), () => _(f())]), t(n, y), i();
}
export { d as t };

//# sourceMappingURL=ItemImg-Cn8NfadB.js.map