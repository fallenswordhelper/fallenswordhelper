import "./index-client-BxxFrumx.js";
import { t as e } from "./indexAjaxDoc-BLNvX20q.js";
import { t } from "./arrayFrom-BvkfFEPq.js";
import { t as n } from "./dataRows-g305asML.js";
import { t as r } from "./dateUtc-DrHrlL5C.js";
import { n as i } from "./retryAjax-BDDIkWhO.js";
import { t as a } from "./getTextTrim-HQSCI6A3.js";
import { t as o } from "./itemIdFromImg-BUKftsTt.js";
import { t as s } from "./partial-Dx0l5SL8.js";
import { u as c } from "./disclose-version-VpsR00ry.js";
import { t as l } from "./playerIdFromAnchor-IUb5b0JN.js";
import { t as u } from "./querySelector-BqTxtTyp.js";
import { t as d } from "./regExpFirstCapture-C6YGwScK.js";
import { mt as f } from "./constants-U9rLdBPe.js";
import { o as p } from "./now-DlWxc2Pp.js";
import { n as m, r as h } from "./idb-CP8fwoOD.js";
import { t as g } from "./fromEntries-COvL1suy.js";
import { t as _ } from "./alpha-ObMb3P1S.js";
import { t as v } from "./uniq-Si6ZvuQD.js";
import { t as y } from "./entries-CziJT7Xb.js";
import { t as b } from "./isArray-PYVr_yCW.js";
import { t as x } from "./dataObj-DS1S2KPC.js";
import { t as S } from "./fallback-BQWg1ttC.js";
import { t as C } from "./getValue-BptaB3YA.js";
// src/modules/notepad/superelite/processOldMobs.js
function w(e) {
	return y(e?.seData ?? {}).flatMap(([t, n]) => b(n) ? n.map(([n, r, i, a, o, s, c = -1]) => [
		n,
		t,
		r,
		i,
		e?.realms[a],
		o,
		s,
		c
	]) : [[
		n,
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
	let { time: t, creature: n, playerId: r, playerName: i, location: a, drop: o, creatureId: s } = e, c = a.match(/^(.*?)\s(\(\d+, \d+\))$/);
	return [
		t,
		n.replace(" (Super Elite)", "").replaceAll(" ", "_"),
		r,
		i,
		c ? c[1] : "realm unknown",
		c ? c[2] : "coordinates unknown",
		o,
		s
	];
}
var O = (e, t) => v(e.map(T).concat(t.map(T))).map(E).map(([e, t, n, r, i, a, o, s]) => [
	Number(e),
	t,
	Number(n),
	r,
	i,
	a,
	o,
	Number(s)
]).sort(([e], [t]) => t - e), k = (e) => (t) => g(v(t.map(([, e]) => e)).map((n) => [n, t.filter(([, e]) => e === n).map(([t, , n, r, i, a, o, s]) => [
	t,
	n,
	r,
	e.findIndex((e) => e === i),
	a,
	o,
	s
]).slice(0, 10)]));
function A(e, t) {
	let n = O(t.map(D), w(e)), r = v(n.map(([, , , , e]) => e)).sort(_);
	return {
		seData: k(r)(n),
		realms: r
	};
}
function j() {
	let e = S(C("seTrackerInterval"), x.seTrackerInterval);
	return Math.max(1, e) * 60;
}
// src/modules/notepad/superelite/seLogStore.js
var M = c(), N = !1, P = {}, F = 0, I = !1;
function L(e) {
	let t = j();
	return Math.max(0, t - (p() - (e?.lastUpdate ?? 0)), t - (p() - F));
}
function R(e) {
	let t = e.replace("<br>", " ").split(/[: /]/);
	return r([
		t[2],
		t[1],
		t[0],
		t[3],
		t[4]
	]);
}
function z(e) {
	let n = t(e.childNodes).filter((e) => e.nodeType === Node.TEXT_NODE && a(e) !== "");
	return n.length === 0 ? "" : n.map((e) => a(e)).join(" ");
}
var B = (e) => ({
	time: R(e.cells[0].innerHTML) / 1e3,
	creature: a(e.cells[1]),
	creatureId: Number(d(f, u("img", e.cells[1]).src)),
	playerId: l(u("a", e.cells[2])),
	playerName: a(u("a", e.cells[2])),
	location: z(e.cells[2]),
	drop: o(u("img", e.cells[3])) ?? "no drop"
});
async function V() {
	let t = await e({ cmd: "superelite" });
	if (!t || !u("img[src*=\"eliteslayerlog\"]", t)) return [];
	let r = u("#pCC table table", t);
	return n(r, 4, 0).map(B);
}
async function H() {
	F = p();
	let e = await V();
	e?.length && (P = A(P, e), h("fsh_seLog", {
		lastUpdate: F,
		...P
	}), M.set(P));
}
async function U() {
	for (N = !0, P = await m("fsh_seLog"), M.set(P); I;) N = !0, await i(L(P) * 1e3), I && await H(), N = !1;
}
function W(e, t) {
	I = t, e(I), I && !N && U();
}
function G() {
	let { subscribe: e, set: t } = c(0);
	return {
		subscribe: e,
		set: s(W, t)
	};
}
var K = G();
export { w as i, M as n, j as r, K as t };

//# sourceMappingURL=trackerPrefStore-DHZoxVxe.js.map