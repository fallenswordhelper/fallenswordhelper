import { n as e, r as c, t } from "./useItem-VnoICoql.js";
import { t as r } from "./indexAjaxData-_I1Qu9UV.js";
import { t as i } from "./guildInventory-CYr-_tz-.js";
import { t as a } from "./_dataAccess-B1JXdQ9J.js";
import { t as o } from "./htmlResult-Te0y0Y6F.js";
import { t as s } from "./errorDialog-S9tHdfiC.js";
import { n, t as l } from "./backpackOk-F7bAQ7qw.js";
import { t as u } from "./takeItem-dqbDEPik.js";
// src/modules/app/guild/inventory/recall.js
function d(e, c, t) {
	return i({
		subcmd2: "recall",
		id: e,
		player_id: c,
		mode: t
	});
}
// src/modules/_dataAccess/daGuildRecall.js
async function f(e, c, t) {
	let i = await r({
		cmd: "guild",
		subcmd: "inventory",
		subcmd2: "recall",
		id: e,
		player_id: c,
		mode: t
	});
	return o(i);
}
// src/modules/ajax/recallItem.js
async function p(c, t, r) {
	let i = await a(d, f, c, t, r);
	return e(i);
}
// src/modules/ajaxQueue/doAction.js
async function m(e, c, t) {
	return await e(c), t;
}
async function h(e, r) {
	return r.r === 0 && e !== "recall" && (
	// src/modules/ajaxQueue/pipeRecallToQueue.js
	function(e, r, i) {
		if (!l(i)) return;
		let a = i.items[i.items.length - 1].a;
		if (e === "wear") return m(c, a, r);
		if (e === "use") return m(t, a, r);
	})(e, r, await n()), r;
}
async function g([e, c, t, r, i]) {
	await i;
	let a = await p(e, c, t);
	if (s(a), a) return h(r, a);
}
async function _(e, r, i) {
	return await i, function(e, r) {
		return r.r === 0 && e !== "take" ? (
		// src/modules/ajaxQueue/pipeTakeToQueue.js
		function(e, r) {
			if (e === "wear") return m(c, r.b, r);
			if (e === "use") return m(t, r.b, r);
		})(e, r) : r;
	}(r, await u(e));
}
// src/modules/ajaxQueue/queue.js
var v = Promise.resolve();
function y() {
	return v ||= Promise.resolve();
}
function b(e, c) {
	return v = _(e, c, y());
}
function x(e, c, t, r) {
	return v = g([
		e,
		c,
		t,
		r,
		y()
	]);
}
export { b as n, x as t };

//# sourceMappingURL=queue-CqM8Dpx8.js.map