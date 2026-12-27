import { B as e, Ct as w, G as O, H as d, I as i, L as a, Q as o, St as s, U as c, V as l, W as u, b, bt as m, et as p, f, ft as h, it as g, mt as _, ot as v, q as y, r, rt as x, st as S, yt as C } from "./disclose-version-DPjHecZT.js";
import { t } from "./sendEvent-BICvaXZw.js";
import { t as T } from "./jsonStringify-c805LwQO.js";
import { t as E } from "./confirm.svelte-CdygMCK8.js";
import { t as D } from "./ModalTitled-GKK7R9wh.js";
import { n, r as k } from "./idbLogger-CLtsD225.js";
// src/modules/notepad/combatLog/CombatLog.svelte
var A = d("<div class=\"textContainer svelte-7y32zu\"><textarea readonly=\"\" class=\"svelte-7y32zu\"></textarea></div> <div class=\"bottom svelte-7y32zu\"><button class=\"custombutton\" type=\"button\">Select All</button> <button class=\"custombutton\" type=\"button\">Clear</button></div>", 1);
function j(d, a) {
	m(a, !0);
	let u = r(a, "visible", 15, !0), j = _(S([])), M = _(0);
	function N() {
		y(M).focus(), y(M).select();
	}
	async function P() {
		h(j, await k() ?? [], !0);
	}
	async function F() {
		t("Combat Log", "clear storage"), await E("Are you sure you want to clear your log?") && (h(j, [], !0), n());
	}
	D(d, {
		close: function() {
			t("Combat Log", "close"), u(!1);
		},
		gameStyle: !0,
		get visible() {
			return u();
		},
		title: (w) => {
			s();
			var O = c("Combat Log");
			e(w, O);
		},
		children: (d, a) => {
			var s = l(), c = g(s);
			i(c, P, null, (d) => {
				var i = A(), a = g(i), s = x(a);
				o(s), f(s, (e) => h(M, e), () => y(M)), w(a);
				var c = v(a, 2), l = x(c), u = v(l, 2);
				w(c), p((e) => b(s, e), [() => T(y(j))]), O("click", l, N), O("click", u, F), e(d, i);
			}), e(d, s);
		},
		$$slots: {
			title: !0,
			default: !0
		}
	}), C();
}
u(["click"]);
// src/modules/notepad/combatLog/mountCombatLog.svelte.js
var M = S({ visible: !0 }), N = 0;
function P() {
	N ? M.visible = !0 : N = a(j, {
		props: M,
		target: document.body
	});
}
export { P as default };

//# sourceMappingURL=mountCombatLog.svelte-Ck2aEb_d.js.map