import { $ as e, B as t, E as n, F as r, G as i, H as a, I as o, K as s, L as c, M as l, R as u, S as d, St as f, T as p, Tt as m, V as h, W as g, _, _t as v, at as y, dt as b, et as x, f as S, gt as C, h as w, it as T, j as E, k as ee, n as D, nt as O, ot as k, p as te, pt as A, q as j, r as M, rt as ne, v as N, vt as P, w as re, x as F, xt as I } from "./disclose-version-VpsR00ry.js";
import { t as L } from "./sendEvent-PavwS0SR.js";
import { t as R } from "./ModalTabbed-uKdpVYwu.js";
import { t as z } from "./alpha-ObMb3P1S.js";
import { t as B } from "./entries-CziJT7Xb.js";
import { t as V } from "./formatUtcDateTime-C6R_Yk1b.js";
import { t as H } from "./fromEntries-COvL1suy.js";
import { n as U, t as W } from "./isUndefined-ChcGs6y7.js";
import { t as G } from "./keys-CKW7DYzz.js";
import { t as K } from "./indexConstants-joVEdCgX.js";
import { t as q } from "./guildMembers-Ce2g7ev9.js";
import { t as J } from "./all-C4W50BcX.js";
import { t as Y } from "./currentGuildId-DtMabCH6.js";
import { t as ie } from "./download-UsX0Y3qy.js";
import { n as ae, r as X } from "./idb-Ddf5VgTI.js";
import { t as Z } from "./padZ-BCXgWQDP.js";
import { t as oe } from "./clickThis-RF-LbiGh.js";
import { t as se } from "./jsonStringify-c805LwQO.js";
import { t as ce } from "./jsonParse-Djva63En.js";
import { t as le } from "./numberIsNaN-CUzBEpyj.js";
import { t as Q } from "./uniq-Si6ZvuQD.js";
// src/modules/common/VirtualScroll.svelte
var ue = a("<div></div>"), de = a("<div> </div>"), fe = a("<virtual-scroll-item><!></virtual-scroll-item>"), pe = a("<virtual-scroll-viewport><virtual-scroll-content><!> <!> <!></virtual-scroll-content></virtual-scroll-viewport>");
function me(i, a) {
	P(a, !0);
	let o = M(a, "items", 19, () => []), c = M(a, "overscan", 3, 5), l = M(a, "scrollToIndex", 15);
	function d(e, { index: t, updateItemHeight: n }) {
		function r() {
			let r = e.offsetHeight;
			r > 0 && n(t, r);
		}
		let i = new ResizeObserver(r);
		return i.observe(e), r(), { destroy() {
			i.disconnect();
		} };
	}
	let m = A(0), g = A(0), _ = A(void 0), w = A(0), k = A(!1), N = [], F = [], I = 50, L = A(0), R = !1, z = !1, B = !1, V, H = C(() => o().slice(j(m), j(g)).map((e, t) => ({
		index: t + j(m),
		item: e
	}))), U = C(() => G(j(m))), W = C(() => j(g) >= o().length ? 0 : j(L) - G(j(g)));
	function G(e) {
		if (!N.length) return e * I;
		if (F[e] !== void 0) return F[e];
		let t = 0;
		for (let n = 0; n < e; n++) t += N[n] || I;
		return t;
	}
	function K(e, t) {
		N[e] !== t && (N[e] = t, !R && !B && (R = !0, requestAnimationFrame(() => {
			R = !1, q();
		})));
	}
	function q() {
		let e = 0, t = 0;
		F = [], b(L, 0);
		for (let n = 0; n < o().length; n++) {
			F[n] = j(L);
			let r = N[n];
			r > 0 ? (e++, t += r, b(L, j(L) + r)) : b(L, j(L) + I);
		}
		if (e > 0 && (I = t / e), j(k) && j(w) > 0) {
			let e = j(_)?.scrollTop || 0, t = J(e), n = Y(t, e, j(w));
			b(m, t, !0), b(g, n, !0);
		}
	}
	function J(e) {
		if (!j(k) || !o().length) return 0;
		if (F.length) {
			let t = 0, n = o().length - 1;
			for (; t < n;) {
				let r = Math.floor((t + n) / 2);
				F[r] + (N[r] || I) > e ? n = r : t = r + 1;
			}
			return Math.max(0, t - c());
		}
		return 0;
	}
	function Y(e, t, n) {
		if (!j(k) || !o().length) return 0;
		let r = t + n;
		for (let t = e; t < o().length; t++) if ((F[t] || t * I) > r) return Math.min(o().length, t + c());
		return o().length;
	}
	function ie() {
		j(k) && !z && (B = !0, clearTimeout(V), V = setTimeout(() => {
			B = !1;
		}, 150), z = !0, requestAnimationFrame(() => {
			z = !1;
			let e = j(_).scrollTop, t = J(e), n = Y(t, e, j(w));
			(j(m) !== t || j(g) !== n) && (b(m, t, !0), b(g, n, !0));
		}));
	}
	function ae(e, t = "smooth") {
		if (!j(k) || e < 0 || e >= o().length) return;
		let n = G(e);
		j(_).scrollTo({
			top: n,
			behavior: t
		});
	}
	D(() => {
		b(k, !0);
	}), x(() => {
		o().length && j(k) && (N = Array(o().length).fill(0), b(L, o().length * I), b(m, 0), b(g, Math.min(o().length, c() * 4), !0));
	}), x(() => {
		if (j(w) > 0 && j(k)) {
			let e = j(_)?.scrollTop || 0, t = J(e), n = Y(t, e, j(w));
			b(m, t, !0), b(g, n, !0);
		}
	}), x(() => {
		l() !== void 0 && j(k) && (ae(l()), l(void 0));
	});
	var X = pe();
	p(X, 1, "svelte-jpynml");
	var Z = O(X);
	p(Z, 1, "svelte-jpynml");
	var oe = O(Z), se = (n) => {
		var r = ue();
		e(() => re(r, `height: ${j(U) ?? ""}px;`)), t(n, r);
	};
	r(oe, (e) => {
		j(U) > 0 && e(se);
	});
	var ce = y(oe, 2);
	E(ce, 17, () => j(H), ({ index: e, item: t }) => e, (i, o) => {
		let s = () => j(o).index, c = () => j(o).item;
		var l = fe();
		p(l, 1, "svelte-jpynml");
		var m = O(l), g = (e) => {
			var n = h(), r = ne(n);
			ee(r, () => a.children, () => ({
				item: c(),
				index: s()
			})), t(e, n);
		}, _ = (n) => {
			var r = de(), i = T(r);
			e(() => u(i, `Item ${s() ?? ""}`)), t(n, r);
		};
		r(m, (e) => {
			a.children ? e(g) : e(_, -1);
		}), f(l), n(l, (e, t) => d?.(e, t), () => ({
			index: s(),
			updateItemHeight: K
		})), t(i, l);
	});
	var le = y(ce, 2), Q = (n) => {
		var r = ue();
		e(() => re(r, `height: ${j(W) ?? ""}px;`)), t(n, r);
	};
	r(le, (e) => {
		j(W) > 0 && e(Q);
	}), f(Z), f(X), S(X, (e) => b(_, e), () => j(_)), s("scroll", X, ie), te(X, "offsetHeight", (e) => b(w, e)), t(i, X), v();
}
// src/modules/notepad/guildTracker/utils.js
async function $() {
	return await ae("fsh_guildActivity") ?? {
		lastUpdate: 0,
		members: {}
	};
}
var he = (e) => V(/* @__PURE__ */ new Date(e * 1e3)), ge = (e) => [
	e[0],
	e[1],
	e[2],
	e[3],
	he(e[4]),
	e[5],
	e[6]
], _e = (e) => ([t, n]) => n.map(ge).map((n) => [
	e,
	t,
	...n
].join(",")), ve = "Last Update,Member,Last Activity,Stam,Level,Max Stam,Date,VL,GXP\n";
function ye(e) {
	let { lastUpdate: t, members: n } = e;
	return `${ve}${B(n).flatMap(_e(he(t))).join("\n")}`;
}
var be = (e) => `${e[0]}${e[1]}${e[2]}${e[3]}${e[4]}${e[5]}`, xe = [
	(e) => e.getFullYear().toString(),
	(e) => e.getMonth() + 1,
	(e) => e.getDate(),
	(e) => e.getHours(),
	(e) => e.getMinutes(),
	(e) => e.getSeconds()
], Se = (e) => (t) => t(e);
function Ce() {
	return be(xe.map(Se(/* @__PURE__ */ new Date())).map(Z));
}
async function we(e, t) {
	let n = await $();
	if (!n.lastUpdate || !n.members) return;
	let r = e(n), i = new Blob([r], { type: t }), a = `${Ce()}_GuildTracker.${t.split("/")[1]}`;
	ie(i, a);
}
async function Te(e) {
	let t = await $(), n = {
		lastUpdate: t.lastUpdate,
		members: H(B(t.members).filter(([t]) => t !== e))
	};
	X(K, n);
}
async function Ee(e) {
	let t = await $(), n = {
		lastUpdate: t.lastUpdate,
		members: H(B(t.members).map(([t, n]) => [t, n.filter((t) => t[4] > e)]))
	};
	X(K, n);
}
var De = (e) => (t) => !e.find((e) => e === t);
async function Oe() {
	let [e, t] = await J([$(), q(Y())]), n = t.map(({ username: e }) => e);
	return G(e.members).filter(De(n)).sort(z);
}
// src/modules/notepad/guildTracker/GuildTracker.svelte
var ke = "", Ae = a("<option> </option>"), je = a("<div class=\"grid-row svelte-1bj4gm2\"><div class=\"svelte-1bj4gm2\"> </div> <div class=\"svelte-1bj4gm2\"> </div> <div class=\"svelte-1bj4gm2\"> </div> <div class=\"svelte-1bj4gm2\"> </div> <div class=\"svelte-1bj4gm2\"> </div> <div class=\"svelte-1bj4gm2\"> </div> <div class=\"svelte-1bj4gm2\"> </div> <div class=\"svelte-1bj4gm2\"> </div> <div class=\"svelte-1bj4gm2\"> </div></div>"), Me = a("<div class=\"grid-row head svelte-1bj4gm2\"><div class=\"svelte-1bj4gm2\">Date</div> <div class=\"svelte-1bj4gm2\">Member <select class=\"svelte-1bj4gm2\"></select></div> <div class=\"svelte-1bj4gm2\">Level</div> <div class=\"svelte-1bj4gm2\">VL</div> <div class=\"svelte-1bj4gm2\">Stam</div> <div class=\"svelte-1bj4gm2\">Max Stam</div> <div class=\"svelte-1bj4gm2\">Stam %</div> <div class=\"svelte-1bj4gm2\">Last Activity (Days)</div> <div class=\"svelte-1bj4gm2\">GXP</div></div> <div class=\"items svelte-1bj4gm2\"><!></div>", 1), Ne = a("<div class=\"fsh-guild-tracker svelte-1bj4gm2\"><!></div>");
function Pe(n, r) {
	P(r, !0);
	let a = A(k({})), s = A(k([])), c = A(""), p = C(() => j(a)?.[j(c)] ?? []), h = (e) => H(B(e).map(([e, t]) => [e, [...t].sort((e, t) => t[4] - e[4])]));
	async function g() {
		let e = await $();
		b(a, h(e.members), !0), b(s, G(j(a)).sort(z), !0), ke ? b(c, ke, !0) : ((e) => {
			var t = m(e, 1);
			b(c, t[0], !0);
		})(j(s));
	}
	function _() {
		L("Guild Tracker", "handleChange"), ke = j(c);
	}
	function x(e) {
		return W(e) ? "#DEF" : U(e) ? "null" : e.toLocaleString();
	}
	var S = Ne(), w = O(S);
	o(w, g, null, (n) => {
		var r = Me(), a = ne(r), o = y(O(a), 2), m = y(O(o));
		E(m, 21, () => j(s), l, (n, r) => {
			var i = Ae(), a = T(i, !0), o = {};
			e(() => {
				u(a, j(r)), o !== (o = j(r)) && (i.value = (i.__value = o) ?? "");
			}), t(n, i);
		}), f(m), d(m), f(o), I(14), f(a);
		var h = y(a, 2);
		me(O(h), {
			get items() {
				return j(p);
			},
			children: (n, r) => {
				let i = () => (r?.()).item;
				var a = je(), o = O(a), s = T(o, !0), l = y(o, 2), d = T(l, !0), p = y(l, 2), m = T(p, !0), h = y(p, 2), g = T(h, !0), _ = y(h, 2), v = T(_, !0), b = y(_, 2), S = T(b, !0), C = y(b, 2), w = T(C, !0), E = y(C, 2), ee = T(E, !0), D = y(E, 2), k = T(D, !0);
				f(a), e((e, t, n, r, a, o, l) => {
					u(s, e), u(d, j(c)), u(m, t), u(g, n), u(v, r), u(S, a), u(w, o), u(ee, i()[0]), u(k, l);
				}, [
					() => V(/* @__PURE__ */ new Date(i()[4] * 1e3)),
					() => x(i()[2]),
					() => x(i()[5]),
					() => x(i()[1]),
					() => x(i()[3]),
					() => Math.floor(i()[1] / i()[3] * 100),
					() => x(i()[6])
				]), t(n, a);
			},
			$$slots: { default: !0 }
		}), f(h), i("change", m, _), F(m, () => j(c), (e) => b(c, e)), t(n, r);
	}), f(S), t(n, S), v();
}
g(["change"]);
// src/modules/notepad/guildTracker/fileImport.js
var Fe = ([e, t]) => t.map((t) => [e, ...t]);
function Ie(e) {
	return B(e?.members ?? {}).flatMap(Fe);
}
function Le(e) {
	let t = ce(e), n = Ie(t);
	return [t?.lastUpdate ?? 0, n];
}
var Re = (e) => e.split(","), ze = (e) => Date.parse(`${e.replace(" ", "T")}Z`) / 1e3, Be = ([, e, ...t]) => [
	e,
	Number(t[0]),
	Number(t[1]),
	Number(t[2]),
	Number(t[3]),
	ze(t[4]),
	Number(t[5]),
	Number(t[6])
];
function Ve(e) {
	let t = e.split("\n").slice(1).map(Re);
	return [ze(t[0][0]), t.map(Be)];
}
function He(e) {
	return e.startsWith("{") ? Le(e) : Ve(e);
}
var Ue = (e) => !e.some(U), We = ([, ...e]) => !e.some(le), Ge = ([, ...e], [, ...t]) => e[4] - t[4], Ke = ([e, ...t]) => [
	e,
	Math.trunc(t[4] / 86400),
	...t
], qe = (e, t) => e.concat(t).filter(Ue).filter(We).sort(Ge).map(Ke), Je = ([e, t]) => `${e}|${t}`, Ye = (e) => e.split("|"), Xe = ([e, t]) => [e, Number(t)], Ze = (e, t) => ([n, r]) => n === e && r === t, Qe = (e) => ([t, n]) => e.find(Ze(t, n)), $e = ([e, , ...t]) => [e, ...t];
function et(e, t) {
	let n = qe(e, t);
	return Q(n.map(Je)).map(Ye).map(Xe).map(Qe(n)).map($e);
}
var tt = ([e]) => e, nt = ([, ...e]) => [...e];
function rt(e) {
	return H(Q(e.map(tt)).map((t) => [t, e.filter(([e]) => e === t).map(nt)]));
}
async function it(e, t) {
	let [n, r] = await J([$(), e.text()]), i = t ? [] : Ie(n), [a, o] = He(r), s = et(i, o);
	X(K, {
		lastUpdate: n.lastUpdate ?? a ?? 0,
		members: rt(s)
	});
}
// src/modules/notepad/guildTracker/Utils.svelte
var at = a("<option class=\"svelte-zcxhfk\"> </option>"), ot = a("<div class=\"svelte-zcxhfk\"><button type=\"button\" class=\"svelte-zcxhfk\">Export JSON</button> <br class=\"svelte-zcxhfk\"/><br class=\"svelte-zcxhfk\"/> <button type=\"button\" class=\"svelte-zcxhfk\">Export CSV</button> <br class=\"svelte-zcxhfk\"/><br class=\"svelte-zcxhfk\"/><br class=\"svelte-zcxhfk\"/> <input accept=\".csv, .json, .txt\" type=\"file\" class=\"svelte-zcxhfk\"/> <button type=\"button\" class=\"svelte-zcxhfk\">Import</button> <label class=\"svelte-zcxhfk\"><input type=\"checkbox\" class=\"svelte-zcxhfk\"/> Overwrite</label> (Warning: This can take a while on large files)<br class=\"svelte-zcxhfk\"/><br class=\"svelte-zcxhfk\"/><br class=\"svelte-zcxhfk\"/> <button type=\"button\" class=\"svelte-zcxhfk\">Purge</button> data before <input type=\"date\" class=\"svelte-zcxhfk\"/><br class=\"svelte-zcxhfk\"/><br class=\"svelte-zcxhfk\"/> <button type=\"button\" class=\"svelte-zcxhfk\">Purge</button> username <select class=\"svelte-zcxhfk\"></select></div>");
function st(n, r) {
	P(r, !0);
	let a = A(0), o = A(0), s = A(""), c = A(k([])), p = A(""), h = A(1), g = C(() => j(s) && Date.parse(j(s)) / 1e3);
	function x() {
		L("Utils", "exportJson"), we(se, "application/json");
	}
	function ee() {
		L("Utils", "exportCsv"), we(ye, "text/csv");
	}
	function D() {
		L("Utils", "importFile", j(o));
		let [e] = j(a).files;
		it(e, j(o));
	}
	function te() {
		L("Utils", "importButton"), oe(j(a));
	}
	function M() {
		L("Utils", "datePurge"), b(s, ""), Ee(j(g));
	}
	async function ne() {
		b(c, await Oe(), !0), j(c).length && (b(h, 0), ((e) => {
			var t = m(e, 1);
			b(p, t[0], !0);
		})(j(c)));
	}
	async function re() {
		L("Utils", "userPurge"), b(h, 1), await Te(j(p)), b(c, j(c).filter((e) => e !== j(p)), !0), j(c).length && (b(h, 0), ((e) => {
			var t = m(e, 1);
			b(p, t[0], !0);
		})(j(c)));
	}
	ne();
	var R = ot(), z = O(R), B = y(z, 5), V = y(B, 6);
	S(V, (e) => b(a, e), () => j(a));
	var H = y(V, 2), U = y(H, 2), W = O(U);
	N(W), I(), f(U);
	var G = y(U, 6), K = y(G, 2);
	N(K);
	var q = y(K, 4), J = y(q, 2);
	E(J, 21, () => j(c), l, (n, r) => {
		var i = at(), a = T(i, !0), o = {};
		e(() => {
			u(a, j(r)), o !== (o = j(r)) && (i.value = (i.__value = o) ?? "");
		}), t(n, i);
	}), f(J), d(J), f(R), e(() => {
		G.disabled = !j(s), q.disabled = j(h), J.disabled = j(h);
	}), i("click", z, x), i("click", B, ee), i("change", V, D), i("click", H, te), i("change", W, () => {
		L("Utils", "overwriteToggle");
	}), w(W, () => j(o), (e) => b(o, e)), i("click", G, M), i("change", K, () => {
		L("Utils", "purgeDateChange");
	}), _(K, () => j(s), (e) => b(s, e)), i("click", q, re), i("change", J, () => {
		L("Utils", "handleChange");
	}), F(J, () => j(p), (e) => b(p, e)), t(n, R), v();
}
g(["click", "change"]);
// src/modules/notepad/guildTracker/GuildTrackerModal.svelte
function ct(e, t) {
	P(t, !0);
	let n = M(t, "visible", 15, !0);
	function r() {
		L("Guild Tracker", "close"), n(!1);
	}
	let i = [{
		component: Pe,
		label: "Guild Tracker"
	}, {
		component: st,
		label: "Import/Export"
	}];
	R(e, {
		close: r,
		get tabs() {
			return i;
		},
		get visible() {
			return n();
		}
	}), v();
}
// src/modules/notepad/guildTracker/mountGuildTracker.svelte.js
var lt = k({ visible: !0 }), ut = 0;
function dt() {
	ut ? lt.visible = !0 : ut = c(ct, {
		props: lt,
		target: document.body
	});
}
export { dt as default };

//# sourceMappingURL=mountGuildTracker.svelte-Bzus0Atr.js.map