import { t as e } from "./injectGuild-CK-1mmYz.js";
import { t } from "./closestTable-_21sCY9o.js";
import { t as n } from "./closestTr-D0WlXh9x.js";
import { t as r } from "./getElementById-Cbk_S2nL.js";
import { t as i } from "./getTextTrim-CdcfNgkx.js";
import { t as a } from "./insertHtmlBeforeEnd-gTIzfWJW.js";
import { t as o } from "./querySelector-BqTxtTyp.js";
import { t as s } from "./querySelectorArray-DJXTmWUP.js";
import { t as c } from "./toLowerCase-CGmpTCTz.js";
import { t as l } from "./calf-CFMXEH_H.js";
import { t as u } from "./layout-B0yvanw7.js";
import { t as d } from "./daGsTake-CK4X3NLv.js";
import { t as f } from "./indexAjaxData-_I1Qu9UV.js";
import { t as p } from "./guildInventory-CYr-_tz-.js";
import { t as m } from "./_dataAccess-B1JXdQ9J.js";
import { t as h } from "./htmlResult-Te0y0Y6F.js";
import { t as g } from "./sendEvent-BICvaXZw.js";
import { t as _ } from "./createSpan-BUrD96vK.js";
import { t as v } from "./classHandler-BASjTxpi.js";
import { t as y } from "./clickThis-RF-LbiGh.js";
import { t as b } from "./closest-CI9203xR.js";
import { t as x } from "./onclick-CPLOaS-S.js";
import { t as S } from "./partial-Dx0l5SL8.js";
import { t as C } from "./setText-BSCZj5zO.js";
import { t as w } from "./dynamicAlert-Bv4llBvH.js";
import { t as T } from "./chunk-hylqcXCU.js";
import { t as E } from "./on-NnM1NZeI.js";
import { t as D } from "./itemIdFromImg-BUKftsTt.js";
// src/modules/app/guild/inventory/doTags.js
function O(e, t) {
	return p({
		subcmd2: e,
		tagIndex: t
	});
}
// src/modules/_dataAccess/daTagItems.js
async function k(e, t) {
	let n = await f({
		cmd: "guild",
		subcmd: "inventory",
		subcmd2: e,
		tagIndex: t
	});
	return h(n);
}
function A(e, t) {
	return m(O, k, e, t);
}
// src/modules/guild/inventory/addRemoveTags/actionType.js
function j() {
	return o("[name=\"subcmd2\"]").value;
}
// src/modules/guild/inventory/addRemoveTags/clickHandler.js
var M = (e) => o("input", n(e)), N = (e) => b("div", e).dataset.invId;
function P() {
	g("addRemoveTags", "doCheckAll"), s("#pCC input[name=\"tagIndex[]\"]").forEach(y);
}
function F(e, t) {
	g("addRemoveTags", "checkType");
	let n = N(t), [, , r, i] = e.find(([, e]) => e === n);
	e.filter(([, , e, t]) => e === r && t === i).filter(([e]) => document.body.contains(e)).map(([e]) => e).forEach(y);
}
function I(e) {
	let t = _({ className: e.className.replace("-btn", "") });
	e.replaceWith(t);
}
async function L(e, t, n, r) {
	g("addRemoveTags", e);
	let i = N(r);
	M(r)?.remove();
	let a = function(e, t) {
		let n = _({ className: `tag-${e} fshSpinner fshSpinner12` });
		return t.replaceWith(n), function(e) {
			s("button:not(.tag-bp-btn)", e).forEach(I);
		}(b("div", n)), n;
	}(e, r);
	(await t(i)).s && (a.classList.remove("fshSpinner"), C(n, a));
}
function R(e) {
	return A(j(), [e]);
}
// src/modules/guild/inventory/addRemoveTags/removeRow.js
function z(e) {
	let t = n(e);
	if (!t) return;
	let r = t.nextElementSibling;
	r && (r.remove(), t.remove());
}
// src/modules/guild/inventory/addRemoveTags/interceptSubmit.js
var B = () => s("[name=\"tagIndex[]\"]:checked");
async function V(e, t) {
	let n = await A(e, t.map((e) => e.value));
	n.s ? t.forEach(z) : w(n.e.message);
}
function H(e) {
	e.preventDefault(), T(25, B()).forEach(S(V, j())), g("addRemoveTags", "Tag by AJAX");
}
// src/modules/guild/inventory/addRemoveTags/addRemoveTags.js
var U = () => l.subcmd2 === "addtags", W = (e) => D(o("img", n(e))), G = (e) => i(n(e).cells[2]), K = (e, t) => `<button class="${e}" type="button">${t}</button>`, q = (e) => `[${K(((e) => `tag-${((e) => c(e).split(" ").at(-1))(e)}-btn`)(e), e)}]`, J = (e, t) => ((e, t) => `<div class="btn-div" data-inv-id="${e}">${t}</div>`)(e, `&nbsp;${t > 1 ? `${q("Check All")}&nbsp;` : ""}${q(`Fast ${U() ? "Add" : "Remove"}`)}&nbsp;${q("Fast BP")}`);
function Y([e, t, , , r]) {
	let i = n(e).cells[2];
	a(i, J(t, r));
}
function X(e) {
	return [
		e,
		e.value,
		W(e),
		G(e)
	];
}
function Z() {
	r("tagging_cost") ? function() {
		let e = function(e) {
			return e.map((t) => [...t, e.filter(([, , e, n]) => e === t[2] && n === t[3]).length]);
		}(s("input[name=\"tagIndex[]\"]", u()).map(X));
		if (!e.length) return;
		let i = r("tagging_cost");
		(function(e) {
			if (!U()) return;
			let n = t(e);
			n.className = "add-remove-tags";
		})(i), function(e) {
			let t = e.parentNode;
			U() && (t = n(e).insertCell(-1)), a(t, K("tag-all-custom custombutton", "Check&nbsp;All"));
		}(i), e.forEach(Y), function(e) {
			x(u(), v(function(e) {
				return [
					["tag-all-custom", P],
					["tag-bp-btn", S(L, "bp", d, "Taken")],
					["tag-all-btn", S(F, e)],
					["tag-add-btn", S(L, "add", R, "Tagged")],
					["tag-remove-btn", S(L, "remove", R, "Removed")]
				];
			}(e)));
		}(e), E(document.forms[0], "submit", H);
	}() : e();
}
export { Z as default };

//# sourceMappingURL=addRemoveTags-oJ1XvncB.js.map