import { t } from "./arrayFrom-BvkfFEPq.js";
import { t as e } from "./createDiv-BVWB432F.js";
import { t as n } from "./getArrayByTagName-5RZa0gGo.js";
import { t as r } from "./getElementById-Cbk_S2nL.js";
import { t as i } from "./getTextTrim-CdcfNgkx.js";
import { t as a } from "./numberIsNaN-CUzBEpyj.js";
import { t as o } from "./querySelector-BqTxtTyp.js";
import { t as s } from "./setTipped-Drht0BSC.js";
// src/modules/common/textNodes.js
function c(t) {
	if (t instanceof Node) return t.nodeType === Node.TEXT_NODE;
}
// src/modules/profile/updateBuffs.js
var l = 98, u = 85, d = 60;
function f(e) {
	return Number(t(r(`stat-${e.toLowerCase()}`).childNodes).filter(c).map(i).join("").split(",").join(""));
}
function p(t) {
	let r = o(`#profileRightColumn img[src$="/${String(t)}.png"]`);
	r && function(t) {
		let r = e({ innerHTML: t.dataset.tipped }), o = n("b", r).map((t) => i(t)), c = f(o[2]);
		a(c) || function(t, e, n) {
			let r = f(e[3]), i = Math.floor(n * (Number(e[1].replace(/[+%]/g, "")) / 100));
			s(t.dataset.tipped.replace("</center></div>", `<br>Buff Effect: ${String(i)}<br>${e[2]}: ${String(n - i)}&nbsp;&nbsp;${e[3]}: ${String(r + i)}$&`), t);
		}(t, o, c);
	}(r);
}
function m() {
	[
		l,
		u,
		d
	].forEach(p);
}
export { m as default };

//# sourceMappingURL=updateBuffs-BiBTsJ58.js.map