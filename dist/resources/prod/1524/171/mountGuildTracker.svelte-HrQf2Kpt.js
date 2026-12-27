import { At as o, B, Ct as $, E as r, F as i, G as a, H as e, I, K, L as l, M, R, S as f, St as k, T, V, W as t, Z, _, at as y, bt as b, et as d, f as ee, ft as S, h, it as L, j, k as te, mt as E, n as D, ot as O, p, q as A, r as m, rt as u, st as N, tt as P, v, vt as s, w, x, yt as z } from "./disclose-version-DPjHecZT.js";
import { t as g } from "./sendEvent-BICvaXZw.js";
import { t as C } from "./ModalTabbed-B2LOnvij.js";
import { t as H } from "./alpha-BBbaDYOy.js";
import { t as U } from "./entries-CziJT7Xb.js";
import { t as W } from "./formatUtcDateTime-BdamLftT.js";
import { t as G } from "./fromEntries-PBgnAI6i.js";
import { n as c, t as ne } from "./isUndefined-ChcGs6y7.js";
import { t as q } from "./keys-CKW7DYzz.js";
import { t as J } from "./indexConstants-joVEdCgX.js";
import { t as re } from "./guildMembers-UyDtHVxe.js";
import { t as Y } from "./all-C4W50BcX.js";
import { t as X } from "./currentGuildId-Dez36reP.js";
import { t as ie } from "./download-CoXRCY74.js";
import { n as ae, r as F } from "./idb-CURuRLpJ.js";
import { t as oe } from "./padZ-BCXgWQDP.js";
import { t as se } from "./clickThis-RF-LbiGh.js";
import { t as ce } from "./jsonStringify-c805LwQO.js";
import { t as le } from "./jsonParse-Djva63En.js";
import { t as ue } from "./numberIsNaN-CUzBEpyj.js";
import { t as de } from "./uniq-CsJ5tKin.js";
// src/modules/common/VirtualScroll.svelte
var et = e("<div></div>"), tt = e("<div> </div>"), nt = e("<virtual-scroll-item><!></virtual-scroll-item>"), rt = e("<virtual-scroll-viewport><virtual-scroll-content><!> <!> <!></virtual-scroll-content></virtual-scroll-viewport>");
// src/modules/notepad/guildTracker/utils.js
async function Q() {
	return await ae("fsh_guildActivity") ?? {
		lastUpdate: 0,
		members: {}
	};
}
var it = (e) => W(/* @__PURE__ */ new Date(e * 1e3)), at = (e) => [
	e[0],
	e[1],
	e[2],
	e[3],
	it(e[4]),
	e[5],
	e[6]
], ot = (e) => ([t, n]) => n.map(at).map((n) => [
	e,
	t,
	...n
].join(",")), st = "Last Update,Member,Last Activity,Stam,Level,Max Stam,Date,VL,GXP\n";
function ct(e) {
	let { lastUpdate: t, members: n } = e;
	return `${st}${U(n).flatMap(ot(it(t))).join("\n")}`;
}
var lt = (e) => `${e[0]}${e[1]}${e[2]}${e[3]}${e[4]}${e[5]}`, ut = [
	(e) => e.getFullYear().toString(),
	(e) => e.getMonth() + 1,
	(e) => e.getDate(),
	(e) => e.getHours(),
	(e) => e.getMinutes(),
	(e) => e.getSeconds()
], dt = (e) => (t) => t(e);
async function en(e, t) {
	let n = await Q();
	if (!n.lastUpdate || !n.members) return;
	let r = e(n), i = new Blob([r], { type: t }), a = `${lt(ut.map(dt(/* @__PURE__ */ new Date())).map(oe))}_GuildTracker.${t.split("/")[1]}`;
	ie(i, a);
}
async function tn(e) {
	let t = await Q(), n = {
		lastUpdate: t.lastUpdate,
		members: G(U(t.members).filter(([t]) => t !== e))
	};
	F(J, n);
}
async function nn(e) {
	let t = await Q(), n = {
		lastUpdate: t.lastUpdate,
		members: G(U(t.members).map(([t, n]) => [t, n.filter((t) => t[4] > e)]))
	};
	F(J, n);
}
var rn = (e) => (t) => !e.find((e) => e === t);
async function an() {
	let [e, t] = await Y([Q(), re(X())]), n = t.map(({ username: e }) => e);
	return q(e.members).filter(rn(n)).sort(H);
}
// src/modules/notepad/guildTracker/GuildTracker.svelte
var on = "", sn = e("<option> </option>"), cn = e("<div class=\"grid-row svelte-1bj4gm2\"><div class=\"svelte-1bj4gm2\"> </div> <div class=\"svelte-1bj4gm2\"> </div> <div class=\"svelte-1bj4gm2\"> </div> <div class=\"svelte-1bj4gm2\"> </div> <div class=\"svelte-1bj4gm2\"> </div> <div class=\"svelte-1bj4gm2\"> </div> <div class=\"svelte-1bj4gm2\"> </div> <div class=\"svelte-1bj4gm2\"> </div> <div class=\"svelte-1bj4gm2\"> </div></div>"), ln = e("<div class=\"grid-row head svelte-1bj4gm2\"><div class=\"svelte-1bj4gm2\">Date</div> <div class=\"svelte-1bj4gm2\">Member <select class=\"svelte-1bj4gm2\"></select></div> <div class=\"svelte-1bj4gm2\">Level</div> <div class=\"svelte-1bj4gm2\">VL</div> <div class=\"svelte-1bj4gm2\">Stam</div> <div class=\"svelte-1bj4gm2\">Max Stam</div> <div class=\"svelte-1bj4gm2\">Stam %</div> <div class=\"svelte-1bj4gm2\">Last Activity (Days)</div> <div class=\"svelte-1bj4gm2\">GXP</div></div> <div class=\"items svelte-1bj4gm2\"><!></div>", 1), un = e("<div class=\"fsh-guild-tracker svelte-1bj4gm2\"><!></div>");
function dn(e, t) {
	b(t, !0);
	let n = E(N({})), l = E(N([])), _ = E(""), h = s(() => A(n)?.[A(_)] ?? []);
	function v() {
		g("Guild Tracker", "handleChange"), on = A(_);
	}
	function C(e) {
		return ne(e) ? "#DEF" : c(e) ? "null" : e.toLocaleString();
	}
	var J = un(), re = u(J);
	I(re, async function() {
		let e = await Q();
		S(n, ((e) => G(U(e).map(([e, t]) => [e, [...t].sort((e, t) => t[4] - e[4])])))(e.members), !0), S(l, q(A(n)).sort(H), !0), on ? S(_, on, !0) : ((e) => {
			var t = o(e, 1);
			S(_, t[0], !0);
		})(A(l));
	}, null, (e) => {
		var t = ln(), n = L(t), o = O(u(n), 2), I = O(u(o));
		j(I, 21, () => A(l), M, (e, t) => {
			var n = sn(), r = y(n, !0), i = {};
			d(() => {
				R(r, A(t)), i !== (i = A(t)) && (n.value = (n.__value = i) ?? "");
			}), B(e, n);
		}), $(I), f(I), $(o), k(14), $(n);
		var N = O(n, 2);
		(function(e, t) {
			b(t, !0);
			let n = m(t, "items", 19, () => []), a = m(t, "overscan", 3, 5), o = m(t, "scrollToIndex", 15);
			function I(e, { index: t, updateItemHeight: n }) {
				function r() {
					let r = e.offsetHeight;
					r > 0 && n(t, r);
				}
				let i = new ResizeObserver(r);
				return i.observe(e), r(), { destroy() {
					i.disconnect();
				} };
			}
			let l = E(0), M = E(0), f = E(void 0), k = E(0), Z = E(!1), _ = [], h = [], N = 50, v = E(0), x = !1, g = !1, C = !1, H, U = s(() => n().slice(A(l), A(M)).map((e, t) => ({
				index: t + A(l),
				item: e
			}))), W = s(() => c(A(l))), G = s(() => A(M) >= n().length ? 0 : A(v) - c(A(M)));
			function c(e) {
				if (!_.length) return e * N;
				if (h[e] !== void 0) return h[e];
				let t = 0;
				for (let n = 0; n < e; n++) t += _[n] || N;
				return t;
			}
			function ne(e, t) {
				_[e] !== t && (_[e] = t, !x && !C && (x = !0, requestAnimationFrame(() => {
					x = !1, function() {
						let e = 0, t = 0;
						h = [], S(v, 0);
						for (let r = 0; r < n().length; r++) {
							h[r] = A(v);
							let n = _[r];
							n > 0 ? (e++, t += n, S(v, A(v) + n)) : S(v, A(v) + N);
						}
						if (e > 0 && (N = t / e), A(Z) && A(k) > 0) {
							let e = A(f)?.scrollTop || 0, t = q(e), n = J(t, e, A(k));
							S(l, t, !0), S(M, n, !0);
						}
					}();
				})));
			}
			function q(e) {
				if (!A(Z) || !n().length) return 0;
				if (h.length) {
					let t = 0, r = n().length - 1;
					for (; t < r;) {
						let n = Math.floor((t + r) / 2);
						h[n] + (_[n] || N) > e ? r = n : t = n + 1;
					}
					return Math.max(0, t - a());
				}
				return 0;
			}
			function J(e, t, r) {
				if (!A(Z) || !n().length) return 0;
				let i = t + r;
				for (let t = e; t < n().length; t++) if ((h[t] || t * N) > i) return Math.min(n().length, t + a());
				return n().length;
			}
			function re(e, t = "smooth") {
				if (!A(Z) || e < 0 || e >= n().length) return;
				let r = c(e);
				A(f).scrollTo({
					top: r,
					behavior: t
				});
			}
			D(() => {
				S(Z, !0);
			}), P(() => {
				n().length && A(Z) && (_ = Array(n().length).fill(0), S(v, n().length * N), S(l, 0), S(M, Math.min(n().length, a() * 4), !0));
			}), P(() => {
				if (A(k) > 0 && A(Z)) {
					let e = A(f)?.scrollTop || 0, t = q(e), n = J(t, e, A(k));
					S(l, t, !0), S(M, n, !0);
				}
			}), P(() => {
				o() !== void 0 && A(Z) && (re(o()), o(void 0));
			});
			var Y = rt();
			T(Y, 1, "svelte-jpynml");
			var X = u(Y);
			T(X, 1, "svelte-jpynml");
			var ie = u(X), ae = (e) => {
				var t = et();
				d(() => w(t, `height: ${A(W) ?? ""}px;`)), B(e, t);
			};
			i(ie, (e) => {
				A(W) > 0 && e(ae);
			});
			var F = O(ie, 2);
			j(F, 17, () => A(U), ({ index: e, item: t }) => e, (e, n) => {
				let a = () => A(n).index;
				var o = nt();
				T(o, 1, "svelte-jpynml");
				var K = u(o), l = (e) => {
					var r = V(), i = L(r);
					te(i, () => t.children, () => ({
						item: A(n).item,
						index: a()
					})), B(e, r);
				}, M = (e) => {
					var t = tt(), n = y(t);
					d(() => R(n, `Item ${a() ?? ""}`)), B(e, t);
				};
				i(K, (e) => {
					t.children ? e(l) : e(M, -1);
				}), $(o), r(o, (e, t) => I?.(e, t), () => ({
					index: a(),
					updateItemHeight: ne
				})), B(e, o);
			});
			var oe = O(F, 2), se = (e) => {
				var t = et();
				d(() => w(t, `height: ${A(G) ?? ""}px;`)), B(e, t);
			};
			i(oe, (e) => {
				A(G) > 0 && e(se);
			}), $(X), $(Y), ee(Y, (e) => S(f, e), () => A(f)), K("scroll", Y, function() {
				A(Z) && !g && (C = !0, clearTimeout(H), H = setTimeout(() => {
					C = !1;
				}, 150), g = !0, requestAnimationFrame(() => {
					g = !1;
					let e = A(f).scrollTop, t = q(e), n = J(t, e, A(k));
					(A(l) !== t || A(M) !== n) && (S(l, t, !0), S(M, n, !0));
				}));
			}), p(Y, "offsetHeight", (e) => S(k, e)), B(e, Y), z();
		})(u(N), {
			get items() {
				return A(h);
			},
			children: (e, t) => {
				let n = () => (t?.()).item;
				var r = cn(), i = u(r), a = y(i, !0), o = O(i, 2), I = y(o, !0), K = O(o, 2), l = y(K, !0), M = O(K, 2), f = y(M, !0), k = O(M, 2), T = y(k, !0), V = O(k, 2), Z = y(V, !0), b = O(V, 2), ee = y(b, !0), S = O(b, 2), h = y(S, !0), L = O(S, 2), j = y(L, !0);
				$(r), d((e, t, r, i, o, K, M) => {
					R(a, e), R(I, A(_)), R(l, t), R(f, r), R(T, i), R(Z, o), R(ee, K), R(h, n()[0]), R(j, M);
				}, [
					() => W(/* @__PURE__ */ new Date(n()[4] * 1e3)),
					() => C(n()[2]),
					() => C(n()[5]),
					() => C(n()[1]),
					() => C(n()[3]),
					() => Math.floor(n()[1] / n()[3] * 100),
					() => C(n()[6])
				]), B(e, r);
			},
			$$slots: { default: !0 }
		}), $(N), a("change", I, v), x(I, () => A(_), (e) => S(_, I.multiple ? Z(A(_), e) : e)), B(e, t);
	}), $(J), B(e, J), z();
}
t(["change"]);
// src/modules/notepad/guildTracker/fileImport.js
var er = ([e, t]) => t.map((t) => [e, ...t]);
function tr(e) {
	return U(e?.members ?? {}).flatMap(er);
}
var nr = (e) => e.split(","), rr = (e) => Date.parse(`${e.replace(" ", "T")}Z`) / 1e3, ir = ([, e, ...t]) => [
	e,
	Number(t[0]),
	Number(t[1]),
	Number(t[2]),
	Number(t[3]),
	rr(t[4]),
	Number(t[5]),
	Number(t[6])
], ar = (e) => !e.some(c), or = ([, ...e]) => !e.some(ue), sr = ([, ...e], [, ...t]) => e[4] - t[4], cr = ([e, ...t]) => [
	e,
	Math.trunc(t[4] / 86400),
	...t
], lr = (e, t) => e.concat(t).filter(ar).filter(or).sort(sr).map(cr), ur = ([e, t]) => `${e}|${t}`, dr = (e) => e.split("|"), ei = ([e, t]) => [e, Number(t)], ti = (e) => ([t, n]) => e.find(((e, t) => ([n, r]) => n === e && r === t)(t, n)), ni = ([e, , ...t]) => [e, ...t], ri = ([e]) => e, ii = ([, ...e]) => [...e];
async function ai(e, t) {
	var n;
	let [r, i] = await Y([Q(), e.text()]), a = t ? [] : tr(r), [o, I] = (n = i).startsWith("{") ? function(e) {
		let t = le(e), n = tr(t);
		return [t?.lastUpdate ?? 0, n];
	}(n) : function(e) {
		let t = e.split("\n").slice(1).map(nr);
		return [rr(t[0][0]), t.map(ir)];
	}(n), K = function(e, t) {
		let n = lr(e, t);
		return de(n.map(ur)).map(dr).map(ei).map(ti(n)).map(ni);
	}(a, I);
	F(J, {
		lastUpdate: r.lastUpdate ?? o ?? 0,
		members: function(e) {
			return G(de(e.map(ri)).map((t) => [t, e.filter(([e]) => e === t).map(ii)]));
		}(K)
	});
}
// src/modules/notepad/guildTracker/Utils.svelte
var oi = e("<option class=\"svelte-zcxhfk\"> </option>"), si = e("<div class=\"svelte-zcxhfk\"><button type=\"button\" class=\"svelte-zcxhfk\">Export JSON</button> <br class=\"svelte-zcxhfk\"/><br class=\"svelte-zcxhfk\"/> <button type=\"button\" class=\"svelte-zcxhfk\">Export CSV</button> <br class=\"svelte-zcxhfk\"/><br class=\"svelte-zcxhfk\"/><br class=\"svelte-zcxhfk\"/> <input accept=\".csv, .json, .txt\" type=\"file\" class=\"svelte-zcxhfk\"/> <button type=\"button\" class=\"svelte-zcxhfk\">Import</button> <label class=\"svelte-zcxhfk\"><input type=\"checkbox\" class=\"svelte-zcxhfk\"/> Overwrite</label> (Warning: This can take a while on large files)<br class=\"svelte-zcxhfk\"/><br class=\"svelte-zcxhfk\"/><br class=\"svelte-zcxhfk\"/> <button type=\"button\" class=\"svelte-zcxhfk\">Purge</button> data before <input type=\"date\" class=\"svelte-zcxhfk\"/><br class=\"svelte-zcxhfk\"/><br class=\"svelte-zcxhfk\"/> <button type=\"button\" class=\"svelte-zcxhfk\">Purge</button> username <select class=\"svelte-zcxhfk\"></select></div>");
function ci(e, t) {
	b(t, !0);
	let n = E(0), r = E(0), i = E(""), I = E(N([])), K = E(""), l = E(1), T = s(() => A(i) && Date.parse(A(i)) / 1e3);
	(async function() {
		S(I, await an(), !0), A(I).length && (S(l, 0), ((e) => {
			var t = o(e, 1);
			S(K, t[0], !0);
		})(A(I)));
	})();
	var V = si(), L = u(V), te = O(L, 5), D = O(te, 6);
	ee(D, (e) => S(n, e), () => A(n));
	var p = O(D, 2), m = O(p, 2), P = u(m);
	v(P), k(), $(m);
	var w = O(m, 6), C = O(w, 2);
	v(C);
	var H = O(C, 4), U = O(H, 2);
	j(U, 21, () => A(I), M, (e, t) => {
		var n = oi(), r = y(n, !0), i = {};
		d(() => {
			R(r, A(t)), i !== (i = A(t)) && (n.value = (n.__value = i) ?? "");
		}), B(e, n);
	}), $(U), f(U), $(V), d(() => {
		w.disabled = !A(i), H.disabled = A(l), U.disabled = A(l);
	}), a("click", L, function() {
		g("Utils", "exportJson"), en(ce, "application/json");
	}), a("click", te, function() {
		g("Utils", "exportCsv"), en(ct, "text/csv");
	}), a("change", D, function() {
		g("Utils", "importFile", A(r));
		let [e] = A(n).files;
		ai(e, A(r));
	}), a("click", p, function() {
		g("Utils", "importButton"), se(A(n));
	}), a("change", P, () => {
		g("Utils", "overwriteToggle");
	}), h(P, () => A(r), (e) => S(r, e)), a("click", w, function() {
		g("Utils", "datePurge"), S(i, ""), nn(A(T));
	}), a("change", C, () => {
		g("Utils", "purgeDateChange");
	}), _(C, () => A(i), (e) => S(i, e)), a("click", H, async function() {
		g("Utils", "userPurge"), S(l, 1), await tn(A(K)), S(I, A(I).filter((e) => e !== A(K)), !0), A(I).length && (S(l, 0), ((e) => {
			var t = o(e, 1);
			S(K, t[0], !0);
		})(A(I)));
	}), a("change", U, () => {
		g("Utils", "handleChange");
	}), x(U, () => A(K), (e) => S(K, U.multiple ? Z(A(K), e) : e)), B(e, V), z();
}
t(["click", "change"]);
// src/modules/notepad/guildTracker/GuildTrackerModal.svelte
function li(e, t) {
	b(t, !0);
	let n = m(t, "visible", 15, !0), r = [{
		component: dn,
		label: "Guild Tracker"
	}, {
		component: ci,
		label: "Import/Export"
	}];
	C(e, {
		close: function() {
			g("Guild Tracker", "close"), n(!1);
		},
		get tabs() {
			return r;
		},
		get visible() {
			return n();
		}
	}), z();
}
// src/modules/notepad/guildTracker/mountGuildTracker.svelte.js
var ui = N({ visible: !0 }), di = 0;
function n() {
	di ? ui.visible = !0 : di = l(li, {
		props: ui,
		target: document.body
	});
}
export { n as default };

//# sourceMappingURL=mountGuildTracker.svelte-HrQf2Kpt.js.map