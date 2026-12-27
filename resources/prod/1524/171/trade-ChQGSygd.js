import { B as e, Ct as y, F, G as r, H as i, L, St as o, U as s, W as c, at as l, bt as u, d, ft as f, it as p, mt as m, ot as h, q as g, rt as _, yt as v } from "./disclose-version-DPjHecZT.js";
import { t } from "./getElementById-Cbk_S2nL.js";
import { t as b } from "./layout-B0yvanw7.js";
import { t as x } from "./task-D1aNfmzc.js";
import { n, t as C } from "./sendItems-DGjf-6wf.js";
import { t as w } from "./_dataAccess-B1JXdQ9J.js";
import { t as T } from "./dynamicAlert-Bv4llBvH.js";
import { t as E } from "./sendEvent-BICvaXZw.js";
import { t as D } from "./createDiv-BVWB432F.js";
import { t as O } from "./clickThis-RF-LbiGh.js";
import { t as k } from "./getArrayByClassName-Y30SIi-F.js";
import { t as A } from "./LinkBtn-BiGJjT3_.js";
import { t as j } from "./partial-Dx0l5SL8.js";
import "./legacy-BdRjAOoW.js";
import { t as M } from "./QuickSelectClasses-uHKcoBNh.js";
// src/modules/trade/OneByOne.svelte
var N = i("<span class=\"svelte-pnxsk9\"><!></span>");
function P(F, r) {
	u(r, !0);
	let i = m(0), L = D({
		className: "fshSpinner fshRelative",
		style: { height: "90px" }
	}), c = (e) => O(e.children[0]);
	async function l(e, y, F) {
		let r = await y;
		if (r?.s) {
			c(F), F.replaceWith(L);
			let y = await (
			// src/modules/_dataAccess/daSendItems.js
			function(e, y) {
				return w(n, C, e, y);
			})(e, [F.id.split("-").at(-1)]);
			return y && function(e, y) {
				y.s ? (jQuery(L.parentElement).qtip("disable"), L.parentElement.removeAttribute("class"), L.remove()) : (L.replaceWith(e), c(e));
			}(F, y), y;
		}
		return r;
	}
	var d = N(), p = _(d);
	A(p, {
		get disabled() {
			return g(i);
		},
		onclick: async function() {
			let e = k("trade-create-selected");
			if (!e.length) return;
			E("Trade", "oneByOne"), f(i, 1);
			let y = await e.reduce(j(l, document.forms.sendItemForm.elements.target_username.value), Promise.resolve({ s: 1 }));
			y && (function(e) {
				e.s ? T("Items sent successfully!") : T(e.e.message);
			}(y), f(i, 0));
		},
		children: (y, F) => {
			o();
			var r = s("OneByOne");
			e(y, r);
		},
		$$slots: { default: !0 }
	}), y(d), e(F, d), v();
}
// src/modules/trade/Trade.svelte
var S = i("<div class=\"svelte-1vt9lok\"><button class=\"custombutton svelte-1vt9lok\" type=\"button\">Send</button></div>"), I = i("<!> <!>", 1);
function a(y, i) {
	u(i, !1);
	let L = !!t("send-items");
	function o() {
		E("Trade", "doSend"), O(t("send-items"));
	}
	d();
	var s = I(), c = p(s), f = (y) => {
		var F = S(), i = l(F);
		r("click", i, o), e(y, F);
	};
	F(c, (e) => {
		L && e(f);
	});
	var m = h(c, 2);
	M(m, {
		dispatchPerf: () => E("Trade", "doPerf"),
		dispatchSelect: (e) => E("Trade", "doSelect", e),
		dispatchToggle: () => E("Trade", "toggleSelectST"),
		get wantsEpic() {
			return L;
		},
		wantsTagged: "1"
	}), e(y, s), v();
}
c(["click"]);
// src/modules/trade/trade.js
var R = (e) => L(P, { target: e.parentNode });
function z() {
	let e = t("send-items");
	e && R(e);
}
var B = () => L(a, { target: b() });
function V() {
	t("trade-items") && (x(3, z), B());
}
export { V as default };

//# sourceMappingURL=trade-ChQGSygd.js.map