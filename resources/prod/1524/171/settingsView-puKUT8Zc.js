import { t as e } from "./indexAjaxData-_I1Qu9UV.js";
import { t } from "./querySelector-BqTxtTyp.js";
import { t as n } from "./querySelectorArray-DJXTmWUP.js";
import { d, ft as i } from "./constants-DcTCECZz.js";
import { t as a } from "./createDocument-BSjx-T-2.js";
var o = (e) => [...e.forms].map((e) => new FormData(e)), s = (e, t) => parseInt(e.get(t), 10);
async function c() {
	var c, l, u;
	let r = await e({ cmd: "settings" });
	return r ? (c = a(r), l = o(c), {
		s: !0,
		r: {
			skills: (
			// src/modules/_dataAccess/fallbacks/settingsView.js
			function(e) {
				let a = i.map(([n, i]) => ({
					id: n,
					level: Number(t(`input[name="${i}"]`, e).value),
					blocked: t(`${d}[value="${n}"]`, e).checked
				}));
				return [...a, ...n(`${d}:checked`, e).map((e) => ({
					id: Number(e.value),
					level: 0,
					blocked: e.checked
				})).filter((e) => !a.find(({ id: t }) => e.id === t)).sort((e, t) => e.id - t.id)];
			})(c),
			item_drop_rarity: function(e) {
				return [...e.entries()].filter((e) => e[0].startsWith("discardPref")).map((e) => ({
					id: parseInt(e[0][e[0].length - 1], 10),
					action: parseInt(e[1], 10)
				}));
			}(l[1]),
			flags: (u = l, [
				u[0].get("pvp_ladder") === "1",
				u[2].get("ui_preference_11") === "1",
				u[2].get("ui_preference_15") === "1",
				u[2].get("disable_wordcensor") === "1",
				u[2].get("ui_preference_30") === "1",
				u[2].get("ui_preference_21") === "1",
				u[2].get("ui_preference_33") === "1",
				u[2].get("ui_preference_23") === "1"
			]),
			min_group_join_level: s(l[0], "min_group_level"),
			item_drop_discard_level: s(l[1], "auto_discard_level"),
			player_block_type: s(l[2], "block_level")
		}
	}) : {
		s: !1,
		e: {
			message: "Could not connect to FS servers",
			code: 1
		}
	};
}
export { c as t };

//# sourceMappingURL=settingsView-puKUT8Zc.js.map