import { t as e } from "./all-C4W50BcX.js";
import { t } from "./getTextTrim-HQSCI6A3.js";
import { t as n } from "./myStats-BCs3Slc7.js";
import { t as r } from "./jsonStringify-c805LwQO.js";
import { t as i } from "./playerName-DcsEZkPi.js";
import { t as a } from "./sendException-DxzLh9fw.js";
import { t as o } from "./getMembrList-BefPaS4m.js";
import { t as s } from "./currentGuildId-DtMabCH6.js";
import { t as c } from "./entries-CziJT7Xb.js";
import { t as l } from "./isObject-CDmaKmfU.js";
// src/modules/logs/playerLogWidgets/isAllyEnemy.js
var u = (e) => e.username, d = null;
async function f() {
	let e = await n(!1);
	return e?.username === i() ? (e._allies && e._enemies || a(`myStats returned ${r(e)}`), {
		...e._allies && { _allies: e._allies.map(u) },
		...e._enemies && { _enemies: e._enemies.map(u) }
	}) : {};
}
function p() {
	return d ||= f();
}
async function m(e) {
	return (await p())._allies?.includes(e);
}
async function h(e) {
	return (await p())._enemies?.includes(e);
}
// src/modules/logs/playerLogWidgets/isGuildMate.js
var g = null;
async function _() {
	let e = await o(!1);
	if (e) return c(e).filter(([, e]) => l(e)).map(([e]) => e);
}
async function v(e) {
	return s() && !g && (g = _()), (await g)?.includes(e);
}
// src/modules/logs/playerLogWidgets/relatePlayer.js
async function y(n) {
	let r = "", i = t(n), [a, o, s] = await e([
		v(i),
		m(i),
		h(i)
	]);
	return a ? r = "guild" : o ? r = "ally" : s && (r = "enemy"), [n, r];
}
export { v as n, y as t };

//# sourceMappingURL=relatePlayer-Z100cPfq.js.map