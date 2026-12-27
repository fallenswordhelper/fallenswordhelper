import { t } from "./arrayFrom-BvkfFEPq.js";
import { t as e } from "./closestTable-_21sCY9o.js";
import { t as n } from "./contains-CoftlbX1.js";
import { t as r } from "./dataRows-Qd_FgmRu.js";
import { t as i } from "./getArrayByTagName-5RZa0gGo.js";
import { t as a } from "./getPlayerId-DGzWwn3H.js";
import { t as o } from "./playerId-Dvy5QRm5.js";
import { t as s } from "./querySelectorArray-DJXTmWUP.js";
import { St as c } from "./constants-DcTCECZz.js";
import { t as l } from "./layout-B0yvanw7.js";
import { t as u } from "./getValue-CioxCfDY.js";
import { t as d } from "./addLogColoring-DCmB5tz-.js";
import { t as f } from "./createDiv-BVWB432F.js";
import { t as p } from "./closestTr-D0WlXh9x.js";
import { t as m } from "./getText-BSwwOoYz.js";
import { t as h } from "./insertElement-DgjegxFX.js";
import { t as g } from "./playerLink-BBLl5W47.js";
import { t as _ } from "./getCustomUrlParameter-BIwBWCXj.js";
import { t as v } from "./getCombat-B6_5Elau.js";
import { t as y } from "./getLogTime-zUq4F_1T.js";
// src/modules/logs/addGuildLogWidgets.js
var b = () => i("td", l()).find(n("Message")), x = (t) => a(t.href);
function S(t) {
	t.className = "";
}
function C(e) {
	(function(t) {
		let e = s(c, t).map(x).map(Number);
		return e.length && !e.some((t) => t === o());
	})(e) && (t(e.cells).forEach(S), e.classList.add("fshGrey"), e.classList.add("fshXSmall"));
}
async function w(t) {
	let e = p(t), n = await v(y(e), _(t.href, "combat_id")), r = n?.r?.combat?.items?.[0]?.n;
	r && (
	// src/modules/logs/guildGroupCombat.js
	function(t, e, n) {
		h(t.cells[2], f({ innerHTML: `${g(e.id, e.name)}'s group looted the item '<span class="fshGreen">${n}</span>'` }));
	})(e, n.r.combat.attacker.group.players[0], r);
}
// src/modules/logs/guildLog.js
function T() {
	d("GuildLog", 1, 3), u("hideNonPlayerGuildLogMessages") && function() {
		let t = b();
		if (!t) return;
		let n = e(t);
		t.innerHTML += "&nbsp;&nbsp;<span class=\"fshWhite\">(Guild Log messages not involving self are dimmed!)</span>", r(n, 3, 0).forEach(C);
	}(), u("groupCombatItems") && s("a[href*=\"&combat_id=\"]").filter((t) => m(t.previousSibling).includes("victorious")).forEach(w);
}
export { T as default };

//# sourceMappingURL=guildLog-DD0pp4dT.js.map