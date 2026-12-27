import { t as tn } from "./getElementById-Cbk_S2nL.js";
import { t } from "./getElementsByClassName-atC5sv9x.js";
import { t as n } from "./insertElementBefore-CZYHIBiS.js";
import { t as r } from "./jQueryPresent-DfPgNw1j.js";
import { t as i } from "./layout-B0yvanw7.js";
import { t as a } from "./getValue-CioxCfDY.js";
import { t as o } from "./getApp-PgRPnm4m.js";
import { t as s } from "./_dataAccess-B1JXdQ9J.js";
import { t as ee } from "./composingView-ByWhJnFh.js";
import { t as c } from "./insertHtmlBeforeEnd-gTIzfWJW.js";
import { t as l } from "./on-NnM1NZeI.js";
import { t as u } from "./querySelector-BqTxtTyp.js";
import { t as d } from "./querySelectorArray-DJXTmWUP.js";
import { t as f } from "./sum-TfpES_4G.js";
import { t as p } from "./setText-BSCZj5zO.js";
import { t as m } from "./addCommas-BmLUa77J.js";
import { t as h } from "./sendEvent-BICvaXZw.js";
import { t as g } from "./createDiv-BVWB432F.js";
import { t as _ } from "./createInput-jIufy6rq.js";
import { t as te } from "./createTable-j7uQL3Rb.js";
import { t as v } from "./contains-CoftlbX1.js";
import { t as y } from "./getArrayByClassName-Y30SIi-F.js";
import { t as b } from "./insertElement-DgjegxFX.js";
import { t as x } from "./insertElementAfter-BhmBIlh2.js";
import { t as S } from "./once-CAhwqq6o.js";
import { t as C } from "./onclick-CPLOaS-S.js";
import { t as j } from "./partial-Dx0l5SL8.js";
import { t as T } from "./querySelectorAll-tFTBFfVq.js";
import { n as ne, t as re } from "./pubsub-Cec23IzM.js";
import { t as ie } from "./jsonParse-Djva63En.js";
import { n as k, t as ae } from "./rnd-Bdn0laCO.js";
import { t as D } from "./indexAjax-Db4qWafs.js";
import { t as O } from "./setInnerHtml-0rYBKvhK.js";
import { E, Q, w } from "./constants-DcTCECZz.js";
import { t as M } from "./setValue-DbzygwI5.js";
import { t as N } from "./system-BuxcID9h.js";
import { t as P } from "./getText-BSwwOoYz.js";
import { t as F } from "./regExpGroups-fcnJ3OtQ.js";
import { t as I } from "./calf-CFMXEH_H.js";
import { n as L } from "./now-DlWxc2Pp.js";
import { t as R } from "./indexAjaxDoc-NX5PympK.js";
import { t as z } from "./infoBox-SZwQIBLt.js";
import { t as B } from "./fsPostParam-NzVzX-lP.js";
import { t as V } from "./insertHtmlAfterBegin-pPcBHyVi.js";
import { t as H } from "./insertHtmlAfterEnd-BVuqBSyc.js";
// src/modules/app/composing/composing.js
function U(e) {
	return o({
		cmd: "composing",
		...e
	});
}
// src/modules/app/composing/view.js
function W() {
	return U({ subcmd: "view" });
}
// src/modules/composing/costing.js
var G = [], K = (e) => e.map(({ buffs: e, duration: t, id: n }) => ({
	cost: Math.max(e.map(({ level: e }) => e).reduce(f, 0) * t, 5e3),
	id: n
})), q = [
	[(e, t) => !e && !t, () => 0],
	[(e, t) => !e && t, (e, t, n) => n.remove()],
	[(e, t) => e && t, (e, t, n) => p(`Cost: ${m(t)}`, n)],
	[(e, t) => e && !t, (e, t) => c(e.parentNode, `<div class="fshBlue template-cost">Cost: ${m(t)}</div>`)]
];
function J(e) {
	let t = G.find(({ id: t }) => t === Number(e.value))?.cost, n = u(".template-cost", e.parentNode), r = q.find(([e]) => e(t, n));
	r && r[1](e, t, n);
}
function oe(e) {
	/^composing-template-\d$/.test(e.target.id) && J(e.target);
}
async function se(e) {
	let t = await s(W, ee);
	t?.s && (G = K(t.r.templates), e.forEach(J), l(i(), "change", oe));
}
// src/modules/ajax/createPotionFromTemplate.js
async function ce(e) {
	let t = await D({
		cache: !1,
		dataType: "text",
		data: {
			cmd: "composing",
			subcmd: "createajax",
			template_id: e,
			fshrnd: ae()
		}
	});
	return ie(t) ?? { error: "Server Error" };
}
async function le(e) {
	{
		let t = await ce(e.value), n = e.parentNode;
		n && t && (t.error ? O(`<div class="fshScs">${t.error}</div>`, n) : function(e) {
			let t = e.parentNode;
			t && (O("<div class=\"fshScs\">Success</div>", t), function(e, t) {
				O("", e.children[0]), e.children[0].classList.add("fshPot"), e.children[0].style.backgroundImage = `url(${N}composing/${k(1, 11)}_${k(1, 51)}.png)`, O(`Creating '<span class="fshBold">${t}</span>' Potion`, e.children[2]), O("", e.children[3]);
			}(t.previousElementSibling.previousElementSibling, e[e.selectedIndex].text), T("[id|=\"composing-template\"]:not(#composing-template-multi)").length === 0 && M(E, !1));
		}(e));
	}
}
function Y(e, t) {
	t.id = `proc-${t.id}`, O("", e), e.classList.add("fshSpinner", "fshSpinner12", "fshComposingSpinner"), le(t), re("quickcreate");
}
// src/modules/composing/fastCompose/fastCompose.js
function X(e, t) {
	e.classList.add(`left-${t.toString()}`);
}
function ue(e) {
	X(e, T(".quickCreate .sendLink").length);
}
function de(e) {
	let t = e.target, { templateId: n } = t.dataset;
	n && function(e, t) {
		h("composing", "FastComposeButton");
		let n = T("[id|=\"composing-template\"]:not(#composing-template-multi)");
		if (!(n.length < e.value)) for (let r = 0; r < e.value; r += 1) n[r].value = t, Y(n[r].nextElementSibling.nextElementSibling, n[r]);
	}(t, n);
}
function et(e, t, n, r) {
	return r === 0 && p(e[1], t.insertCell(-1)), b(t.insertCell(-1), function(e, t) {
		return _({
			className: "awesome orange",
			dataset: { templateId: t },
			type: "button",
			value: e
		});
	}((r + 1).toString(), e[0])), t;
}
function tt(e, t, n) {
	return e.forEach(j(et, n, t.insertRow(-1))), t;
}
function nt(e) {
	return [e.value, e.text];
}
function rt(e) {
	h("composing", "FastCompose"), c(e, "<br>");
	let t = y("composing-potion-time", document), n = t.filter(v("ETA: n/a")).length;
	n > 0 ? function(e, t, n) {
		let r = function(e, t, n) {
			let r = te({ id: "fshFastCompose" });
			return X(r, n), e.reduce(j(tt, t), r);
		}(d("#composing-template-multi option").map(nt), t, n);
		b(e, r), C(i(), de), ne("quickcreate", j(ue, r));
	}(e, t, n) : c(e, "No open slots!");
}
// src/modules/composing/parseComposing.js
function it(e) {
	let { h: t, m: n, s: r } = F(Q, P(e));
	return !t || !n || !r ? 0 : (t * 3600 + n * 60 + Number(r)) * 1e3 + L();
}
function Z(e) {
	M(E, e);
}
// src/modules/app/composing/collect.js
function at(e) {
	return U({
		subcmd: "collect",
		potion_id: e
	});
}
// src/modules/_dataAccess/daComposingCollect.js
async function ot(e) {
	let t = await R({
		cmd: "composing",
		subcmd: "collect",
		potion_id: e
	});
	if (!t) return { s: !1 };
	let n = z(t);
	return n.includes("collected") ? { s: !0 } : {
		s: !1,
		e: { message: n }
	};
}
// src/modules/composing/quickCollect/quickCollect.js
function st(e) {
	let t = B(e, "potion_id");
	t && V(e.parentNode, `[ <span class="fsh-quick-collect"><button class="fshBl fsh-bli" type="button" value="${t}">Quick Collect</button></span> ]&nbsp;`);
}
var ct = (e) => e.tagName === "BUTTON" && P(e) === "Quick Collect";
function A(e, t, n) {
	O(n, e), e.classList.add(t);
}
async function $(e) {
	h("composing", "quickCollect");
	let t = e.parentNode, n = e.value;
	(function(e) {
		e.nextElementSibling.disabled = !0, e.nextElementSibling.nextElementSibling.disabled = !0, O("", e), e.classList.add("fshSpinner");
	})(t), function(e, t) {
		e.classList.remove("fshSpinner"), t.s ? A(e, "fshGreen", "Collected") : A(e, "fshRed", "Error");
	}(t, await function(e) {
		return s(at, ot, e);
	}(n));
}
function lt(e) {
	ct(e.target) && $(e.target);
}
// src/modules/composing/quickCreate.js
function ut(e) {
	H(e, "<span class=\"quickCreate\">[<span class=\"sendLink\">Quick Create</span>]</span>");
}
var dt = (e) => e.tagName === "SPAN" && e.className === "quickCreate";
function en(e) {
	let t = e.target.parentNode;
	dt(t) && function(e) {
		let t = e.previousElementSibling.previousElementSibling;
		t && t.value !== "none" && (Y(e, t), h("composing", "QuickCreate"));
	}(t);
}
function e() {
	r() && i() && (function() {
		if (!I.enableComposingAlert) return;
		let e = y("composing-potion-time", document), t = Math.min(...e.map(it));
		t === 0 ? Z(!0) : (Z(!1), M(w, t));
	}(), d("input[id^=create-]:not(#create-multi)", i()).forEach(ut), C(i(), en), (
	// src/modules/composing/composing.js
	function() {
		if (!a("moveComposingButtons")) return;
		let e = tn("composing-error-dialog")?.previousElementSibling;
		if (!e) return;
		e.setAttribute("style", "text-align: right; padding: 0 38px 0 0");
		let r = t("composing-level", i())[0].parentNode;
		n(e, r);
	})(), function() {
		let e = u("#pCC div.centered");
		c(e, "<span class=\"fsh-fast-compose\">[ <label for=\"fast-compose\"><span class=\"sendLink\">Fast Compose</span></label> ]</span>");
		let t = g({ className: "centered" });
		x(t, e);
		let n = _({
			id: "fast-compose",
			type: "checkbox"
		});
		x(n, e), S(n, "change", j(rt, t));
	}(), d("input[value=\"Collect Potion\"]", i()).forEach(st), C(i(), lt), function() {
		let e = d("select[id^=composing-template-]:not(#composing-template-multi)", i());
		e.length && se(e);
	}());
}
export { e as default };

//# sourceMappingURL=composing-DUVB3h7R.js.map