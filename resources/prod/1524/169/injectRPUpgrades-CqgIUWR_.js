import { t as e } from "./myStats-BCs3Slc7.js";
import { t } from "./getArrayByTagName-D6XYUcUV.js";
import { t as n } from "./insertHtmlBeforeEnd-Dmkf6cti.js";
import { t as r } from "./jQueryNotPresent-BrToAlml.js";
import { t as i } from "./partial-Dx0l5SL8.js";
import { t as a } from "./reduceBuffArray-zNo8wKm1.js";
import { t as o } from "./layout-DMxM2dzA.js";
// src/modules/guild/injectRPUpgrades.js
var s = />(?<a>[^>(]+) \(Level (?<b>\d{1,4})/g, c = (e) => `<br><span class="fshRed fshNoWrap">${e[1]} ${e[2]} active</span>`;
function l(e, t) {
	let { tipped: r } = t.dataset, i = [...r.matchAll(s)].filter((t) => e[t[1]] === Number(t[2]));
	i.length > 0 && n(t.parentNode, i.map(c).join(""));
}
function u(e) {
	let n = o().children[0].rows[9];
	n && t("a", n.cells[0].children[0]).forEach(i(l, e));
}
function d(e) {
	e._skills?.length && u(a(e._skills));
}
async function f() {
	r() || d(await e(!0));
}
export { f as default };

//# sourceMappingURL=injectRPUpgrades-CqgIUWR_.js.map