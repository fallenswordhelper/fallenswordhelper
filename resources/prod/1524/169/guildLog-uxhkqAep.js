import { t as e } from "./arrayFrom-BvkfFEPq.js";
import { t } from "./closestTable-BiLdpL7B.js";
import { t as n } from "./contains-CNcC6J7L.js";
import { t as r } from "./dataRows-g305asML.js";
import { t as i } from "./getArrayByTagName-D6XYUcUV.js";
import { t as a } from "./getPlayerId-BAXGBRsp.js";
import { t as o } from "./playerId-l1HJJFYQ.js";
import { t as s } from "./querySelectorArray-DpCExRwK.js";
import { St as c } from "./constants-U9rLdBPe.js";
import { t as l } from "./layout-DMxM2dzA.js";
import { t as u } from "./getValue-BptaB3YA.js";
import { t as d } from "./addLogColoring-Btl2Ae0d.js";
import { t as f } from "./createDiv-DF8LCUw0.js";
import { t as p } from "./closestTr-BzmKQbTr.js";
import { t as m } from "./getText-BSwwOoYz.js";
import { t as h } from "./insertElement-DgjegxFX.js";
import { t as g } from "./playerLink-CxDgdVgd.js";
import { t as _ } from "./getCustomUrlParameter-BIwBWCXj.js";
import { t as v } from "./getCombat-og8eXpge.js";
import { t as y } from "./getLogTime-C10VXjLd.js";
// src/modules/logs/addGuildLogWidgets.js
var b = () => i("td", l()).find(n("Message")), x = (e) => a(e.href);
function S(e) {
	e.className = "";
}
function C(e) {
	let t = s(c, e).map(x).map(Number);
	return t.length && !t.some((e) => e === o());
}
function w(t) {
	C(t) && (e(t.cells).forEach(S), t.classList.add("fshGrey"), t.classList.add("fshXSmall"));
}
function T() {
	let e = b();
	if (!e) return;
	let n = t(e);
	e.innerHTML += "&nbsp;&nbsp;<span class=\"fshWhite\">(Guild Log messages not involving self are dimmed!)</span>", r(n, 3, 0).forEach(w);
}
function E() {
	u("hideNonPlayerGuildLogMessages") && T();
}
// src/modules/logs/guildGroupCombat.js
function D(e, t, n) {
	h(e.cells[2], f({ innerHTML: `${g(t.id, t.name)}'s group looted the item '<span class="fshGreen">${n}</span>'` }));
}
async function O(e) {
	let t = p(e), n = await v(y(t), _(e.href, "combat_id")), r = n?.r?.combat?.items?.[0]?.n;
	r && D(t, n.r.combat.attacker.group.players[0], r);
}
function k() {
	u("groupCombatItems") && s("a[href*=\"&combat_id=\"]").filter((e) => m(e.previousSibling).includes("victorious")).forEach(O);
}
// src/modules/logs/guildLog.js
function A() {
	d("GuildLog", 1, 3), E(), k();
}
export { A as default };

//# sourceMappingURL=guildLog-uxhkqAep.js.map