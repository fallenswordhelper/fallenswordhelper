import { t as e } from "./indexAjaxJson-DyeplZiI.js";
import { t } from "./getApp-PgRPnm4m.js";
import { t as n } from "./all-C4W50BcX.js";
import { t as r } from "./_dataAccess-B1JXdQ9J.js";
import { t as i } from "./indexAjaxDoc-NX5PympK.js";
import { t as a } from "./querySelectorArray-DJXTmWUP.js";
import { t as o } from "./regExpFirstCapture-CngW5js5.js";
import { t as s } from "./sendEvent-BICvaXZw.js";
import { t as c } from "./createDiv-BVWB432F.js";
import { t as l } from "./createInput-jIufy6rq.js";
import { t as u } from "./createLabel-GCZlUVvr.js";
import { t as d } from "./createUl-Bip229jJ.js";
import { t as f } from "./chunk-hylqcXCU.js";
import { t as p } from "./entries-CziJT7Xb.js";
import { t as m } from "./getArrayByTagName-5RZa0gGo.js";
import { t as h } from "./getElementById-Cbk_S2nL.js";
import { t as g } from "./hasClass-BvYrBVp7.js";
import { t as _ } from "./insertElement-DgjegxFX.js";
import { t as v } from "./insertElementBefore-CZYHIBiS.js";
import { t as y } from "./isArray-PYVr_yCW.js";
import { t as b } from "./jQueryNotPresent-BYxVr5cR.js";
import { t as x } from "./insertHtmlBeforeEnd-gTIzfWJW.js";
import { t as S } from "./once-CAhwqq6o.js";
import { t as C } from "./onclick-CPLOaS-S.js";
import { t as w } from "./partial-Dx0l5SL8.js";
import { t as T } from "./playerId-Dvy5QRm5.js";
import { t as E } from "./setInnerHtml-0rYBKvhK.js";
import { t as D } from "./system-BuxcID9h.js";
import { t as O } from "./layout-B0yvanw7.js";
// src/modules/app/tempinv/takeitems.js
function k(e) {
	return t({
		cmd: "tempinv",
		subcmd: "takeitems",
		item: e
	});
}
// src/modules/_dataAccess/daMailboxTake.js
function A(t) {
	return e({
		cmd: "tempinv",
		subcmd: "takeitem",
		temp_id: t,
		ajax: 1
	});
}
async function j(e) {
	return function(e) {
		let t = e.filter((e) => e.r === 0), n = e.filter((e) => e.r !== 0);
		return t.length > 0 ? {
			r: t.map((e) => ({ id: e.temp_id })),
			s: !0
		} : n.length > 0 ? {
			e: { message: n[0].m },
			s: !1
		} : {
			e: { message: e[0].m },
			s: !1
		};
	}(await n(e.map(A)));
}
// src/modules/app/tempinv/view.js
function M() {
	return t({ cmd: "tempinv" });
}
// src/modules/_dataAccess/daMailboxView.js
var N = {
	e: {
		code: 0,
		message: "Server Error"
	},
	s: !1
}, P = (e) => Number(o(/Page \d+ of (?<pages>\d+)/, e.body.textContent)) || 1, F = (e) => ({
	a: Number(e.id.replace("temp-inv-img-", "")),
	b: Number(o(/item_id=(?<id>\d+)/, e.dataset.tipped))
}), I = (e) => a("[id^=\"temp-inv-img-\"]", e).map(F);
async function L() {
	let e = await i({ cmd: "tempinv" });
	if (!e) return N;
	let t = Array.from({ length: P(e) - 1 }, (e, t) => t + 1), r = await n(t.map((e) => i({
		cmd: "tempinv",
		page: e
	})));
	return r.some((e) => !e) ? N : {
		r: [e, ...r].flatMap(I),
		s: !0
	};
}
// src/modules/common/outputResult.js
function R(e, t) {
	x(t, `<li class="fshNbrList">${e}</li>`);
}
// src/modules/common/jsonFail.js
var z = "";
function B(e, t) {
	if (!e || (!e.s && z !== e.e.message && (z = e.e.message, R(e.e.message, t)), !e.s)) return !0;
}
// src/modules/mailbox/mailbox.js
function V(e, t, n) {
	let r = u({
		id: e,
		className: "sendLink",
		htmlFor: "fshQuickTake",
		textContent: `Toggle ${t}`
	});
	return v(r, n), r;
}
function H(e, { a: t, b: n }) {
	return e[n] ? e[n].invIds.push(t) : e[n] = {
		invIds: [t],
		tipped: `fetchitem.php?item_id=${n}&inv_id=${t}&t=5&p=${T()}`,
		src: `${D}items/${n}.gif`
	}, e;
}
function U(e, t) {
	let n = t[1], r = c(), i = c({ innerHTML: `<img src="${n.src}" class="tip-dynamic" data-tipped="${n.tipped}">` });
	_(r, i);
	let a = c({ innerHTML: `<button class="fshBl fshBls" data-id="${t[0]}">Take All ${n.invIds.length}</button>` });
	_(r, a), _(e, r);
}
function W(e) {
	{
		let t = e.id, n = $(`#temp-inv-img-${t}`).qtip("api");
		n && n.destroy(!0);
	}
	let t = h(`temp-inv-${e.id}`);
	t && E("", t);
}
async function G(e, t) {
	{
		let n = await function(e) {
			return r(k, j, e);
		}(t);
		B(n, e) || y(n.r) && function(e, t) {
			t.r.forEach(W), R(`${t.r.length.toString()} item(s) taken.`, e);
		}(e, n);
	}
}
function K(e, t, n) {
	g("fshBls", n.target) && function(e, t, n) {
		s("mailbox", "takeSimilar");
		let { invIds: r } = e[n.dataset.id];
		E(`taking all ${r.length} items`, n.parentNode), f(40, r).forEach(w(G, t));
	}(e, t, n.target);
}
async function q(e) {
	s("mailbox", "toggleQuickTake"), V("qtOn", "Mailbox", e);
	let t = await r(M, L);
	B(t, function(e) {
		let t = c({
			id: "quickTake",
			innerHTML: "<div class=\"fshCenter\"><br><font size=\"3\"><b>Quick Take</b></font><br><br>Select which item to take all similar items from your Mailbox.</div><div></div>"
		}), { takeContainer: n, takeResult: r } = function() {
			let e = c(), t = d();
			return _(e, t), {
				takeContainer: e,
				takeResult: t
			};
		}();
		return function(e, t, n) {
			let r = c({ className: "fshTakeGrid" });
			p(e).forEach(w(U, r)), _(t, r), C(r, w(K, e, n));
		}(e, t, r), _(t, c()), _(t, n), _(O(), t), r;
	}((t.s && y(t.r) ? t.r : []).reduce(H, {})));
}
function J() {
	if (b() || !O() || m("a", O()).length === 0) return;
	let e = O().lastElementChild;
	(function(e) {
		let t = l({
			id: "fshQuickTake",
			type: "checkbox"
		});
		v(t, e), S(t, "change", w(q, e));
	})(e), V("qtOff", "Quick Take", e);
}
export { J as default };

//# sourceMappingURL=mailbox-CMpm-np5.js.map