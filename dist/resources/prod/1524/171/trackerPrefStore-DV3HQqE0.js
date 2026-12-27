import "./index-client-DyszaFVG.js";
import { t as e } from "./indexAjaxDoc-NX5PympK.js";
import { t } from "./arrayFrom-BvkfFEPq.js";
import { t as i } from "./dataRows-Qd_FgmRu.js";
import { t as h } from "./dateUtc-3eOUtKbS.js";
import { n } from "./retryAjax-z3uZ3mK3.js";
import { t as a } from "./getTextTrim-CdcfNgkx.js";
import { t as p } from "./itemIdFromImg-BUKftsTt.js";
import { t as s } from "./partial-Dx0l5SL8.js";
import { t as c } from "./playerIdFromAnchor-DuJho1Jf.js";
import { t as l } from "./querySelector-BqTxtTyp.js";
import { t as f } from "./regExpFirstCapture-CngW5js5.js";
import { mt as d } from "./constants-DcTCECZz.js";
import { u } from "./disclose-version-DPjHecZT.js";
import { o } from "./now-DlWxc2Pp.js";
import { n as m, r } from "./idb-CURuRLpJ.js";
import { t as g } from "./fromEntries-PBgnAI6i.js";
import { t as _ } from "./alpha-BBbaDYOy.js";
import { t as v } from "./uniq-CsJ5tKin.js";
import { t as y } from "./entries-CziJT7Xb.js";
import { t as b } from "./isArray-PYVr_yCW.js";
import { t as x } from "./dataObj-DSim5D6J.js";
import { t as S } from "./fallback-BQWg1ttC.js";
import { t as C } from "./getValue-CioxCfDY.js";
// src/modules/notepad/superelite/processOldMobs.js
function w(e) {
	return y(e?.seData ?? {}).flatMap(([t, i]) => b(i) ? i.map(([i, h, n, a, p, s, c = -1]) => [
		i,
		t,
		h,
		n,
		e?.realms[a],
		p,
		s,
		c
	]) : [[
		i,
		t.replaceAll(" ", "_"),
		0,
		"",
		"",
		"",
		""
	]]);
}
// src/modules/notepad/superelite/mergeSeData.js
var T = (e) => e.join("|"), E = (e) => e.split("|");
function D(e) {
	let { time: t, creature: i, playerId: h, playerName: n, location: a, drop: p, creatureId: s } = e, c = a.match(/^(.*?)\s(\(\d+, \d+\))$/);
	return [
		t,
		i.replace(" (Super Elite)", "").replaceAll(" ", "_"),
		h,
		n,
		c ? c[1] : "realm unknown",
		c ? c[2] : "coordinates unknown",
		p,
		s
	];
}
var O = (e, t) => v(e.map(T).concat(t.map(T))).map(E).map(([e, t, i, h, n, a, p, s]) => [
	Number(e),
	t,
	Number(i),
	h,
	n,
	a,
	p,
	Number(s)
]).sort(([e], [t]) => t - e), k = (e) => (t) => g(v(t.map(([, e]) => e)).map((i) => [i, t.filter(([, e]) => e === i).map(([t, , i, h, n, a, p, s]) => [
	t,
	i,
	h,
	e.findIndex((e) => e === n),
	a,
	p,
	s
]).slice(0, 10)]));
function A() {
	let e = S(C("seTrackerInterval"), x.seTrackerInterval);
	return Math.max(1, e) * 60;
}
// src/modules/notepad/superelite/seLogStore.js
var j = u(), 
// src/modules/notepad/superelite/trackerPrefStore.js
M = !1, N = {}, P = 0, F = !1;
function I(e) {
	let t = A();
	return Math.max(0, t - (o() - (e?.lastUpdate ?? 0)), t - (o() - P));
}
var L = (e) => ({
	time: function(e) {
		let t = e.replace("<br>", " ").split(/[: /]/);
		return h([
			t[2],
			t[1],
			t[0],
			t[3],
			t[4]
		]);
	}(e.cells[0].innerHTML) / 1e3,
	creature: a(e.cells[1]),
	creatureId: Number(f(d, l("img", e.cells[1]).src)),
	playerId: c(l("a", e.cells[2])),
	playerName: a(l("a", e.cells[2])),
	location: function(e) {
		let i = t(e.childNodes).filter((e) => e.nodeType === Node.TEXT_NODE && a(e) !== "");
		return i.length === 0 ? "" : i.map((e) => a(e)).join(" ");
	}(e.cells[2]),
	drop: p(l("img", e.cells[3])) ?? "no drop"
});
async function R() {
	let t = await e({ cmd: "superelite" });
	if (!t || !l("img[src*=\"eliteslayerlog\"]", t)) return [];
	let h = l("#pCC table table", t);
	return i(h, 4, 0).map(L);
}
async function z() {
	P = o();
	let e = await R();
	e?.length && (N = function(e, t) {
		let i = O(t.map(D), w(e)), h = v(i.map(([, , , , e]) => e)).sort(_);
		return {
			seData: k(h)(i),
			realms: h
		};
	}(N, e), r("fsh_seLog", {
		lastUpdate: P,
		...N
	}), j.set(N));
}
async function B() {
	for (M = !0, N = await m("fsh_seLog"), j.set(N); F;) M = !0, await n(I(N) * 1e3), F && await z(), M = !1;
}
function V(e, t) {
	F = t, e(F), F && !M && B();
}
var H = function() {
	let { subscribe: e, set: t } = u(0);
	return {
		subscribe: e,
		set: s(V, t)
	};
}();
export { w as i, j as n, A as r, H as t };

//# sourceMappingURL=trackerPrefStore-DV3HQqE0.js.map