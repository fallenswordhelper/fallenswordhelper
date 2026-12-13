import { B as e, F as t, G as n, H as r, L as i, St as a, U as o, W as s, _t as c, at as l, d as u, dt as d, gt as f, it as p, nt as m, pt as h, q as g, rt as _, vt as v, xt as y } from "./disclose-version-VpsR00ry.js";
import { t as b } from "./getElementById-Cbk_S2nL.js";
import { t as x } from "./layout-DMxM2dzA.js";
import { t as S } from "./task-CmjY4tHC.js";
import { n as C, t as w } from "./sendItems-C9580Bc2.js";
import { t as T } from "./_dataAccess-B1JXdQ9J.js";
import { t as E } from "./dynamicAlert-g4uPDw9u.js";
import { t as D } from "./sendEvent-PavwS0SR.js";
import { t as O } from "./createDiv-DF8LCUw0.js";
import { t as k } from "./clickThis-RF-LbiGh.js";
import { t as A } from "./getArrayByClassName-NybifXES.js";
import { t as j } from "./LinkBtn-D6jijlSz.js";
import { t as M } from "./partial-Dx0l5SL8.js";
import "./calfSystem-D7CokTde.js";
import { t as N } from "./QuickSelectClasses-BkpEkdQH.js";
// src/modules/_dataAccess/daSendItems.js
function P(e, t) {
	return T(C, w, e, t);
}
// src/modules/trade/OneByOne.svelte
var F = r("<span class=\"svelte-pnxsk9\"><!></span>");
function I(t, n) {
	v(n, !0);
	let r = h(0), i = O({
		className: "fshSpinner fshRelative",
		style: { height: "90px" }
	}), s = (e) => k(e.children[0]), l = (e) => e.id.split("-").at(-1), u = () => Promise.resolve({ s: 1 }), f = () => A("trade-create-selected"), p = () => document.forms.sendItemForm.elements.target_username.value;
	function _(e, t) {
		t.s ? (jQuery(i.parentElement).qtip("disable"), i.parentElement.removeAttribute("class"), i.remove()) : (i.replaceWith(e), s(e));
	}
	async function b(e, t, n) {
		let r = await t;
		if (r?.s) {
			s(n), n.replaceWith(i);
			let t = await P(e, [l(n)]);
			return t && _(n, t), t;
		}
		return r;
	}
	let x = () => M(b, p()), S = (e) => e.reduce(x(), u());
	function C(e) {
		e.s ? E("Items sent successfully!") : E(e.e.message);
	}
	async function w() {
		let e = f();
		if (!e.length) return;
		D("Trade", "oneByOne"), d(r, 1);
		let t = await S(e);
		t && (C(t), d(r, 0));
	}
	var T = F(), N = m(T);
	j(N, {
		get disabled() {
			return g(r);
		},
		onclick: w,
		children: (t, n) => {
			y();
			var r = o("OneByOne");
			e(t, r);
		},
		$$slots: { default: !0 }
	}), a(T), e(t, T), c();
}
// src/modules/trade/Trade.svelte
var L = r("<div class=\"svelte-1vt9lok\"><button class=\"custombutton svelte-1vt9lok\" type=\"button\">Send</button></div>"), R = r("<!> <!>", 1);
function z(r, i) {
	v(i, !1);
	function a() {
		D("Trade", "doSend"), k(b("send-items"));
	}
	u();
	var o = R(), s = _(o), d = (t) => {
		var r = L(), i = p(r);
		n("click", i, a), e(t, r);
	}, m = f(() => b("send-items"));
	t(s, (e) => {
		g(m) && e(d);
	});
	var h = l(s, 2);
	N(h, {
		dispatchPerf: () => D("Trade", "doPerf"),
		dispatchSelect: (e) => D("Trade", "doSelect", e),
		dispatchToggle: () => D("Trade", "toggleSelectST"),
		wantsTagged: "1"
	}), e(r, o), c();
}
s(["click"]);
// src/modules/trade/trade.js
var B = (e) => i(I, { target: e.parentNode });
function V() {
	let e = b("send-items");
	e && B(e);
}
var H = () => i(z, { target: x() });
function U() {
	b("trade-items") && (S(3, V), H());
}
export { U as default };

//# sourceMappingURL=trade-DTHzKq8x.js.map