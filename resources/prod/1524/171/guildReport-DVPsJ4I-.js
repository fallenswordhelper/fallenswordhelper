import { t as v } from "./getMembrList-BZiMSu9z.js";
import { t as ce } from "./currentGuildId-Dez36reP.js";
import { t as n } from "./jQueryNotPresent-BYxVr5cR.js";
import { t as i } from "./task-D1aNfmzc.js";
import { r } from "./useItem-VnoICoql.js";
import { t as a } from "./queue-CqM8Dpx8.js";
import { t as o } from "./sendEvent-BICvaXZw.js";
import { t as s } from "./classHandler-BASjTxpi.js";
import { t as c } from "./classPair-CKIvCSE_.js";
import { t as l } from "./closestTr-D0WlXh9x.js";
import { t as u } from "./getElementsByTagName-BF7GXjp1.js";
import { t as d } from "./onclick-CPLOaS-S.js";
import { t as f } from "./partial-Dx0l5SL8.js";
import { t as p } from "./playerId-Dvy5QRm5.js";
import { t as m } from "./regExpFirstCapture-CngW5js5.js";
import { t as h } from "./setInnerHtml-0rYBKvhK.js";
import { bt as g } from "./constants-DcTCECZz.js";
import { t as _ } from "./layout-B0yvanw7.js";
import { t as e } from "./system-BuxcID9h.js";
import { t as y } from "./itemId-BWhk1eLY.js";
import { t as b } from "./batch-BT2LG3jV.js";
import { t as x } from "./insertElement-DgjegxFX.js";
import { t as S } from "./querySelectorAll-tFTBFfVq.js";
import { t as C } from "./createDiv-BVWB432F.js";
import { t as w } from "./closestTd-B127vAt2.js";
import { t as ee } from "./getText-BSwwOoYz.js";
import { t as te } from "./onlineDot-Cf0Mu71Q.js";
import { t as T } from "./playerLink-BBLl5W47.js";
import { t as E } from "./calf-CFMXEH_H.js";
import { t as D } from "./contains-CoftlbX1.js";
import { t as O } from "./containsText-CUHBdO8H.js";
import { t as k } from "./querySelectorArray-DJXTmWUP.js";
import { t as A } from "./getUrlParameter-C7ZlvKsp.js";
// src/modules/guild/inventory/guildReport/eventHandlers.js
var j = `<span class="guildReportSpinner" style="background-image: url('${e}ui/misc/spinner.gif');"></span>`;
function M(e) {
	h("<span class=\"fastWorn\">Worn</span>", e);
}
async function N(e, t, n, i) {
	(await a(y(t), m(g, t), n, i)).r !== 1 && (i === "recall" ? function(e) {
		h("<span class=\"fastWorn\">You successfully recalled the item</span>", e);
	}(e) : M(e));
}
function P(e, t, n) {
	N(e, t, n, "recall");
}
var F = [
	["fast-bp", function(e, t) {
		o("GuildReport", "Fast BP"), P(e, t, 0);
	}],
	["fast-gs", function(e, t) {
		o("GuildReport", "Fast GS"), P(e, t, 1);
	}],
	["fast-wear", async function(e, t) {
		o("GuildReport", "Fast Wear"), Number(m(g, t)) === p() ? (await r(y(t)), M(e)) : N(e, t, 0, "wear");
	}]
], I = [
	["sendLink", function(e) {
		let t = e.parentNode.parentNode;
		if (!t) return;
		let [{ href: n }] = t.children;
		n && (F.find(f(c, e))[1](t, n), h(j, t));
	}],
	["a-reply", function(e) {
		window.openQuickMsgDialog(e.getAttribute("target_player"));
	}],
	["fshBl", function(e) {
		o("GuildReport", "Collapsible");
		let t = l(e).nextElementSibling, n = t.className === "fshHide" ? "" : "fshHide";
		for (; t && !t.children[0].hasAttribute("bgcolor");) t.className = n, t = t.nextElementSibling;
	}]
], 
// src/modules/guild/inventory/guildReport/makeFastRecall.js
L = "<span class=\"sendLink fast-bp\">Fast BP</span> | ", R = "<span class=\"sendLink fast-gs\">Fast GS</span>", z = " | <span class=\"sendLink fast-wear\">Fast Wear</span>", ne = 0, B = 0, V = 0, H = 0, U = 0, W = [
	[
		!0,
		!0,
		function() {
			return (H ||= C({ innerHTML: L + R + z })).cloneNode(!0);
		}
	],
	[
		!0,
		!1,
		function() {
			return (U ||= C({ innerHTML: R + z })).cloneNode(!0);
		}
	],
	[
		!1,
		!0,
		function() {
			return (V ||= C({ innerHTML: L + R })).cloneNode(!0);
		}
	],
	[
		!1,
		!1,
		function() {
			return (B ||= C({ innerHTML: R })).cloneNode(!0);
		}
	]
];
function G(e, t, n) {
	return n[0] === e && n[1] === t;
}
// src/modules/guild/inventory/guildReport/prepareChildRows.js
var K = null, q = [];
function J(e, t) {
	let n = K[t];
	x(n, e);
}
function Y(e) {
	q.push(function(e) {
		let t = !(ne ||= /* @__PURE__ */ RegExp("<b>|Bottle|Brew|Draft|Elixir|Potion|Jagua Egg|Gut Rot Head Splitter|Serum")).test(e.previousElementSibling.innerHTML), n = e.children.length === 2;
		return W.find(f(G, t, n))[2]();
	}(e));
}
function X() {
	b([
		3,
		q,
		0,
		J
	]);
}
function Z() {
	_() && (K = S("#pCC table table tr:not(.fshHide) td:nth-of-type(3n)"), q = [], b([
		3,
		K,
		0,
		Y,
		X
	]));
}
function re(e) {
	let t = ee(e);
	E.membrList?.[t] && h(`${te({ last_login: E.membrList[t].last_login })}${T(E.membrList[t].id, t)} [ <span class="a-reply fshLink" target_player=${t}>m</span> ]`, e), h("<span class=\"fshFloatRight fshXSmall\">[ <button class=\"fshBl fshBls\" type=\"button\">X</button> ]</span>", w(e).nextElementSibling);
}
function ie() {
	let e = S("#pCC table table tr:not(.fshHide) td[bgcolor=\"#DAA534\"][colspan=\"2\"] b");
	b([
		3,
		e,
		0,
		re
	]);
}
// src/modules/guild/inventory/guildReport/searchUser.js
var Q = 0, $ = 0;
function ae(e) {
	e.children[0].hasAttribute("bgcolor") && ($ = O(Q, e.children[0].children[0])), $ || (e.className = "fshHide");
}
function oe() {
	if (!(Q = A("user")) || !k("#pCC table table td[bgcolor=\"#DAA534\"] b").some(D(Q))) return;
	let e = S("#pCC table table tr");
	b([
		2,
		e,
		0,
		ae
	]);
}
// src/modules/guild/inventory/guildReport/guildReport.js
async function se() {
	await v(!1), i(3, ie);
}
function t() {
	!n() && ce() && (se(), i(2, oe), i(3, Z), d(u("table", _())[1], s(I)));
}
export { t as default };

//# sourceMappingURL=guildReport-DVPsJ4I-.js.map