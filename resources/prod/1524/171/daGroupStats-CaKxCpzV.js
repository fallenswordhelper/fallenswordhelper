import { t } from "./indexAjaxDoc-NX5PympK.js";
import { t as e } from "./guildGroups-LYKMOCQp.js";
import { n } from "./attribsToArray-DIU2auYT.js";
import { t as r } from "./_dataAccess-B1JXdQ9J.js";
// src/modules/app/guild/groups/viewStats.js
function i(t) {
	return e({
		subcmd2: "viewstats",
		group_id: t
	});
}
async function a(e) {
	return (
	// src/modules/_dataAccess/daGroupStats.js
	function(t) {
		if (!t) return { s: !1 };
		let e = n(t);
		return { r: { attributes: [
			{
				id: 0,
				value: e.attack
			},
			{
				id: 1,
				value: e.defense
			},
			{
				id: 2,
				value: e.armor
			},
			{
				id: 4,
				value: e.damage
			},
			{
				id: 3,
				value: e.hp
			}
		] } };
	})(await t({
		cmd: "guild",
		subcmd: "groups",
		subcmd2: "viewstats",
		group_id: e
	}));
}
function o(t) {
	return r(i, a, t);
}
export { o as t };

//# sourceMappingURL=daGroupStats-CaKxCpzV.js.map