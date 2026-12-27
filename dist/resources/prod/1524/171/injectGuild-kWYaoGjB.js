import { n as ea, t } from "./colouredDots-DZdVAti9.js";
import { t as n } from "./calf-CFMXEH_H.js";
import { t as r } from "./task-D1aNfmzc.js";
import { t as i } from "./contains-CoftlbX1.js";
import { t as a } from "./getArrayByTagName-5RZa0gGo.js";
import { t as o } from "./lastActivity-B7S8sbW1.js";
import { t as s } from "./numberIsNaN-CUzBEpyj.js";
import { t as c } from "./regExpFirstCapture-CngW5js5.js";
import { t as ee } from "./setTipped-Drht0BSC.js";
import { Dt as te, It as ne, K, Mt as re, St as ie, at as u, x, xt as ae } from "./constants-DcTCECZz.js";
import { t as f } from "./layout-B0yvanw7.js";
import { t as p } from "./addCommas-BmLUa77J.js";
import { t as m } from "./sendEvent-BICvaXZw.js";
import { t as h } from "./createDiv-BVWB432F.js";
import { t as g } from "./closestTable-_21sCY9o.js";
import { t as _ } from "./getElementsByTagName-BF7GXjp1.js";
import { t as v } from "./insertElement-DgjegxFX.js";
import { t as y } from "./on-NnM1NZeI.js";
import { r as b } from "./simpleCheckbox-OGt5tOYl.js";
import { t as d } from "./getValue-CioxCfDY.js";
import { t as S } from "./setValue-DbzygwI5.js";
import { t as C } from "./insertHtmlBeforeEnd-gTIzfWJW.js";
import { t as w } from "./querySelector-BqTxtTyp.js";
import { t as T } from "./createStyle-hBkU64X_.js";
import { t as oe } from "./currentGuildId-Dez36reP.js";
import { i as se, n as ce, r as le, t as ue } from "./levelHighlight--emNp6Gv.js";
import { t as E } from "./querySelectorArray-DJXTmWUP.js";
import { t as de } from "./getUrlParameter-C7ZlvKsp.js";
import { t as D } from "./setInnerHtml-0rYBKvhK.js";
import { t as et } from "./compressBio-BvqOItdq.js";
import { t as O } from "./getText-BSwwOoYz.js";
import { t as tt } from "./jQueryNotPresent-BYxVr5cR.js";
import { t as k } from "./onclick-CPLOaS-S.js";
import { t as A } from "./partial-Dx0l5SL8.js";
import { t as nt } from "./playerName-D9lJLxIB.js";
import { t as rt } from "./batch-BT2LG3jV.js";
import { t as it } from "./getPlayerId-DGzWwn3H.js";
import { t as at } from "./hrefStartsWith-BnEGtmtY.js";
import { t as ot } from "./openQuickBuffById-D1dXkFGG.js";
import { t as st } from "./indexAjaxDoc-NX5PympK.js";
import { t as ct } from "./dataRows-Qd_FgmRu.js";
import { t as j } from "./createSpan-BUrD96vK.js";
import { t as M } from "./getElementById-Cbk_S2nL.js";
import { t as N } from "./hasClass-BvYrBVp7.js";
import { t as lt } from "./hideElement-Bfb_GUq8.js";
import { t as ut } from "./trim-S2-B_FWF.js";
import { n as dt } from "./idb-CURuRLpJ.js";
import { t as en } from "./indexConstants-joVEdCgX.js";
import { i as tn, n as nn, r as rn } from "./guildActivity-CKw3umEd.js";
import { t as an } from "./createButton-CABWawdZ.js";
// src/modules/guild/activeMembers.js
var P = 0, F = 1;
function on(e, t) {
	let { mins: n } = o(t.dataset.tipped);
	return n < 44640 && (e[P] += 1, e[F] += Number(c(re, t.dataset.tipped))), e;
}
function sn() {
	let e = a("b", f()).find(i("Members"));
	if (e) {
		let t = ea(), n = t.reduce(on, [0, 0]);
		e.classList.add("tip-static");
		let r = s(n[F]) ? "" : `<br>Stamina: ${p(n[F])}`;
		ee(`Active: ${n[P]}/${t.length}${r}`, e);
	}
}
// src/modules/guild/compactRanks/compactRanks.js
var I = "compactRanks", L = 0, R = 0;
function z() {
	R.classList.toggle("compact-ranks", L);
}
function cn() {
	m("guild", "compactRanks"), L = !L, S(I, L), z();
}
function ln() {
	if (!f()) return;
	let e = _(K, f());
	(R = e[e.length - 1]) && (function() {
		let e = v(g(R.parentNode).parentNode, h({
			innerHTML: b(I),
			style: { textAlign: "center" }
		}));
		y(e, "change", cn);
	}(), L = d(I)) && z();
}
// src/modules/guild/guildXPLock.js
function B(e, t) {
	let n = c(t, e.replace(/,/g, ""));
	return n ? parseInt(n, 10) : 0;
}
function un() {
	let e = w("#pCC a[data-tipped^=\"<b>Guild XP</b>\"]");
	e && function(e) {
		let t = e.dataset.tipped, n = B(t, /XP Lock: <b>(?<lockXp>\d*)/), r = B(t, /XP: <b>(?<realXp>\d*)/);
		C(e.parentNode.nextElementSibling, ` (<b>${function(e, t) {
			let n = "";
			return e > t && (n = "+"), n + p(e - t);
		}(r, n)}</b>)`);
	}(e);
}
// src/modules/guild/injectViewGuild.js
var V = 0, H = 0, dn = (e) => [e, o(e.dataset.tipped).days], er = ([, e]) => e < 7, tr = ([e]) => [e, Number(c(ne, e.dataset.tipped))], nr = ([e, t]) => [
	e.parentNode.parentNode.rowIndex,
	V && t >= ce() && t <= se(),
	H && t >= ue() && t <= le()
], rr = (e) => e.map(([e]) => `.fshHighlight tr:nth-child(${e + 1})`).join(",");
function U(e, t) {
	if (e.length) {
		let n = `${rr(e)} {background-color: #${t};}`;
		v(document.body, T(n));
	}
}
// src/modules/guild/buffLinks.js
function ir(e) {
	C(e.parentNode, " <span class=\"smallLink\">[b]</span>");
}
function ar(e) {
	e.target.className === "smallLink" && (m("guild", "buffLinks"), ot(it(e.target.previousElementSibling.href)));
}
function or() {
	let e = E("#pCC a").filter(at(ae));
	rt([
		3,
		e,
		0,
		ir
	]), k(f(), ar);
}
// src/modules/guild/conflictInfo.js
function W(e) {
	return st({
		cmd: "guild",
		subcmd: "conflicts",
		page: e
	});
}
function G(e, t) {
	D(t, e.insertCell(-1));
}
function l(e, t, n) {
	let r = e.insertRow(e.rows.length - 2);
	return G(r, t), G(r, n), r;
}
function sr(e, t) {
	l(e, t.cells[0].innerHTML, `<b>${t.cells[6].innerHTML}</b>`);
}
async function cr(e, t, n) {
	t(n, await W(e + 1));
}
function q(e, t) {
	let n = w("#pCC input[name=\"page\"]", t);
	if (!n) return;
	let r = Number(n.value), i = function(e) {
		return Number(e.nextSibling.textContent.split("\xA0")[2]);
	}(n);
	(function(e, t, n) {
		let r = w("#pCC > table > tbody > tr > td > table", e);
		r && r.rows.length > 3 && (t === 1 && function(e) {
			let t = l(e, `<a href="${u}conflicts">Active Conflicts</a>`, "Score");
			k(t, (e) => {
				e.target.tagName === "A" && m("guildManage", "conflictHeader");
			});
		}(n), ct(r, 7, 0).forEach(A(sr, n)));
	})(t, r, e.node), i > r && cr(r, q, e);
}
async function lr(e) {
	let [t] = e.rows[6].cells[0].children;
	if (t) {
		let e = await W(1);
		q({ node: t }, e);
	}
}
function ur(e) {
	let t = e.target.dataset.linkto;
	m("guildManage", "toggleVisibilty", t);
	let n = M(t);
	if (!n) return;
	let r = N("fshHide", n);
	n.classList.toggle("fshHide"), r ? S(t, "") : S(t, "ON");
}
function J(e, t, n) {
	let r = (
	// src/modules/guild/panelToggle.js
	function(e) {
		return j({
			className: "fshLink",
			dataset: {
				linkto: e,
				tooltip: "Toggle Section"
			},
			textContent: "X"
		});
	})(n);
	v(e, function(e) {
		let t = j({
			className: "fshNoWrap",
			innerHTML: "[&nbsp;"
		});
		return v(t, e), C(t, "&nbsp;]"), t;
	}(r)), t.id = n, d(n) && lt(t), k(r, ur);
}
function dr(e) {
	J(e.rows[0].cells[1].children[0], e.rows[2].cells[0].children[0], "guildLogoControl");
}
function ei(e) {
	let t = e.rows[4].cells[1].children[0];
	D(ut(t.innerHTML), t), J(t, e.rows[6].cells[0].children[0], "statisticsControl");
}
function ti(e) {
	let t = e.rows[15]?.cells[1].children[0];
	t && J(t, e.rows[17].cells[0].children[0], "guildStructureControl");
}
// src/modules/guild/stamBars/toggleStyle.js
var Y = 0, X = null;
async function ni() {
	let e = await dt(en);
	if (e?.members) {
		X = {};
		for (let [t, n] of Object.entries(e.members)) if (n.length > 0) {
			let e = n.at(-1);
			X[t] = {
				current: e[1],
				max: e[3]
			};
		}
	}
}
function ri(e) {
	let t = function(e) {
		let t = O(e), n = X?.[t];
		return n ? Math.min(Math.round(n.current / n.max * 100), 100) : 0;
	}(e);
	return `.fshProgressBar tr:nth-child(${e.parentNode.parentNode.rowIndex + 1}) {background-image: linear-gradient(to right, rgba(255, 153, 0, 0.5) ${t}%, transparent ${t + 1}%)}`;
}
async function ii() {
	await ni();
	let e = _(K, f()), t = e[e.length - 1], n = E(ie, t);
	if (!n.length) return;
	let r = n.filter((e) => {
		let t = O(e);
		return X?.[t];
	});
	if (!r.length) return;
	t.classList.add("fshProgressBar");
	let i = r.map(ri).join("\n");
	Y = v(document.body, T(i)).sheet;
}
async function Z(e) {
	Y ? Y.disabled = !e : await ii();
}
// src/modules/guild/stamBars/stamBars.js
var Q = "enableStamBars", $ = 0;
function ai() {
	$ = !$, S(Q, $), Z($), m("guildManage", "StamBars");
}
// src/modules/guild/tracker/tracker.js
function oi(e) {
	e.target.id === "enableGuildActivityTracker" && (m("Guild Tracker", "togglePref"), S(x, e.target.checked), e.target.checked ? nn() : rn());
}
function si() {
	m("Guild Tracker", "showTracker"), tn();
}
function ci() {
	let e = w("#pCC img.guild_openGuildStore");
	if (!e) return;
	let t = e.parentNode;
	t.classList.add("fshRelative");
	let n = h({
		className: "fsh-tracker",
		innerHTML: `${b(x)}&nbsp;`
	});
	y(n, "change", oi);
	let r = an({ textContent: "Show" });
	k(r, si), v(n, r), v(t, n);
}
// src/modules/guild/manage.js
function li(e) {
	let t = a("b", e).filter(i("Relics"));
	if (t.length !== 1) return;
	let n = t[0].parentNode.nextElementSibling.children[0];
	D(`[ <a href="${u}reliclist">Control</a> ]&nbsp;`, n), k(n, (e) => {
		e.target.tagName === "A" && m("guildManage", "relic control");
	});
}
function ui(e) {
	let t = _("li", e);
	if (!t?.length) return;
	let n = t[t.length - 1].parentNode;
	C(n, `<li><a href="${te}${nt()}">Self Recall</a></li>`), k(n, (e) => {
		O(e.target) === "Self Recall" && m("guildManage", "Self Recall");
	});
}
function di(e, t) {
	r(3, t, [e]);
}
// src/modules/guild/injectGuild.js
function e() {
	r(3, t), r(3, un), r(3, sn), r(3, ln), ["-", "manage"].includes(n.subcmd) && function() {
		if (!f()) return;
		let e = f().lastElementChild.rows?.[2]?.cells[0].children[0];
		e && (function(e) {
			[
				dr,
				ei,
				ti,
				li,
				ui
			].forEach(A(di, e));
		}(e), d("showBuffLinks") && r(3, or), function(e) {
			tt() || (d("detailedConflictInfo") && r(3, lr, [e]), r(4, ci));
		}(e), function() {
			if (!w("#pCC img.guild_openGuildStore")) return;
			let e = _(K, f()), t = e[e.length - 1], n = v(g(t.parentNode).parentNode, h({
				innerHTML: b(Q),
				style: {
					marginBottom: "5px",
					textAlign: "center"
				}
			}));
			y(n, "change", ai);
		}(), ($ = d(Q)) && Z($));
	}(), n.subcmd === "view" && (V = d("highlightPlayersNearMyLvl"), H = d("highlightGvGPlayersNearMyLvl"), Number(de("guild_id")) !== oe() && (V || H) && function() {
		let e = E("#pCC a[data-tipped*=\"<td>VL:</td>\"]").map(dn).filter(er).map(tr).map(nr), t = e.filter(([, e]) => e), n = e.filter(([, e, t]) => !e && t);
		U(t, "4671C8"), U(n, "FF9900"), function(e, t) {
			if (e.length + t.length) {
				let e = _(K, f());
				e[e.length - 1].classList.add("fshHighlight");
			}
		}(t, n);
	}(), d("enableHistoryCompressor") && (
	// src/modules/guild/compressHistory.js
	function() {
		let e = a(K, f()).slice(-2, -1)[0];
		if (!e) return;
		let t = e.rows[0].cells[0], n = h({
			id: "profile-bio",
			innerHTML: t.innerHTML
		});
		D("", t), v(t, n), et();
	})());
}
export { e as default };

//# sourceMappingURL=injectGuild-kWYaoGjB.js.map