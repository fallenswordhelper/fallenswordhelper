import { t as oe } from "./getMembrList-BZiMSu9z.js";
import { t } from "./currentGuildId-Dez36reP.js";
import { t as n } from "./insertHtmlBeforeBegin-5-zZpIxU.js";
import { t as r } from "./jQueryNotPresent-BYxVr5cR.js";
import { t as i } from "./querySelector-BqTxtTyp.js";
import { t as a } from "./querySelectorArray-DJXTmWUP.js";
import { t as o } from "./getValue-CioxCfDY.js";
import { t as s } from "./sendEvent-BICvaXZw.js";
import { t as c } from "./closestTable-_21sCY9o.js";
import { t as l } from "./closestTr-D0WlXh9x.js";
import { t as u } from "./csvSplit-CyR5Tnoy.js";
import { t as d } from "./dateUtc-3eOUtKbS.js";
import { t as f } from "./fshOpen-BgAUdV0b.js";
import { Tt as p, ht as m, xt as h, yt as g } from "./constants-DcTCECZz.js";
import { t as _ } from "./createButton-CABWawdZ.js";
import { t as v } from "./createLi-B1OVaBcc.js";
import { t as ee } from "./createUl-Bip229jJ.js";
import { t as y } from "./chunk-hylqcXCU.js";
import { t as b } from "./insertElement-DgjegxFX.js";
import { t as x } from "./onclick-CPLOaS-S.js";
import { t as S } from "./getArrayByClassName-Y30SIi-F.js";
import { t as C } from "./getText-BSwwOoYz.js";
import { t as w } from "./insertHtmlBeforeEnd-gTIzfWJW.js";
import { t as T } from "./onlineDot-Cf0Mu71Q.js";
import { t as E } from "./partial-Dx0l5SL8.js";
import { t as D } from "./playerLink-BBLl5W47.js";
import { t as O } from "./regExpExec-BC8iIfmU.js";
import { t as k } from "./setInnerHtml-0rYBKvhK.js";
import { t as A } from "./daJoinAll-Ct_p8tI4.js";
import { t as j } from "./createDiv-BVWB432F.js";
import { t as M } from "./hideElement-Bfb_GUq8.js";
import { t as N } from "./regExpFirstCapture-CngW5js5.js";
import { t as P } from "./calf-CFMXEH_H.js";
import { t as F } from "./createInput-jIufy6rq.js";
import { t as I } from "./daGroupStats-CaKxCpzV.js";
import { t as L } from "./attribsToArray-DIU2auYT.js";
import { t as te } from "./getCustomUrlParameter-BIwBWCXj.js";
function R(e, t, n) {
	return b(e, (
	// src/modules/common/doBuffLinks.js
	function(e, t) {
		let n = v(), r = _({
			className: "fshBl fshBls",
			textContent: e
		});
		return x(r, (n) => {
			n.target.blur(), f(`${p}&players=${t}`, "fsQuickBuff", 618, 1e3, ",scrollbars"), s("doBuffLinks", e);
		}), b(n, r), n;
	})(`Buff ${g[n]} 16`, t.join(","))), e;
}
// src/modules/common/playerLinkFromMembrList.js
function z(e, t) {
	return e[t] ? D(e[t].id, t) : t;
}
// src/modules/guild/groups/doGroupPaint.js
var B = /(?<day>[a-zA-Z]{3}), (?<date>\d{1,2}) (?<month>[a-zA-Z]{3}) (?<hr>\d{1,2}):(?<min>\d{2}):(?<sec>\d{2}) UTC/, V = (e, t) => e?.[t]?.level ?? 0, H = (e, t, n) => V(e, n) - V(e, t), U = (e) => e !== "[none]" && e.indexOf("<font") === -1;
function W([, , e, t, n, r]) {
	return new Date(d([
		function(e) {
			let t = (/* @__PURE__ */ new Date()).getFullYear();
			return m[(/* @__PURE__ */ new Date()).getMonth()] === "Dec" && e === "Jan" && (t += 1), t;
		}(t),
		t,
		e,
		n,
		r
	]));
}
function G(e, t) {
	let n = t.cells[0];
	k(function(e, t) {
		let n = C(t.children[0]);
		return e?.[n] ? `${T({ last_login: e[n].last_login })}&nbsp;<a href="${h}${e[n].id}"><b>${n}</b></a> [${e[n].level}]` : `<b>${n}</b>`;
	}(e, n), n);
	let r = t.cells[1], i = function(e, t) {
		let n = u(t.innerHTML);
		return n.length > 1 && n.sort(E(H, e)), n;
	}(e, r);
	(function(e, t) {
		let n = t.filter(U);
		n.length > 0 && b(e, function(e) {
			let t = y(16, e), n = ee();
			return t.reduce(R, n);
		}(n)), w(e, `<span class="fshXSmall">Members: ${n.length}</span>`);
	})(n, i), function(e, t, n) {
		let r = n.map(E(z, e));
		k(`<span>${r.join(", ")}</span>`, t);
	}(e, r, i), function(e) {
		let t = e.cells[3], n = O(B, C(t));
		n && w(t, `<br><span class="fshBlue fshXSmall">Local: ${W(n).toString().slice(0, 21)}</span>`);
	}(t);
}
function K(e) {
	e.target.tagName === "A" && s("groups", "member click"), e.target.tagName === "B" && s("groups", "leader click");
}
// src/modules/guild/groups/addButton.js
function q(e, t) {
	let n = F({
		className: "custombutton",
		type: "button",
		value: t
	});
	return w(e, "&nbsp;"), b(e, n), n;
}
async function J(e) {
	let t = te(e.href, "group_id"), n = await I(t);
	if (n?.r?.attributes) {
		let t = L(n.r.attributes), r = e.parentNode.parentNode.previousElementSibling;
		w(r, (
		// src/modules/guild/groups/fetchGroupStatsButton.js
		function(e) {
			return `<div class="fshgrpstat"><div>Attack</div><div>${e[0]}</div><div>Defense</div><div>${e[1]}</div><div>Armor</div><div>${e[2]}</div><div>Damage</div><div>${e[4]}</div><div>HP</div><div>${e[3]}</div></div>`;
		})(t));
	}
}
function Y(e) {
	s("groups", "fetchGroupData");
	let { target: t } = e;
	t.disabled = !0, a("#pCC a[href*=\"=viewstats&\"]").forEach(J);
}
// src/modules/guild/groups/groupButtons.js
var X = (e) => !e.includes("#000099"), Z = ([, e]) => e < P.maxGroupSizeToJoin, Q = ([e]) => [
	e,
	j({
		className: "group-action-link fshRelative",
		innerHTML: "<span class=\"fshSpinner fshSpinner12\"></span>",
		style: {
			height: "19px",
			width: "19px"
		}
	}),
	N(/confirmJoin\((?<id>\d+)\)/, e.href)
];
function ne(e) {
	let t = e.parentNode.parentNode.parentNode.cells[1];
	return [e, u(C(t)).filter(X).length];
}
function re([e, t]) {
	e.replaceWith(t);
}
function ie([, e]) {
	k("<span class=\"fshXSmall fshBlue\" style=\"line-height: 19px;\">Joined</span>", e);
}
async function $() {
	let e = a("#pCC a[href*=\"confirmJoin\"]").map(ne).filter(Z).map(Q);
	e.forEach(re), await A(e.map(([, , e]) => e)), e.forEach(ie);
}
function ae() {
	s("groups", "joinAllGroupsUnderSize"), $();
}
async function e() {
	if (!t() || r()) return;
	let e = i("#pCC input[value=\"Join All Available Groups\"]");
	if (!e) return;
	let s = oe(!1);
	(
	// src/modules/guild/groups/groups.js
	function() {
		let e = o("minGroupLevel");
		if (e) {
			let t = i("#pCC table[width=\"650\"]");
			n(i("br", t), `<span class="fshBlue"> Current Min Level Setting: ${e}</span>`);
		}
	})(), function(e) {
		let t = e.parentNode;
		P.enableMaxGroupSizeToJoin && (M(e), function(e) {
			let t = q(e, `Join All Groups < ${P.maxGroupSizeToJoin} Members`);
			x(t, ae);
		}(t)), function(e) {
			e.classList.add("fshRelative");
			let t = q(e, "Fetch Group Stats");
			t.style.position = "absolute", x(t, Y);
		}(t), P.subcmd2 === "joinallgroupsundersize" && $();
	}(e), function() {
		let e = a("#pCC td.header-dark");
		e.length < 5 || (e[0].setAttribute("width", "20%"), e[1].setAttribute("width", "44%"), e[2].setAttribute("width", "7%"), e[3].setAttribute("width", "22%"), e[4].setAttribute("width", "7%"));
	}();
	let u = await s;
	u && function(e) {
		S("group-action-container").map((e) => l(e)).forEach(E(G, e)), x(c(i(".group-action-container")), K);
	}(u);
}
export { e as default };

//# sourceMappingURL=groups-DSS_isfl.js.map