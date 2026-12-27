import { t as $ } from "./getProfile-DlJjjdgw.js";
import { t } from "./executeAll-B-EIvYhg.js";
import { t as n } from "./getElementById-Cbk_S2nL.js";
import { t as r } from "./insertHtmlAfterEnd-BVuqBSyc.js";
import { t as i } from "./jQueryNotPresent-BYxVr5cR.js";
import { t as a } from "./onclick-CPLOaS-S.js";
import { t as o } from "./playerName-D9lJLxIB.js";
import { t as s } from "./devStdOut-DnXVAaPJ.js";
import { t as c } from "./sendEvent-BICvaXZw.js";
import { t as l } from "./createSpan-BUrD96vK.js";
import { t as u } from "./csvSplit-CyR5Tnoy.js";
import { t as d } from "./getText-BSwwOoYz.js";
import { t as f } from "./insertElementAfter-BhmBIlh2.js";
import { t as p } from "./partial-Dx0l5SL8.js";
import { t as m } from "./querySelectorArray-DJXTmWUP.js";
import { t as h } from "./setInnerHtml-0rYBKvhK.js";
import { t as g } from "./getElementsByTagName-BF7GXjp1.js";
import { t as _ } from "./querySelector-BqTxtTyp.js";
import { t as v } from "./formatLastActivity-CnJTsvE2.js";
import { t as y } from "./setTipped-Drht0BSC.js";
import { t as b } from "./outputFormat-CrL-GkIK.js";
import { t as x } from "./getUrlParameter-C7ZlvKsp.js";
import { n as S, t as C } from "./quickbuffSuccess-COljRMiw.js";
import { t as w } from "./on-NnM1NZeI.js";
import { t as T } from "./querySelectorAll-tFTBFfVq.js";
import { t as E } from "./getValue-CioxCfDY.js";
import { t as D } from "./setValue-DbzygwI5.js";
// src/modules/quickbuff/parseBuffLevel.js
function O(e) {
	return Number(d(e).replace(/[[\]]/g, ""));
}
function k(e, t) {
	return t[0] === e;
}
function ee(e, t) {
	let n = function(e, t) {
		let n = t.getAttribute("data-name"), r = e.find(p(k, n));
		if (r) return r[1];
	}(e, t), r = t.nextElementSibling.nextElementSibling;
	(n || r) && function(e, t, n) {
		if (!t) {
			h("", n);
			return;
		}
		let r = O(e.nextElementSibling.children[0].children[0]), i = (
		// src/modules/quickbuff/addBuffLevels.js
		function(e, t) {
			if (!t) {
				let t = l({ className: "fshPlayer" });
				return f(t, e.nextElementSibling), t;
			}
			return t;
		})(e, n);
		h(` <span class="${function(e, t) {
			return e > t ? "fshRed" : "fshGreen";
		}(r, t)}">[${t}]</span>`, i);
	}(t, n, r);
}
function te(e) {
	return e.split(/ \[|]/);
}
async function A(e) {
	let t = $(d(e)), n = function(e) {
		return u(d(e.parentNode.lastElementChild)).map(te);
	}(e);
	m("#buff-outer input[name]").forEach(p(ee, n)), function(e) {
		if (!e) return;
		let t = (
		// src/modules/quickbuff/addStatsQuickBuff.js
		function(e) {
			let t = _("span.fshLastActivity", e);
			if (!t) {
				t = l({ className: "fshLastActivity" });
				let n = g("h1", e)[0];
				f(t, n);
			}
			return t;
		})(_(`div.player[data-username="${e.username}"]`));
		h(`Last Activity: ${v(e.last_login)}<br>Stamina: ${e.current_stamina} / ${e.stamina} ( ${Math.floor(e.current_stamina / e.stamina * 100)}% )`, t);
	}(await t);
}
function j(e) {
	let t = e.target;
	t.tagName === "H1" && (c("quickbuff", "addBuffLevels"), A(t));
}
// src/modules/quickbuff/assets.js
var M = "<div id=\"helperQBheader\"><table class=\"quickbuffTable\"><thead><tr><th class=\"quickbuffTableHeader\">Sustain</th><th class=\"quickbuffTableHeader\">Fury Caster</th><th class=\"quickbuffTableHeader\">Guild Buffer</th><th class=\"quickbuffTableHeader\">Buff Master</th><th class=\"quickbuffTableHeader\">Extend</th><th class=\"quickbuffTableHeader\">Reinforce</th></tr></thead><tbody><tr><td id=\"fshSus\" class=\"quickbuffTableDetail\">&nbsp;</td><td id=\"fshFur\" class=\"quickbuffTableDetail\">&nbsp;</td><td id=\"fshGB\"  class=\"quickbuffTableDetail\">&nbsp;</td><td id=\"fshBM\"  class=\"quickbuffTableDetail\">&nbsp;</td><td id=\"fshExt\" class=\"quickbuffTableDetail\">&nbsp;</td><td id=\"fshRI\"  class=\"quickbuffTableDetail\">&nbsp;</td></tr></tbody></table></div>", N = [
	50,
	54,
	55,
	56,
	60,
	61,
	98,
	101,
	179,
	181
], P = "<p class=\"quickbuffSortCheckboxContainer\"><input id=\"quickbuffSortCheckbox\" class=\"quickbuffSortCheckbox\" type=\"checkbox\"><label for=\"quickbuffSortCheckbox\">Sort buffs alphabetically</label></p>", F = "qbSortBuffsAlphabetically";
function I(e) {
	let t = e.children[0];
	(
	// src/modules/quickbuff/doLabels.js
	function(e, t) {
		let n = t.dataset.tipped, { cost: r } = e.previousElementSibling.dataset;
		y(n.replace("</center>", `<br>Stamina Cost: ${r}$&`), t);
	})(e, t), !N.includes(Number(e.htmlFor.slice(6))) && O(t.children[0]) < 125 && e.classList.add("fshDim");
}
function L() {
	m("#buff-outer label[for^=\"skill-\"]").forEach(I);
}
function R(e) {
	let t = g("h1", n("players"))[0];
	!t && e ? setTimeout(R, 100, e - 1) : t && A(t);
}
function z() {
	n("targetPlayers").value && R(9);
}
function B(e, t, n) {
	h(function(e, t) {
		let n = e[t] ?? 0;
		return n ? function(e) {
			return `<span class="fshLime">On</span>&nbsp;<span class="fshBuffOn">(${(
			// src/modules/quickbuff/populateBuffs.js
			function(e) {
				let t = Math.floor(e / 60), n = e % 60, r = b(t, "m");
				return t > 0 && n > 0 && (r += " "), r += b(n, "s");
			})(e)})</span>`;
		}(n) : function(e) {
			let t = _(`#buff-outer input[data-name="${e}"]`);
			return t ? `<span class="quickbuffActivate" data-buffid="${t.value}">Activate</span>` : "<span class=\"fshRed;\">Off</span>";
		}(t);
	}(e, t), n);
}
function V(e, t) {
	return e[t.name] = t.duration, e;
}
// src/modules/quickbuff/populateEnhancements.js
var H = (e) => (t) => t.name === e;
function U(e, t, n) {
	let r = e.find(H(t))?.value ?? 0, i = "fshLime";
	r < 100 && (i = "fshRed"), h(`<span class="${i}">${r}%</span>`, n);
}
// src/modules/quickbuff/passThruBuffs.js
function W(e) {
	let t = n(`skill-${e}`);
	t && (t.checked = !0);
}
function G() {
	let e = x("blist");
	e && e.split(";").forEach(W);
}
// src/modules/quickbuff/passThruPlayers.js
var K = 0;
function q() {
	K.length ? (window.addPlayers([K.shift()]), setTimeout(q, 200)) : setTimeout(z, 200);
}
function J() {
	let e = x("players");
	e && (K = u(e), q());
}
// src/modules/quickbuff/quickActivate.js
async function Y(e) {
	let t = e.target;
	if (t.className !== "quickbuffActivate") return;
	c("quickbuff", "quickActivate"), h("", t), t.className = "fshSpinner fshSpinner12";
	let n = await S([o()], [t.dataset.buffid]);
	C(n) && (t.className = "fshLime", h("On", t));
}
// src/modules/quickbuff/quickbuffSort.js
var X = [];
function Z(e) {
	let t = m(`#${e} > p`);
	t.sort((e, t) => e.children[0].dataset.name > t.children[0].dataset.name ? 1 : -1);
	let n = _(`#${e}`);
	for (let e of t) n.appendChild(e);
}
function ne(e) {
	let t = _(`#block${e}`);
	for (let n of X[e]) t.appendChild(n);
}
function Q(e) {
	for (let t = 1; t <= 3; t++) e ? Z(`block${t}`) : ne(t);
}
function re(e) {
	c("quickbuff", "sortBuffs"), D(F, e.target.checked), Q(e.target.checked);
}
function ie() {
	for (let e = 1; e <= 3; e++) {
		let t = `block${e}`;
		X[e] = T(`#${t} > p`);
	}
	let e = n("check-all");
	r(e, P);
	let t = _(".quickbuffSortCheckbox"), i = E(F);
	t.checked = i, i && Q(i), w(t, "change", re);
}
// src/modules/quickbuff/quickBuff.js
function ae() {
	a(n("helperQBheader"), Y), a(n("players"), j);
}
function oe() {
	s("playerName", o());
}
async function e() {
	if (i()) return;
	let e = n("quickbuff");
	if (!e) return;
	let a = $(o());
	r(e.children[0], M), t([
		L,
		G,
		J,
		ae,
		z,
		ie,
		oe
	]), (
	// src/modules/quickbuff/getSustain.js
	function(e) {
		(function(e) {
			if (!e?._enhancements) return;
			let t = e._enhancements;
			U(t, "Sustain", n("fshSus")), U(t, "Fury Caster", n("fshFur"));
		})(e), function(e) {
			if (!e?._skills) return;
			let t = e._skills.reduce(V, {});
			B(t, "Guild Buffer", n("fshGB")), B(t, "Buff Master", n("fshBM")), B(t, "Extend", n("fshExt")), B(t, "Reinforce", n("fshRI"));
		}(e);
	})(await a);
}
export { e as default };

//# sourceMappingURL=quickBuff-DGneCr-N.js.map