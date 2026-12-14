import { $ as e, B as t, D as n, F as r, G as i, H as a, L as o, M as s, R as c, St as l, Tt as u, U as d, W as f, _ as p, _t as m, a as h, at as g, c as _, dt as v, gt as y, h as b, it as x, j as S, nt as C, o as w, ot as T, pt as E, q as D, r as O, rt as k, s as A, v as j, vt as M, w as N, xt as P, y as F } from "./disclose-version-VpsR00ry.js";
import { t as I } from "./sendEvent-DH5ZvYwi.js";
import { t as L } from "./ModalTitled-Cp8iG1H6.js";
import "./legacy-BfNyd5X_.js";
import { r as R } from "./transition-D3WqWMMr.js";
import { t as z } from "./formatUtcTimestamp-kqDInRAL.js";
import "./constants-U9rLdBPe.js";
import { t as B } from "./setValue-CM63wyqh.js";
import { i as V, n as H, r as U, t as W } from "./trackerPrefStore-DHZoxVxe.js";
import "./index-client-BxxFrumx.js";
import { t as G } from "./uniq-Si6ZvuQD.js";
// src/modules/notepad/superelite/EachRow.svelte
var K = a("<button type=\"button\" class=\"svelte-142b9qt\"><!></button>"), q = a("<a target=\"_blank\" class=\"svelte-142b9qt\"> </a>"), J = a("<div></div> <div></div> <div class=\"last-kill svelte-142b9qt\"> </div> <div><a target=\"_blank\" class=\"svelte-142b9qt\"> </a></div>", 1), Y = a("<div class=\"wide svelte-142b9qt\"></div>"), X = a("<div class=\"expando svelte-142b9qt\"><!></div> <div><!></div> <div class=\"last-kill svelte-142b9qt\"> </div> <div><a target=\"_blank\" class=\"svelte-142b9qt\"> </a></div> <!>", 1);
function Z(a, o) {
	M(o, !0);
	let f = E(!1), p = () => {
		I("SE Tracker", "Expand Row"), v(f, !D(f));
	};
	var h = X(), _ = k(h), b = C(_), w = (n) => {
		var a = K(), o = C(a), s = (e) => {
			var n = d("∨");
			t(e, n);
		}, c = (e) => {
			var n = d(">");
			t(e, n);
		};
		r(o, (e) => {
			D(f) ? e(s) : e(c, -1);
		}), l(a), e(() => F(a, "aria-expanded", D(f))), i("click", a, p), t(n, a);
	};
	r(b, (e) => {
		o.entry[3].length && e(w);
	}), l(_);
	var T = g(_, 2), O = C(T), A = (n) => {
		var r = q(), i = x(r, !0);
		e((e) => {
			F(r, "href", `https://guide.fallensword.com/index.php?cmd=creatures&subcmd=view&creature_id=${o.entry[4] ?? ""}`), c(i, e);
		}, [() => o.entry[0].replaceAll("_", " ")]), t(n, r);
	}, j = (n) => {
		var r = d();
		e((e) => c(r, e), [() => o.entry[0].replaceAll("_", " ")]), t(n, r);
	};
	r(O, (e) => {
		o.entry[4] > 0 ? e(A) : e(j, -1);
	}), l(T);
	var N = g(T, 2), P = x(N, !0), L = g(N, 2), B = C(L), V = x(B, !0);
	l(L);
	var H = g(L, 2), U = (r) => {
		var i = Y();
		S(i, 21, () => o.entry[3], s, (n, r) => {
			var i = y(() => u(D(r), 2));
			let a = () => D(i)[0], o = () => D(i)[1];
			var s = J(), d = g(k(s), 4), f = x(d, !0), p = g(d, 2), m = C(p), h = x(m, !0);
			l(p), e((e, t) => {
				c(f, e), F(m, "href", `https://guide.fallensword.com/index.php?cmd=realms&search_name=${t ?? ""}`), c(h, o());
			}, [() => z(a()), () => encodeURIComponent(o())]), t(n, s);
		}), l(i), n(3, i, () => R, () => ({ duration: 300 })), t(r, i);
	};
	r(H, (e) => {
		D(f) && e(U);
	}), e((e, t) => {
		c(P, e), F(B, "href", `https://guide.fallensword.com/index.php?cmd=realms&search_name=${t ?? ""}`), c(V, o.entry[2]);
	}, [() => z(o.entry[1]), () => encodeURIComponent(o.entry[2])]), t(a, h), m();
}
f(["click"]);
// src/modules/notepad/superelite/TrackerPref.svelte
var ee = a("<span class=\"network svelte-1n8ngaj\"></span> <label>Enable SE Tracker [&thinsp; <div class=\"tooltip svelte-1n8ngaj\">? <div class=\"tooltiptext svelte-1n8ngaj\"><span class=\"tooltiptitle svelte-1n8ngaj\">Enable SE Tracker</span><br/><br/> <div>If enabled, will track the last time each SE was killed.<br/> This is DIFFERENT from the usual FSH network activity.<br/> When this is enabled, if you have ANY game page open in a browser tab it will\n        scan the SE Log every few minutes (5 by default).<br/> The SE Log only shows the last 10 kills, so a long interval can miss kills\n        when SEs are busy.<br/> You do not need auto-refresh for this to work.</div></div></div> &thinsp;]: <input type=\"checkbox\" class=\"svelte-1n8ngaj\"/></label> <label>every <input class=\"custominput interval svelte-1n8ngaj\" type=\"number\"/> minutes</label>", 1);
function te(n, r) {
	M(r, !0);
	let a = () => w(W, "$trackerPrefStore", o), [o, s] = h(), c = E(U() / 60);
	function u(e) {
		I("SE Tracker", "Toggle Pref"), B("enableSeTracker", e.target.checked);
	}
	function d() {
		I("SE Tracker", "Interval"), v(c, Math.max(1, Math.round(D(c)) || 1), !0), B("seTrackerInterval", D(c));
	}
	var f = ee(), _ = k(f);
	N(_, "", {}, { "background-image": "url(\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAB3RJTUUH1QgGDTMWk1twEwAAAAlwSFlzAAALEgAACxIB0t1+/AAAAARnQU1BAACxjwv8YQUAAAC8SURBVHjahVPBEcQgCEQnHdmTqUlr0qe16I8cufOiCGZnGCcIy4LEICJwmGgWJ3o0IOCQEqVg9Y4U3CoCHQhvxuPUZEiA3XYkxyI1/6S6R6rke8AlJbkV7u95lleXq3yrdyUjLGxwnifmnHEXY3fJIQSIMcKOZCLgMltrr+1ZWgxp8wi1VrEqxfeFWloYq4wKtOHeBNqeawqmeOnNvfdYSvkbfaeUxP0w/G+k6WsT/xCBc25SuxDsnownEy4u5BHudpMFegAAAABJRU5ErkJggg==\")" });
	var y = g(_, 2), x = g(C(y), 3);
	j(x), l(y);
	var S = g(y, 2), T = g(C(S));
	j(T), P(), l(S), e(() => F(T, "min", 1)), i("click", x, u), b(x, a, (e) => A(W, e)), i("change", T, d), p(T, () => D(c), (e) => v(c, e)), t(n, f), m(), s();
}
f(["click", "change"]);
// src/modules/notepad/superelite/trackerTableStore.js
function ne(e, t) {
	let n = V(e);
	t(G(n.map(([, e]) => e)).map((e) => [e, n.filter(([, t]) => t === e).map(([e, , , , t, , , n = -1]) => [
		e,
		t,
		n
	])]).map(([e, t]) => [
		e,
		t[0][0],
		t[0][1],
		t.slice(1),
		t[0][2]
	]));
}
var re = _([W, H], ([e, t], n) => {
	t && e ? ne(t, n) : n();
}), ie = a("<div><div class=\"innerColumnHeader svelte-1sib168\">&nbsp;</div></div> <div><div class=\"innerColumnHeader svelte-1sib168\">Creature</div></div> <div><div class=\"innerColumnHeader svelte-1sib168\">Last Kill</div></div> <div><div class=\"innerColumnHeader svelte-1sib168\">Location</div></div> <!>", 1), ae = a("<div class=\"container svelte-1sib168\"><div class=\"top svelte-1sib168\"><!></div> <div class=\"tracker-table svelte-1sib168\"><!></div></div>");
function oe(e) {
	let n = () => w(re, "$trackerTableStore", i), [i, a] = h();
	var o = ae(), s = C(o);
	te(C(s), {}), l(s);
	var c = g(s, 2), u = C(c), d = (e) => {
		var r = ie(), i = g(k(r), 8);
		S(i, 1, n, (e) => e[0], (e, t) => {
			Z(e, { get entry() {
				return D(t);
			} });
		}), t(e, r);
	};
	r(u, (e) => {
		n() && e(d);
	}), l(c), l(o), t(e, o), a();
}
// src/modules/notepad/superelite/SuperEliteModal.svelte
function se(e, n) {
	M(n, !0);
	let r = O(n, "visible", 15, !0);
	function i() {
		I("SE Tracker", "close"), r(!1);
	}
	L(e, {
		close: i,
		get visible() {
			return r();
		},
		title: (e) => {
			P();
			var n = d("Super Elite Tracker");
			t(e, n);
		},
		children: (e, t) => {
			oe(e, {});
		},
		$$slots: {
			title: !0,
			default: !0
		}
	}), m();
}
// src/modules/notepad/superelite/mountSuperElite.svelte.js
var Q = T({ visible: !0 }), $ = 0;
function ce() {
	$ ? Q.visible = !0 : $ = o(se, {
		props: Q,
		target: document.body
	});
}
export { ce as default };

//# sourceMappingURL=mountSuperElite.svelte-CBqf9xHQ.js.map