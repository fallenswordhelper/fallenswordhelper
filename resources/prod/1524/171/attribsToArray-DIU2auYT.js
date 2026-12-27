import { t } from "./getElementById-Cbk_S2nL.js";
import { t as e } from "./getText-BSwwOoYz.js";
import { B as n, L as r, R as i, V as a, z as o } from "./constants-DcTCECZz.js";
import { t as s } from "./intValue-BdBzlTCl.js";
// src/modules/common/groupViewStats.js
var c = 0, l = 0, u = 0, d = 0, f = 0;
function p(t) {
	return t ? s(e(t)) : 0;
}
function m(e) {
	return function(e) {
		c = t(i, e), l = t(n, e), u = t(r, e), d = t(o, e), f = t(a, e);
	}(e), {
		attack: p(c),
		attackElement: c,
		defense: p(l),
		defenseElement: l,
		armor: p(u),
		armorElement: u,
		damage: p(d),
		damageElement: d,
		hp: p(f),
		hpElement: f
	};
}
// src/modules/common/attribsToArray.js
var h = ({ id: t }, { id: e }) => t - e, g = ({ value: t }) => t;
function _(t) {
	return t?.sort(h).map(g);
}
export { m as n, _ as t };

//# sourceMappingURL=attribsToArray-DIU2auYT.js.map