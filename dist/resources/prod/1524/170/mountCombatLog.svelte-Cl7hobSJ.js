import { $ as e, B as t, G as n, H as r, I as i, L as a, St as o, U as s, V as c, W as l, Z as u, _t as d, at as f, b as p, dt as m, f as h, nt as g, ot as _, pt as v, q as y, r as b, rt as x, vt as S, xt as C } from "./disclose-version-VpsR00ry.js";
import { t as w } from "./sendEvent-DH5ZvYwi.js";
import { t as T } from "./jsonStringify-c805LwQO.js";
import { t as E } from "./confirm.svelte-DIvsIYos.js";
import { t as D } from "./ModalTitled-Cp8iG1H6.js";
import { n as O, r as k } from "./idbLogger-BkDoeacZ.js";
// src/modules/notepad/combatLog/CombatLog.svelte
var A = r("<div class=\"textContainer svelte-7y32zu\"><textarea readonly=\"\" class=\"svelte-7y32zu\"></textarea></div> <div class=\"bottom svelte-7y32zu\"><button type=\"button\">Select All</button> <button type=\"button\">Clear</button></div>", 1);
function j(r, a) {
	S(a, !0);
	let l = b(a, "visible", 15, !0), j = v(_([])), M = v(0);
	function N() {
		w("Combat Log", "close"), l(!1);
	}
	function P() {
		y(M).focus(), y(M).select();
	}
	async function F() {
		m(j, await k() ?? [], !0);
	}
	async function I() {
		w("Combat Log", "clear storage"), await E("Are you sure you want to clear your log?") && (m(j, [], !0), O());
	}
	D(r, {
		close: N,
		get visible() {
			return l();
		},
		title: (e) => {
			C();
			var n = s("Combat Log");
			t(e, n);
		},
		children: (r, a) => {
			var s = c(), l = x(s);
			i(l, F, null, (r) => {
				var i = A(), a = x(i), s = g(a);
				u(s), h(s, (e) => m(M, e), () => y(M)), o(a);
				var c = f(a, 2), l = g(c), d = f(l, 2);
				o(c), e((e) => p(s, e), [() => T(y(j))]), n("click", l, P), n("click", d, I), t(r, i);
			}), t(r, s);
		},
		$$slots: {
			title: !0,
			default: !0
		}
	}), d();
}
l(["click"]);
// src/modules/notepad/combatLog/mountCombatLog.svelte.js
var M = _({ visible: !0 }), N = 0;
function P() {
	N ? M.visible = !0 : N = a(j, {
		props: M,
		target: document.body
	});
}
export { P as default };

//# sourceMappingURL=mountCombatLog.svelte-Cl7hobSJ.js.map