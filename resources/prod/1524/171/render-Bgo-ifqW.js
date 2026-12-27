import { t as e } from "./getElementById-Cbk_S2nL.js";
import { t } from "./getText-BSwwOoYz.js";
import { t as n } from "./playerName-D9lJLxIB.js";
import { t as r } from "./regExpExec-BC8iIfmU.js";
import { t as i } from "./getValue-CioxCfDY.js";
import { t as a } from "./calf-CFMXEH_H.js";
import { t as o } from "./getElementsByTagName-BF7GXjp1.js";
import { t as s } from "./sendEvent-BICvaXZw.js";
import { t as c } from "./entries-CziJT7Xb.js";
import { t as l } from "./partial-Dx0l5SL8.js";
import { t as u } from "./setInnerHtml-0rYBKvhK.js";
import { t as d } from "./toLowerCase-CGmpTCTz.js";
import { t as f } from "./trim-S2-B_FWF.js";
import { t as p } from "./layout-B0yvanw7.js";
import { t as m } from "./hasClass-BvYrBVp7.js";
import { t as h } from "./roundToString-fkTqr-YU.js";
import { t as g } from "./keys-CKW7DYzz.js";
// src/modules/profile/bio/bioSendEvent.js
function _(e) {
	a.subcmd === "-" && s("profile", e);
}
// src/modules/profile/bio/formatCost.js
var v = [
	[(e) => e.fsp > 0, (e) => `${h(e.fsp, 2)} FSP`],
	[(e) => e.fsp > 0 && e.k > 0, () => " and "],
	[(e) => e.k > 0, (e) => `${e.k} k`],
	[(e) => e.stam > 0 && (e.fsp > 0 || e.k > 0), () => " and "],
	[(e) => e.stam > 0, (e) => `${e.stam} Stam(${h(e.stam / 25, 1)}fsp)`],
	[(e) => e.unknown > 0, (e) => ` (${e.unknown} buff(s) with unknown cost)`]
];
function y(e, t) {
	return t[0](e) ? t[1](e) : "";
}
var b = [
	[(e) => !e.includes("{buffs}"), (e, t) => `${e} ${t}`],
	[(e) => !e.includes("{cost}"), (e, t) => e.replace(/{buffs}/g, `\`~${t}~\``)],
	[() => !0, (e, t, n) => e.replace(/{buffs}/g, `\`~${t}~\``).replace(/{cost}/g, n.buffCostTotalText)]
];
function x(e, t) {
	return t[0](e);
}
// src/modules/profile/bio/getPrice.js
var S = /[^a-zA-Z0-9.,+\- ]/g, C = 0, w = [
	"(?<k>[+-]?[.\\d]{1,10} {0,10}k)",
	"(?<fsp>[+-]?[.\\d]{1,10} {0,10}fsp)",
	"(?<stam>[+-]?[.\\d]{1,10} {0,10}stam)"
];
function T(e) {
	return e && e.nodeName !== "BR";
}
function E(e) {
	return r(C ||= new RegExp(w.join("|")), d(e.replace(S, "")));
}
// src/modules/profile/bio/bioEvtHdl.js
var D = {
	count: 0,
	buffs: {}
};
function O(e) {
	return `<tr><td>${e[0]}</td><td>: ${e[1][0]}${e[1][1]}</td></tr>`;
}
function k(e, t) {
	return e[t[1][1]] += t[1][0], e;
}
function A(e) {
	return !e.tagName || e.tagName === "SPAN" ? e : A(e.parentNode);
}
function j(a) {
	if (a.target.id === "fshSendBuffMsg") {
		{
			let e = D;
			e.count > 0 && function(e) {
				_("formatBuffsToBuy");
				let r = (
				// src/modules/profile/bio/getBuffsToBuy.js
				function() {
					let e = o("h1", p());
					return e = e.length === 0 ? n() : t(e[0]);
				})(), a = f(i("buyBuffsGreeting"));
				a = a.replace(/{playername}/g, r), a = function(e, t) {
					return b.find(l(x, e))[1](e, g(t.buffs).join(", "), t);
				}(a, e), window.openQuickMsgDialog(r, a, "");
			}(e);
		}
		return;
	}
	let s = A(a.target);
	s.classList && m("buffLink", s) && function(n) {
		_("toggleBuffsToBuy");
		let i = m("fshBlue", n);
		n.classList.toggle("fshBlue"), n.classList.toggle("fshYellow");
		let a = t(n);
		i ? function(e) {
			let n = function(e) {
				let n = function(e) {
					let n = "", r = e;
					for (; T(r);) {
						let e = t(r);
						r = r.nextSibling, n += e;
					}
					return E(n);
				}(e);
				return n ||= function(e) {
					let n = "", r = e;
					for (; T(r);) {
						let e = t(r);
						r = r.previousSibling, n = e + n;
					}
					return E(n);
				}(e);
			}(e), i = "unknown", a = "1";
			n && (i = n[0].includes("k") ? "k" : n[0].includes("f") ? "fsp" : "stam", [a] = r(/[+-]?[.\d]+/, n[0])), D.buffs[t(e)] = [parseFloat(a), i], D.count += 1;
		}(n) : (--D.count, delete D.buffs[a]), D.count > 0 ? function() {
			let t = c(D.buffs), n = function(e) {
				return v.map(l(y, e)).join("");
			}(t.reduce(k, {
				k: 0,
				fsp: 0,
				stam: 0,
				unknown: 0
			}));
			u(`<span class="tip-static" data-tipped="This is an estimated cost based on how the script finds the cost associated with buffs from viewing bio. It can be incorrect, please use with discretion.<br><hr><table border=0>${t.map(O).join("")}</table><b>Total: ${n}</b>">Estimated Cost: <b>${n}</b></span>`, e("buffCost")), D.buffCostTotalText = n;
		}() : (u("&nbsp;", e("buffCost")), D.buffCostTotalText = "");
	}(s);
}
// src/modules/profile/bio/render.js
function M(e, t, n) {
	return e.replace(t, `<span id="fshBuff${n}" class="buffLink fshBlue">${t.replace(/(`~)|(~`)|(\{b\})|(\{\/b\})/g, "")}</span>`);
}
function N(e) {
	let t = e.replace(/\{b\}/g, "`~").replace(/\{\/b\}/g, "~`"), n = t.match(/`~([^~]|~(?!`))*~`/g);
	if (n) return (t = n.reduce(M, t)).indexOf("[cmd]") < 0 && (t += "[cmd]"), t = t.replace("[cmd]", "<br><input id=\"fshSendBuffMsg\" class=\"custombutton\" type=\"button\" value=\"Ask For Buffs\"><br><span id=\"buffCost\" class=\"fshRed\">&nbsp;</span>");
}
export { j as n, N as t };

//# sourceMappingURL=render-Bgo-ifqW.js.map