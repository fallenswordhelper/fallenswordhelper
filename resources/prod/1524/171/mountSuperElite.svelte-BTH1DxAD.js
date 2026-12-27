import { At as T, B, Ct as c, D, F, G, H as e, L, M, R, St as u, U, W as t, _, _t as m, a, at as g, bt as p, c as n, et as P, ft as b, h, it as S, j, mt as N, o, ot as E, q, r, rt as k, s, st as O, v, w, y, yt as V } from "./disclose-version-DPjHecZT.js";
import { t as I } from "./sendEvent-BICvaXZw.js";
import { t as A } from "./ModalTitled-GKK7R9wh.js";
import "./legacy-BdRjAOoW.js";
import { r as l } from "./transition-DedxTuME.js";
import { t as z } from "./formatUtcTimestamp-C5ohK-bB.js";
import "./constants-DcTCECZz.js";
import { t as f } from "./setValue-DbzygwI5.js";
import { i, n as H, r as d, t as W } from "./trackerPrefStore-DV3HQqE0.js";
import "./index-client-DyszaFVG.js";
import { t as x } from "./uniq-CsJ5tKin.js";
// src/modules/notepad/superelite/EachRow.svelte
var K = e("<button type=\"button\" class=\"svelte-142b9qt\"><!></button>"), C = e("<a target=\"_blank\" class=\"svelte-142b9qt\"> </a>"), J = e("<div></div> <div></div> <div class=\"last-kill svelte-142b9qt\"> </div> <div><a target=\"_blank\" class=\"svelte-142b9qt\"> </a></div>", 1), Y = e("<div class=\"wide svelte-142b9qt\"></div>"), X = e("<div class=\"expando svelte-142b9qt\"><!></div> <div><!></div> <div class=\"last-kill svelte-142b9qt\"> </div> <div><a target=\"_blank\" class=\"svelte-142b9qt\"> </a></div> <!>", 1);
t(["click"]);
// src/modules/notepad/superelite/TrackerPref.svelte
var Z = e("<span class=\"network svelte-1n8ngaj\"></span> <label>Enable SE Tracker [&thinsp; <div class=\"tooltip svelte-1n8ngaj\">? <div class=\"tooltiptext svelte-1n8ngaj\"><span class=\"tooltiptitle svelte-1n8ngaj\">Enable SE Tracker</span><br/><br/> <div>If enabled, will track the last time each SE was killed.<br/> This is DIFFERENT from the usual FSH network activity.<br/> When this is enabled, if you have ANY game page open in a browser tab it will\n        scan the SE Log every few minutes (5 by default).<br/> The SE Log only shows the last 10 kills, so a long interval can miss kills\n        when SEs are busy.<br/> You do not need auto-refresh for this to work.</div></div></div> &thinsp;]: <input type=\"checkbox\" class=\"svelte-1n8ngaj\"/></label> <label>every <input class=\"custominput interval svelte-1n8ngaj\" type=\"number\"/> minutes</label>", 1);
t(["click", "change"]);
var ee = n([W, H], ([e, t], n) => {
	t && e ? (
	// src/modules/notepad/superelite/trackerTableStore.js
	function(e, t) {
		let n = i(e);
		t(x(n.map(([, e]) => e)).map((e) => [e, n.filter(([, t]) => t === e).map(([e, , , , t, , , n = -1]) => [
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
	})(t, n) : n();
}), 
// src/modules/notepad/superelite/SuperElite.svelte
te = e("<div><div class=\"innerColumnHeader svelte-1sib168\">&nbsp;</div></div> <div><div class=\"innerColumnHeader svelte-1sib168\">Creature</div></div> <div><div class=\"innerColumnHeader svelte-1sib168\">Last Kill</div></div> <div><div class=\"innerColumnHeader svelte-1sib168\">Location</div></div> <!>", 1), ne = e("<div class=\"container svelte-1sib168\"><div class=\"top svelte-1sib168\"><!></div> <div class=\"tracker-table svelte-1sib168\"><!></div></div>");
// src/modules/notepad/superelite/SuperEliteModal.svelte
function re(e, t) {
	p(t, !0);
	let n = r(t, "visible", 15, !0);
	A(e, {
		close: function() {
			I("SE Tracker", "close"), n(!1);
		},
		get visible() {
			return n();
		},
		title: (e) => {
			u();
			var t = U("Super Elite Tracker");
			B(e, t);
		},
		children: (e, t) => {
			(function(e) {
				let t = () => o(ee, "$trackerTableStore", n), [n, O] = a();
				var L = ne(), r = k(L);
				(function(e, t) {
					p(t, !0);
					let n = () => o(W, "$trackerPrefStore", O), [O, F] = a(), T = N(d() / 60);
					var L = Z(), M = S(L);
					w(M, "", {}, { "background-image": "url(\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAB3RJTUUH1QgGDTMWk1twEwAAAAlwSFlzAAALEgAACxIB0t1+/AAAAARnQU1BAACxjwv8YQUAAAC8SURBVHjahVPBEcQgCEQnHdmTqUlr0qe16I8cufOiCGZnGCcIy4LEICJwmGgWJ3o0IOCQEqVg9Y4U3CoCHQhvxuPUZEiA3XYkxyI1/6S6R6rke8AlJbkV7u95lleXq3yrdyUjLGxwnifmnHEXY3fJIQSIMcKOZCLgMltrr+1ZWgxp8wi1VrEqxfeFWloYq4wKtOHeBNqeawqmeOnNvfdYSvkbfaeUxP0w/G+k6WsT/xCBc25SuxDsnownEy4u5BHudpMFegAAAABJRU5ErkJggg==\")" });
					var R = E(M, 2), U = E(k(R), 3);
					v(U), c(R);
					var m = E(R, 2), g = E(k(m));
					v(g), u(), c(m), P(() => y(g, "min", 1)), G("click", U, function(e) {
						I("SE Tracker", "Toggle Pref"), f("enableSeTracker", e.target.checked);
					}), h(U, n, (e) => s(W, e)), G("change", g, function() {
						I("SE Tracker", "Interval"), b(T, Math.max(1, Math.round(q(T)) || 1), !0), f("seTrackerInterval", q(T));
					}), _(g, () => q(T), (e) => b(T, e)), B(e, L), V(), F();
				})(k(r), {}), c(r);
				var A = E(r, 2), i = k(A), H = (e) => {
					var n = te(), O = E(S(n), 8);
					j(O, 1, t, (e) => e[0], (e, t) => {
						(function(e, t) {
							p(t, !0);
							let n = N(!1), O = () => {
								I("SE Tracker", "Expand Row"), b(n, !q(n));
							};
							var L = X(), u = S(L), _ = k(u), a = (e) => {
								var t = K(), T = k(t), L = (e) => {
									var t = U("∨");
									B(e, t);
								}, M = (e) => {
									var t = U(">");
									B(e, t);
								};
								F(T, (e) => {
									q(n) ? e(L) : e(M, -1);
								}), c(t), P(() => y(t, "aria-expanded", q(n))), G("click", t, O), B(e, t);
							};
							F(_, (e) => {
								t.entry[3].length && e(a);
							}), c(u);
							var h = E(u, 2), o = k(h), r = (e) => {
								var n = C(), O = g(n, !0);
								P((e) => {
									y(n, "href", `https://guide.fallensword.com/index.php?cmd=creatures&subcmd=view&creature_id=${t.entry[4] ?? ""}`), R(O, e);
								}, [() => t.entry[0].replaceAll("_", " ")]), B(e, n);
							}, s = (e) => {
								var n = U();
								P((e) => R(n, e), [() => t.entry[0].replaceAll("_", " ")]), B(e, n);
							};
							F(o, (e) => {
								t.entry[4] > 0 ? e(r) : e(s, -1);
							}), c(h);
							var v = E(h, 2), w = g(v, !0), A = E(v, 2), f = k(A), i = g(f, !0);
							c(A);
							var H = E(A, 2), d = (e) => {
								var n = Y();
								j(n, 21, () => t.entry[3], M, (e, t) => {
									let n = m(() => T(q(t), 2)), O = () => q(n)[1];
									var F = J(), G = E(S(F), 4), L = g(G, !0), M = E(G, 2), u = k(M), U = g(u, !0);
									c(M), P((e, t) => {
										R(L, e), y(u, "href", `https://guide.fallensword.com/index.php?cmd=realms&search_name=${t ?? ""}`), R(U, O());
									}, [() => z(q(n)[0]), () => encodeURIComponent(O())]), B(e, F);
								}), c(n), D(3, n, () => l, () => ({ duration: 300 })), B(e, n);
							};
							F(H, (e) => {
								q(n) && e(d);
							}), P((e, n) => {
								R(w, e), y(f, "href", `https://guide.fallensword.com/index.php?cmd=realms&search_name=${n ?? ""}`), R(i, t.entry[2]);
							}, [() => z(t.entry[1]), () => encodeURIComponent(t.entry[2])]), B(e, L), V();
						})(e, { get entry() {
							return q(t);
						} });
					}), B(e, n);
				};
				F(i, (e) => {
					t() && e(H);
				}), c(A), c(L), B(e, L), O();
			})(e, {});
		},
		$$slots: {
			title: !0,
			default: !0
		}
	}), V();
}
// src/modules/notepad/superelite/mountSuperElite.svelte.js
var Q = O({ visible: !0 }), $ = 0;
function ie() {
	$ ? Q.visible = !0 : $ = L(re, {
		props: Q,
		target: document.body
	});
}
export { ie as default };

//# sourceMappingURL=mountSuperElite.svelte-BTH1DxAD.js.map