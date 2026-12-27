import { B as e, H as c, T as n, bt as a, et as i, r, y as o, yt as s } from "./disclose-version-DPjHecZT.js";
import { t } from "./system-BuxcID9h.js";
import { t as l } from "./playerId-Dvy5QRm5.js";
// src/modules/common/ItemImg.svelte
var u = c("<img/>");
function d(c, d) {
	a(d, !0);
	let f = r(d, "item", 3, 0), p = r(d, "small", 3, 0), m = r(d, "t", 3, 0);
	var h = u();
	let g;
	i((e, c) => {
		o(h, "alt", f().n), g = n(h, 1, "tip-dynamic svelte-17ckqu1", null, g, { small: p() }), o(h, "data-tipped", e), o(h, "src", c);
	}, [() => ((e) => `fetchitem.php?item_id=${e.b}&inv_id=${e.a}&t=${m()}&p=${l()}`)(f()), () => ((e) => e.b === 13699 ? `${t}composing/${e.x.d}_${e.x.c}.png` : ((e) => `${t}items/${e.b}.gif`)(e))(f())]), e(c, h), s();
}
export { d as t };

//# sourceMappingURL=ItemImg-BE7Oin1p.js.map