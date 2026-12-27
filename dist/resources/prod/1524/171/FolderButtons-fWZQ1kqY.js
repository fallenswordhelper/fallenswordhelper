import { At as e, B as g, F as n, H as m, R as i, St as a, U as o, _t as s, bt as c, et as l, it as u, j as d, ot as f, q as p, r, yt as h } from "./disclose-version-DPjHecZT.js";
import { t } from "./entries-CziJT7Xb.js";
import { t as _ } from "./LinkBtn-BiGJjT3_.js";
// src/modules/common/FolderButtons.svelte
var v = m("<!><!><!><!>", 1);
function y(m, y) {
	c(y, !0);
	let b = r(y, "folders", 19, () => ({})), x = r(y, "needsWorn", 3, 0);
	var S = v(), C = u(S);
	_(C, {
		onclick: () => y.doFilter("-2"),
		children: (e, n) => {
			a();
			var m = o("All");
			g(e, m);
		},
		$$slots: { default: !0 }
	});
	var w = f(C), T = (e) => {
		_(e, {
			onclick: () => y.doFilter("-3"),
			children: (e, n) => {
				a();
				var m = o("Worn");
				g(e, m);
			},
			$$slots: { default: !0 }
		});
	};
	n(w, (e) => {
		x() && e(T);
	});
	var E = f(w);
	_(E, {
		onclick: () => y.doFilter("-1"),
		children: (e, n) => {
			a();
			var m = o("Main");
			g(e, m);
		},
		$$slots: { default: !0 }
	});
	var D = f(E);
	d(D, 17, () => t(b()), ([e, g]) => e, (n, m) => {
		let c = s(() => e(p(m), 2));
		_(n, {
			onclick: () => y.doFilter(p(c)[0]),
			children: (e, n) => {
				a();
				var m = o();
				l(() => i(m, p(c)[1])), g(e, m);
			},
			$$slots: { default: !0 }
		});
	}), g(m, S), h();
}
export { y as t };

//# sourceMappingURL=FolderButtons-fWZQ1kqY.js.map