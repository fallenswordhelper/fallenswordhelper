import { t } from "./getText-BSwwOoYz.js";
import { t as e } from "./insertHtmlBeforeEnd-gTIzfWJW.js";
import { t as c } from "./replaceDoubleSpace-DjVU_D-l.js";
import { t as r } from "./toLowerCase-CGmpTCTz.js";
import { t as i } from "./escapeHtml-DACcvhPq.js";
import { t as a } from "./getValue-CioxCfDY.js";
import { t as o } from "./setValue-DbzygwI5.js";
import { t as s } from "./shouldBeArray-DJg4MMj-.js";
import { n, t as l } from "./getIsOwnGuild-DSetIN5J.js";
import { n as u } from "./profile-afHAXMqS.js";
// src/modules/profile/profileInjectGuildRel.js
var d = [
	[
		"self",
		"fshGreen",
		"guildSelfMessage"
	],
	[
		"friendly",
		"fshOliveDrab",
		"guildFrndMessage"
	],
	[
		"old",
		"fshDarkCyan",
		"guildPastMessage"
	],
	[
		"enemy",
		"fshRed",
		"guildEnmyMessage"
	]
], f = [
	["guildFrnd", "friendly"],
	["guildPast", "old"],
	["guildEnmy", "enemy"]
];
function p() {
	let p = n();
	p ? function(n) {
		let u = l() ? (o("guildSelf", t(n)), "self") : function(t) {
			let e = f.map(([t, e]) => [function(t) {
				let e = s(t);
				return e ? e.map(c).map(r) : [];
			}(t), e]), i = c(r(t)), a = e.find(([t]) => t.includes(i));
			if (a) return a[1];
		}(t(n));
		u && function(t, c) {
			let [, r, o] = d.find(([t]) => t === c);
			t.parentNode.classList.add(r);
			let s = a(o);
			s && s.length > 0 && e(t.parentNode, `<br>${i(s)}`);
		}(n, u);
	}(p) : u() && o("guildSelf", "");
}
export { p as default };

//# sourceMappingURL=profileInjectGuildRel-B33rdDB2.js.map