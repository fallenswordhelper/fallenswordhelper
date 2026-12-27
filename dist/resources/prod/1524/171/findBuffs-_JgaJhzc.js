import { t as sn } from "./guildManage-CyPz5cQX.js";
import { t as cn } from "./indexAjaxData-_I1Qu9UV.js";
import { t as n } from "./retryAjax-z3uZ3mK3.js";
import { t as r } from "./sendEvent-BICvaXZw.js";
import { t as i } from "./arrayFrom-BvkfFEPq.js";
import { t as a } from "./csvSplit-CyR5Tnoy.js";
import { t as o } from "./getElementById-Cbk_S2nL.js";
import { t as s } from "./getText-BSwwOoYz.js";
import { t as c } from "./jQueryNotPresent-BYxVr5cR.js";
import { t as l } from "./lastActivity-B7S8sbW1.js";
import { t as u } from "./onclick-CPLOaS-S.js";
import { t as d } from "./partial-Dx0l5SL8.js";
import { t as ee } from "./playerName-D9lJLxIB.js";
import { t as f } from "./querySelectorArray-DJXTmWUP.js";
import { t as p } from "./regExpFirstCapture-CngW5js5.js";
import { t as m } from "./trim-S2-B_FWF.js";
import { t as h } from "./setInnerHtml-0rYBKvhK.js";
import { t as g } from "./buffObj-DQ6w7N8O.js";
import { t as _ } from "./calf-CFMXEH_H.js";
import { It as te, U as ne, jt as re, wt as ie } from "./constants-DcTCECZz.js";
import { t as v } from "./layout-B0yvanw7.js";
import { t as y } from "./createDocument-BSjx-T-2.js";
import { t as b } from "./getValue-CioxCfDY.js";
import { t as x } from "./setValue-DbzygwI5.js";
import { t as ae } from "./alpha-BBbaDYOy.js";
import { t as oe } from "./isObject-CDmaKmfU.js";
import { t as S } from "./isUndefined-ChcGs6y7.js";
import { t as se } from "./fallback-BQWg1ttC.js";
import { t as ce } from "./simpleCheckbox-OGt5tOYl.js";
import { t as le } from "./contains-CoftlbX1.js";
import { t as ue } from "./getArrayByTagName-5RZa0gGo.js";
import { t as C } from "./getElementsByTagName-BF7GXjp1.js";
import { t as de } from "./onlineDot-Cf0Mu71Q.js";
import { t as et } from "./querySelector-BqTxtTyp.js";
import { t as tt } from "./regExpExec-BC8iIfmU.js";
import { t as w } from "./intValue-BdBzlTCl.js";
// src/modules/ajax/onlinePlayersPage.js
function T(e) {
	return cn({
		cmd: "onlineplayers",
		page: e
	});
}
function E(e, t, n) {
	let r = (
	// src/modules/system/path.js
	function(e, t, n) {
		let r = e, i = t.split("."), a = i.length;
		for (let e = 0; e < a; e += 1) {
			if (se(!r, !oe(r))) return n;
			r = r[i[e]];
		}
		return r;
	})(e, t, n);
	return S(r) ? n : r;
}
// src/modules/system/stringSort.js
function nt(e, t) {
	var n;
	let r = E(e, _.sortBy, "a"), i = E(t, _.sortBy, "a");
	return n = ae(r, i), _.sortAsc ? n : -n;
}
// src/modules/notepad/findBuffs/assets.js
function rt(e) {
	return `<option value="${e.id}">${e.name}</option>`;
}
var it = {
	header: "Buff",
	what: "buff",
	control() {
		return `<select style="width:140px;" id="selectedBuff">${g.map(rt).join("")}</select>`;
	},
	cutoff: "175 buff",
	searched: "Nicknames of buff searched",
	potential: "buff",
	processed: "Buff",
	progress: "buffers"
}, at = {
	header: "Other",
	what: "text",
	control() {
		return `<input style="width:140px;" class="custominput" id="textToSearchFor" type="text" title="Text to search for" value="${b("textToSearchFor") || ""}">`;
	},
	cutoff: "500+ play",
	searched: "Text searched for",
	potential: "play",
	processed: "Play",
	progress: "Other"
}, 
// src/modules/notepad/findBuffs/bufferProgress.js
D = null;
function O() {
	D = o("bufferProgress");
}
function k(e, t) {
	h(e, D), S(t) || (D.className = `buffProg ${t}`);
}
// src/modules/notepad/findBuffs/minLvl.js
var A = 0;
function j() {
	return A ? 500 : 1;
}
function M(e, t) {
	return `<table class="fshFind"><tbody><tr><td rowspan="2" colspan="2" class="headCell"><h1>Find ${e.header}</h1></td><td class="findLabel">Select ${e.what} to search for:</td><td>${e.control()}</td></tr>${function(e) {
		return `<tr><td class="findLabel">Level ${e.cutoff}ers only:</td><td><input id="level175" type="checkbox"></td></tr>`;
	}(e)}${function(e) {
		return `<tr><td class="leftLabel">${e.searched}:&nbsp;</td><td id="buffNicks">&nbsp;</td><td class="findLabel">Search guild members:</td><td><input id="guildMembers" type="checkbox" checked></td></tr>`;
	}(e)}<tr><td class="findLabel"># potential ${e.potential}ers to search:&nbsp;</td><td id="potentialBuffers"></td><td class="findLabel">Search allies/enemies:${ce("Search Allies/Enemies", "The checkbox enables searching your own personal allies/enemies list for buffs.<br><br>Additional profiles to search can be added in the text field to the right, separated by commas.")}</td><td><input id="alliesEnemies" type="checkbox" checked><input class="extraProfile" class="custominput" id="extraProfile" type="text" title="Extra profiles to search" value="${t || ""}"></td></tr>${function(e) {
		return `<tr><td class="findLabel"># ${e.processed}ers processed:&nbsp;</td><td id="buffersProcessed">0</td><td class="findLabel">Search online list:</td><td><select class="selectOnline" id="onlinePlayers"><option value="0">Disabled</option><option value="49">Short (fastest)</option><option value="47">Medium (medium)</option><option value="45">Long (slowest)</option></select></td></tr>`;
	}(e)}${function(e) {
		return `<tr><td class="findLabel">Find ${e.progress} progress:&nbsp;</td><td class="buffProg" id="bufferProgress">Idle</td><td align="center"><input id="clearresultsbutton" class="custombutton" type="button" value="Clear Results"></td><td align="center"><input id="findbuffsbutton" class="custombutton" type="button" value="Find Buffers"></td></tr>`;
	}(e)}</tbody></table>${function(e) {
		return `<br><h1>Potential ${e.processed}ers and Bio Info</h1><br><table class="fshResult" id="buffTable"><tbody><tr><th class="nameCol">&nbsp;Name</th><th class="infoCol">&nbsp;Player Info</th><th>&nbsp;Notable Bio Text</th></tr></tbody></table><br>`;
	}(e)}<div class="disclaim">Disclaimer: This functionality does a simple text search for the terms above. It is not as smart as you are, so please do not judge the results too harshly. It does not search all online players, just a subset of those that have been on recently. The aim is to be fast and still return a good set of results. This feature is a work in progress, so it may be tweaked and enhanced over time.</div>`;
}
// src/modules/notepad/findBuffs/parseProfileAndDisplay.js
var ot = /Level<br>(?<lvl>\d+)%/;
function N(e) {
	window.openQuickMsgDialog(e.target.getAttribute("target_player"));
}
function P(e, t) {
	e.innerHTML += `${t}<br>`;
}
// src/modules/notepad/findBuffs/findBuffs.js
var F = 0, I = 0, L = 0, R = 0, z = 0, B = 0, V = 0;
function H(e, t) {
	h(e, o(t));
}
async function st(e) {
	(function(e, t) {
		let n = y(e), r = o("profile-bio", n);
		if (!r) return;
		let i = r.innerHTML, a = function(e, t) {
			let n = RegExp(`^.*\\b(?:(?:${t.replace(/,/g, ")|(?:")}))\\b.*$`, "gim");
			return [...e.matchAll(n)].map((e) => e[0]);
		}(i, t.findBuffNicks);
		a.length > 0 && function(e, t, n, r) {
			let i = function(e) {
				let t = o("pCC", e), n = C("p", t)[0];
				return tt(/(?<mins>\d{1,2}) mins, (?<secs>\d{1,2}) secs/, s(n));
			}(n), a = o("buffTable").insertRow(-1);
			(function(e) {
				let t = e.newRow.insertCell(0);
				t.style.verticalAlign = "top", h(function(e, t, n, r) {
					let i = function(e) {
						return s(C("h1", o("pCC", e))[0]);
					}(e), a = function(e) {
						return w(s(o("profileLeftColumn", e).children[4].children[0].rows[0].cells[1]));
					}(e), c = function(e) {
						return w(s(o(ne, e)));
					}(e), l = parseInt(n[1], 10);
					return `<nobr>${de({ min: l })}&nbsp;<a href="${t.href}" target="new" class="tip-static" data-tipped="${r.replace(/['"\n]/g, "")}">${i}</a>&nbsp;<span class="fshBlue">[<span class="a-reply fshLink" target_player="${i}">m</span>]</span></nobr><br><span class="fshGrey">Level:&nbsp;</span>${a}&nbsp;(${c})`;
				}(e.doc, e.callback, e.lastActivity, e.bioCellHtml), t), $(".a-reply").on("click", N);
			})({
				newRow: a,
				doc: n,
				callback: t,
				lastActivity: i,
				bioCellHtml: e
			}), function(e, t, n, r) {
				let i = e.insertCell(1);
				h(function(e, t, n) {
					let r = "fshRed";
					t >= 100 && (r = "fshGreen");
					let i = "<span class=\"fshRed\">No</span>";
					return n && (i = "<span class=\"fshGreen\">Yes</span>"), `<table><tbody><tr><td colspan="2" class="resAct">Last Activity:</td><td colspan="2"><nobr>${e[0]}</nobr></td></tr><tr><td class="resLbl">Sustain:</td><td class="resVal ${r}">${t}%</td><td class="resLbl">Extend:</td><td class="resVal">${i}</td></tr>`;
				}(t, n, r), i), i.style.verticalAlign = "top";
			}(a, i, function(e) {
				let t = ue("a", o("profileLeftColumn", e)).find(le("Sustain"));
				if (t) {
					let e = t.parentNode.parentNode.parentNode.nextElementSibling.children[0].dataset.tipped;
					return parseInt(p(ot, e), 10) || -1;
				}
				return 0;
			}(n), function(e) {
				return et("img.tip-static[data-tipped*=\"Extend\"]", e);
			}(n)), function(e, t) {
				let n = e.insertCell(2);
				t.forEach(d(P, n));
			}(a, r);
		}(i, t, n, a), function() {
			let e = o("buffersProcessed"), t = parseInt(s(o("potentialBuffers")), 10), n = parseInt(s(e), 10);
			h(n + 1, e), t === n + 1 && k("Done.", "fshBlue");
		}();
	})(await n(e), {
		href: e,
		findBuffNicks: F
	});
}
function U() {
	H(L.length, "potentialBuffers"), L.length <= 0 ? k("Done.", "fshBlue") : (k("Parsing player data ...", "fshGreen"), L.forEach(st));
}
function W(e, t) {
	ee() !== m(t) && L.push(e);
}
function ct(e, t) {
	var n;
	(n = function(e) {
		return parseInt($(e).find("td:eq(2)").text().replace(/,/g, ""), 10);
	}(t)) >= I && n >= j() && W($(t).find("td:eq(1) a").attr("href"), $(t).find("td:eq(1) a").text());
}
async function lt(e, t, n) {
	let r = e === 1 ? Math.round(R * t / 50) : e + 1;
	k(`Parsing online page ${e} ...`), n(await T(r));
}
function G(e) {
	let t = y(e), n = function(e) {
		return parseInt($(e).find("input[name=\"page\"]:last").val().replace(/\D/g, ""), 10);
	}(t);
	n !== 1 && function(e) {
		$(e).find("table:contains(\"Username\")>tbody>tr:has(td>a[href*=\"cmd=profile&player_id=\"])").each(ct);
	}(t);
	let r = function(e) {
		return parseInt($(e).find("td:has(input[name=\"page\"]):last").text().replace(/\D/g, ""), 10);
	}(t);
	n < r ? lt(n, r, G) : U();
}
async function K() {
	(R = parseInt(o("onlinePlayers").value, 10)) === 0 ? U() : G(await T(1));
}
function q(e) {
	let { tipped: t } = e.dataset, { mins: n } = l(t);
	(function(e, t, n) {
		return e < 5 && t >= I && t >= n;
	})(n, Number(p(te, t)), j()) && W(e.href, s(e));
}
function ut(e) {
	B.push(re + e);
}
async function J(e) {
	{
		let t = await n(e), r = y(t);
		f("#profileLeftColumn a[data-tipped*=\"Last Activity\"]", r).forEach(q), (V += 1) === B.length && K();
	}
}
function dt(e, t) {
	return t !== 0;
}
function en(e) {
	e.deleteRow(-1);
}
function tn() {
	r("find buffs", "clear results"), function() {
		let e = o("buffTable");
		i(e.rows).filter(dt).forEach(d(en, e));
	}(), H("", "buffNicks"), k("Idle.", ""), H("", "potentialBuffers"), H("0", "buffersProcessed");
}
async function nn() {
	{
		let e = await sn(), t = y(e);
		o("guildMembers").checked && f("#pCC a[data-tipped*=\"<td>VL:</td>\"]", t).forEach(q), (B = []).push(ie), a(z).forEach(ut), V = 0, o("alliesEnemies").checked ? B.forEach(J) : K();
	}
}
function Y(e) {
	c() || (H(F, "buffNicks"), k(`Gathering list of ${e} ...`, "fshGreen"), A = o("level175").checked, H("0", "buffersProcessed"), L = [], z = o("extraProfile").value, x("extraProfile", z), nn());
}
function rn(e, t) {
	return e === t.id;
}
function an() {
	r("find buffs", "findBuffsStart");
	let e = parseInt($("#selectedBuff").val(), 10), t = g.find(d(rn, e));
	F = t.nicks, I = t.lvl, Y("potential buffers");
}
function on() {
	r("find buffs", "findOtherStart");
	let e = $("#textToSearchFor").val().split(",").map(m).join(",");
	x("textToSearchFor", e), F = e, I = 1, Y("profiles to search");
}
function X() {
	z = b("extraProfile");
}
function Z(e) {
	u(o("findbuffsbutton"), e, !0);
}
function Q() {
	u(o("clearresultsbutton"), tn, !0);
}
function e(e) {
	let t = e || v();
	_.sortBy = "name", _.sortAsc = !0, g.sort(nt), X(), h(M(it, z), t), O(), Z(an), Q();
}
function t(e) {
	let t = e || v();
	X(), h(M(at, z), t), O(), Z(on), Q();
}
export { e as injectFindBuffs, t as injectFindOther };

//# sourceMappingURL=findBuffs-_JgaJhzc.js.map