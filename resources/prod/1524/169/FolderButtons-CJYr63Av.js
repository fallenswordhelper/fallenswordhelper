import { $ as e, B as t, F as n, H as r, R as i, Tt as a, U as o, _t as s, at as c, gt as l, j as u, q as d, r as f, rt as p, vt as m, xt as h } from "./disclose-version-VpsR00ry.js";
import { t as g } from "./entries-CziJT7Xb.js";
import { t as _ } from "./LinkBtn-D6jijlSz.js";
// src/modules/common/FolderButtons.svelte
var v = r("<!><!><!><!>", 1);
function y(r, y) {
	m(y, !0);
	let b = f(y, "folders", 19, () => ({})), x = f(y, "needsWorn", 3, 0);
	var S = v(), C = p(S);
	_(C, {
		onclick: () => y.doFilter("-2"),
		children: (e, n) => {
			h();
			var r = o("All");
			t(e, r);
		},
		$$slots: { default: !0 }
	});
	var w = c(C), T = (e) => {
		_(e, {
			onclick: () => y.doFilter("-3"),
			children: (e, n) => {
				h();
				var r = o("Worn");
				t(e, r);
			},
			$$slots: { default: !0 }
		});
	};
	n(w, (e) => {
		x() && e(T);
	});
	var E = c(w);
	_(E, {
		onclick: () => y.doFilter("-1"),
		children: (e, n) => {
			h();
			var r = o("Main");
			t(e, r);
		},
		$$slots: { default: !0 }
	});
	var D = c(E);
	u(D, 17, () => g(b()), ([e, t]) => e, (n, r) => {
		var s = l(() => a(d(r), 2));
		let c = () => d(s)[0], u = () => d(s)[1];
		_(n, {
			onclick: () => y.doFilter(c()),
			children: (n, r) => {
				h();
				var a = o();
				e(() => i(a, u())), t(n, a);
			},
			$$slots: { default: !0 }
		});
	}), t(r, S), s();
}
export { y as t };

//# sourceMappingURL=FolderButtons-CJYr63Av.js.map