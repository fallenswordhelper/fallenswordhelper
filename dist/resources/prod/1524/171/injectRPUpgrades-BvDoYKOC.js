import { t } from "./myStats-Duo9W8i7.js";
import { t as e } from "./getArrayByTagName-5RZa0gGo.js";
import { t as n } from "./insertHtmlBeforeEnd-gTIzfWJW.js";
import { t as r } from "./jQueryNotPresent-BYxVr5cR.js";
import { t as i } from "./partial-Dx0l5SL8.js";
import { t as a } from "./reduceBuffArray-zNo8wKm1.js";
import { t as o } from "./layout-B0yvanw7.js";
// src/modules/guild/injectRPUpgrades.js
var s = />(?<a>[^>(]+) \(Level (?<b>\d{1,4})/g, c = (t) => `<br><span class="fshRed fshNoWrap">${t[1]} ${t[2]} active</span>`;
function l(t, e) {
	let { tipped: r } = e.dataset, i = [...r.matchAll(s)].filter((e) => t[e[1]] === Number(e[2]));
	i.length > 0 && n(e.parentNode, i.map(c).join(""));
}
async function u() {
	r() || function(t) {
		t._skills?.length && function(t) {
			let n = o().children[0].rows[9];
			n && e("a", n.cells[0].children[0]).forEach(i(l, t));
		}(a(t._skills));
	}(await t(!0));
}
export { u as default };

//# sourceMappingURL=injectRPUpgrades-BvDoYKOC.js.map