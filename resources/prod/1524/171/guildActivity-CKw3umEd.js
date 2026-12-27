import { t as e } from "./devStdOut-DnXVAaPJ.js";
import { o as t } from "./now-DlWxc2Pp.js";
import { n, t as r } from "./constants-DcTCECZz.js";
import { t as i } from "./getValue-CioxCfDY.js";
import { n as a } from "./retryAjax-z3uZ3mK3.js";
import { t as o } from "./jQueryPresent-DfPgNw1j.js";
import { t as s } from "./runDefault-C5NGzMx7.js";
import { t as c } from "./ranksView-B-p6dSUE.js";
import { n as l, r as u } from "./idb-CURuRLpJ.js";
import { t as d } from "./indexConstants-joVEdCgX.js";
import { t as f } from "./profile-BmOcr7P9.js";
import { t as p } from "./lastActivityToDays-sy3Y8xon.js";
// src/modules/chrome/pageSwitcher/loader/guildTracker.js
function m() {
	s(import("./mountGuildTracker.svelte-HrQf2Kpt.js"));
}
async function h(e) {
	let t = await f(e, !0);
	return t?.current_stamina ? t : null;
}
function g(e, t) {
	return e.members[t] || (e.members[t] = []), e.members[t];
}
function _(n, r, i) {
	let a = p(n.last_activity), o = i.length > 0 ? i.at(-1) : null;
	if (!(
	// src/modules/notepad/guildTracker/memberDataProcessor.js
	function(e, t, n, r) {
		if (e.length === 0) return !0;
		let i = e.at(-1), a = r <= 7;
		return i[1] !== n.current_stamina || i[2] !== t.level || a && i[3] !== n.stamina || i[5] !== t.vl || i[6] !== (t.guild_xp || 0);
	})(i, n, r, a)) o[4] = t(), o[0] = a, e(`Guild Tracker: ${n.name} - no changes, updating check timestamp`);
	else {
		let s = o?.[7];
		if (!s || t() - s > 86400) {
			let o = function(e, n, r) {
				let i = t(), a = [];
				return a[0] = r, a[1] = n.current_stamina, a[2] = e.level, a[3] = n.stamina, a[4] = i, a[5] = e.vl, a[6] = e.guild_xp || 0, a[7] = i, a;
			}(n, r, a);
			i.push(o), e(`Guild Tracker: ${n.name} - significant changes + 24h elapsed, adding new record`);
		} else (function(e, n, r, i) {
			let a = e.at(-1);
			a[0] = i, a[1] = r.current_stamina, a[2] = n.level, a[3] = r.stamina, a[4] = t(), a[5] = n.vl, a[6] = n.guild_xp || 0;
		})(i, n, r, a), e(`Guild Tracker: ${n.name} - significant changes, updating existing record`);
	}
}
async function v(t, n) {
	for (let r of t) try {
		e(`Guild Tracker: Fetching profile for ${r.name}`);
		let t = await h(r.name);
		if (!t) {
			e(`Guild Tracker: No profile data for ${r.name}`);
			continue;
		}
		_(r, t, g(n, r.name));
	} catch (t) {
		e(`Guild Tracker: Failed to fetch ${r.name}: ${t.message}`);
	}
}
function y(e, n) {
	return e.filter((e) => {
		let i = n.members[e.name];
		if (!i || i.length === 0) return !0;
		let a = i.at(-1);
		return t() - a[4] > r;
	});
}
// src/modules/notepad/guildTracker/waitTimeCalculator.js
function b(e) {
	let t = Math.floor(e / 1e3), n = Math.floor(t / 3600), r = Math.floor(t % 3600 / 60), i = t % 60;
	return `${n.toString().padStart(2, "0")}:${r.toString().padStart(2, "0")}:${i.toString().padStart(2, "0")}`;
}
function x(i, a) {
	if (y(a, i).length > 0) {
		let r = t() - i.lastUpdate, a = Math.max(0, (30 - r) * n);
		return e(`Guild Tracker: Members need update, waiting ${b(a)} (min interval)`), a;
	}
	let { waitTime: o, oldestUpdateTime: s } = function(e, i) {
		let a = function(e, t) {
			let n = null;
			if (e?.members) {
				for (let [r, i] of Object.entries(e.members)) if (t.has(r) && i.length > 0) {
					let e = i.at(-1)[4];
					(!n || e < n) && (n = e);
				}
			}
			return n;
		}(e, new Set(i.map((e) => e.name)));
		return {
			waitTime: function(e) {
				if (!e) return r * n;
				let i = e + r;
				return Math.max(60, i - t()) * n;
			}(a),
			oldestUpdateTime: a
		};
	}(i, a), c = s ? ((t() - s) / 3600).toFixed(1) : "N/A";
	return e(`Guild Tracker: All members current, oldest update ${c}h ago, next update in ${b(o)}`), o;
}
// src/modules/notepad/guildTracker/guildActivity.js
var S = { running: !1 };
async function C() {
	let e = await c();
	return e.s ? e.r.flatMap((e) => e.members) : null;
}
async function w(n, r) {
	let i = y(r, n), a = i.slice(0, 3);
	e(`Guild Tracker: ${i.length} members need update, processing batch of ${a.length}`), await v(a, n), n.lastUpdate = t(), await u(d, n);
	let o = i.length - a.length;
	return e(`Guild Tracker: Batch complete, ${o} members remaining`), { remaining: o };
}
async function T() {
	if (S.running) {
		e("Guild Tracker: Already running");
		return;
	}
	e("Guild Tracker: Starting background process"), S.running = !0;
	let n = await l("fsh_guildActivity") || {
		lastUpdate: t(),
		members: {}
	}, r = await C();
	if (!r) e("Guild Tracker: Failed to get guild members, stopping"), S.running = !1;
	else for (e(`Guild Tracker: Monitoring ${r.length} guild members`); S.running;) try {
		let t = x(n, r), i = Date.now() + t;
		for (; Date.now() < i && S.running;) {
			let t = i - Date.now();
			if (t <= 0) break;
			await a(Math.min(t, 3e5));
			let n = i - Date.now();
			n > 3e5 && S.running && e(`Guild Tracker: Still waiting... ${Math.round(n / 1e3 / 60)} min remaining`);
		}
		S.running && await w(n, r);
	} catch (t) {
		e(`Guild Tracker: Error in main loop: ${t.message}`), await a(6e4);
	}
}
function E() {
	o() && T();
}
function D() {
	e("Guild Tracker: Stopping background process"), S.running = !1;
}
function O() {
	o() && i("enableGuildActivityTracker") && E();
}
export { m as i, E as n, D as r, O as t };

//# sourceMappingURL=guildActivity-CKw3umEd.js.map