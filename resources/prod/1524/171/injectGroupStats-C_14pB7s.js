import { n, t } from "./mercEffect-Cqc1Nocl.js";
import { n as e } from "./attribsToArray-DIU2auYT.js";
import { t as r } from "./jQueryNotPresent-BYxVr5cR.js";
import { t as i } from "./setInnerHtml-0rYBKvhK.js";
import { t as a } from "./addCommas-BmLUa77J.js";
// src/modules/guild/groups/injectGroupStats.js
function o(n, t, e) {
	i(`<span class="fshBlue">${a(t)}</span> ( ${a(t - e)} )`, n);
}
async function s() {
	if (r()) return;
	let i = e(document);
	if (i.attackElement) {
		let e = await n();
		{
			let n = t(e);
			o(i.attackElement, i.attack, n?.[0]), o(i.defenseElement, i.defense, n?.[1]), o(i.armorElement, i.armor, n?.[2]), o(i.hpElement, i.hp, n?.[3]), o(i.damageElement, i.damage, n?.[4]);
		}
	}
}
export { s as default };

//# sourceMappingURL=injectGroupStats-C_14pB7s.js.map