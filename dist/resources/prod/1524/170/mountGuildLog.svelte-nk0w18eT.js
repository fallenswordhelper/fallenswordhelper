import { $ as e, B as t, E as n, F as r, G as i, H as a, I as o, K as s, L as c, M as l, N as u, R as d, St as f, T as p, U as m, V as h, W as g, Y as _, _ as v, _t as y, at as b, dt as x, et as S, f as ee, gt as C, h as w, it as te, j as T, k as E, n as ne, nt as D, ot as O, p as k, pt as A, q as j, r as M, rt as N, v as P, vt as re, w as F, xt as I, y as L, yt as ie } from "./disclose-version-VpsR00ry.js";
import { t as R } from "./indexAjaxDoc-BLNvX20q.js";
import { t as z } from "./guild-DiCSeQjA.js";
import { t as B } from "./getText-BSwwOoYz.js";
import { t as ae } from "./getTextTrim-HQSCI6A3.js";
import { t as V } from "./playerIdFromAnchor-IUb5b0JN.js";
import { t as oe } from "./querySelector-BqTxtTyp.js";
import { t as H } from "./querySelectorArray-DpCExRwK.js";
import { t as se } from "./regExpExec-BC8iIfmU.js";
import { t as U } from "./regExpFirstCapture-C6YGwScK.js";
import { At as W, Nt as G, at as ce, it as K, p as le, rt as ue } from "./constants-U9rLdBPe.js";
import { r as q, t as J } from "./pubsub-CPDd_JOB.js";
import { t as Y } from "./getValue-BptaB3YA.js";
import { t as X } from "./parseDateAsTimestamp-CzH3MU4G.js";
import { t as Z } from "./_dataAccess-B1JXdQ9J.js";
import { t as de } from "./sendEvent-DH5ZvYwi.js";
import { t as Q } from "./navigateTo-CqfAPPm8.js";
import { t as fe } from "./ModalTitled-Cp8iG1H6.js";
import { t as pe } from "./setValue-CM63wyqh.js";
import { t as $ } from "./LinkBtn-D6jijlSz.js";
import { t as me } from "./LinkBtnBracketed-maQKcmxO.js";
import { n as he, r as ge } from "./idb-CP8fwoOD.js";
import { t as _e } from "./formatUtcTimestamp-kqDInRAL.js";
import { t as ve } from "./numberIsNaN-CUzBEpyj.js";
import { t as ye } from "./openQuickBuffById-B0n-Bt1M.js";
import { t as be } from "./playerId-l1HJJFYQ.js";
import { t as xe } from "./getCombat-DYkHFPsQ.js";
import { t as Se } from "./system-BuxcID9h.js";
import { t as Ce } from "./isArray-PYVr_yCW.js";
import { t as we } from "./isString-BFbtd1lV.js";
import { t as Te } from "./partial-Dx0l5SL8.js";
// src/modules/common/VirtualScrollFiltered.svelte
var Ee = a("<div> </div>"), De = a("<virtual-scroll-item><!></virtual-scroll-item>"), Oe = a("<virtual-scroll-viewport><virtual-scroll-content><virtual-scroll-items></virtual-scroll-items></virtual-scroll-content></virtual-scroll-viewport>");
function ke(i, a) {
	re(a, !0);
	let o = M(a, "items", 19, () => []), c = M(a, "filter", 3, () => !0), l = M(a, "filterKey", 3, 0), u = M(a, "debounceMs", 3, 150), m = M(a, "overscan", 3, 5), g = M(a, "estimatedHeight", 3, 50), v = /* @__PURE__ */ new Map(), b = A(void 0), w = A(0), P = A(!1), I = A(0), L = A(0), ie = A(0), R = A(O([])), z = A(O([])), B = null, ae = !1;
	S(() => {
		let e = o(), t = c();
		return l(), clearTimeout(B), B = setTimeout(() => {
			x(z, e.filter(t), !0);
		}, u()), () => clearTimeout(B);
	});
	let V = C(() => j(z).slice(j(I), j(L)).map((e, t) => ({
		index: t + j(I),
		item: e,
		key: a.getKey(e)
	}))), oe = C(() => j(I) > 0 && j(R)[j(I)] || 0);
	function H(e, { key: t, updateHeightFn: n }) {
		let r = e.offsetHeight;
		r > 0 && n(t, r);
	}
	function se(e, t) {
		v.has(e) || (v.set(e, t), q || W());
	}
	function U() {
		if (v.size === 0) return g();
		let e = 0;
		for (let t of v.values()) e += t;
		return e / v.size;
	}
	function W() {
		ae || (ae = !0, requestAnimationFrame(() => {
			ae = !1, G();
		}));
	}
	function G() {
		_(() => {
			let e = j(z);
			if (!e.length) {
				x(R, [], !0), x(ie, 0);
				return;
			}
			let t = U(), n = [], r = 0;
			for (let i = 0; i < e.length; i++) {
				n[i] = r;
				let o = a.getKey(e[i]), s = v.get(o) || t;
				r += s;
			}
			x(R, n, !0), x(ie, r, !0);
		});
	}
	function ce(e) {
		let t = U();
		if (e < 0 || e >= j(z).length) return t;
		let n = a.getKey(j(z)[e]);
		return v.get(n) || t;
	}
	function K(e) {
		if (!j(z).length || !j(R).length) return 0;
		let t = 0, n = j(z).length - 1;
		for (; t < n;) {
			let r = Math.floor((t + n) / 2);
			j(R)[r] + ce(r) > e ? n = r : t = r + 1;
		}
		return Math.max(0, t - m());
	}
	function le(e, t) {
		if (!j(z).length) return 0;
		let n = t + j(w);
		for (let t = e; t < j(z).length; t++) if ((j(R)[t] || 0) > n) return Math.min(j(z).length, t + m());
		return j(z).length;
	}
	function ue(e) {
		let t = K(e), n = le(t, e);
		(j(I) !== t || j(L) !== n) && (x(I, t, !0), x(L, n, !0));
	}
	let q = !1, J;
	function Y() {
		j(P) && (q = !0, clearTimeout(J), J = setTimeout(() => {
			q = !1;
		}, 150), ue(j(b).scrollTop));
	}
	ne(() => {
		x(P, !0);
	}), S(() => {
		let e = j(z).length;
		j(P) && (G(), j(b) && (j(b).scrollTop = 0), x(I, 0), x(L, Math.min(e, m() * 4), !0));
	}), S(() => {
		j(w) > 0 && j(P) && j(z).length > 0 && _(() => {
			ue(j(b)?.scrollTop || 0);
		});
	});
	var X = Oe();
	p(X, 1, "svelte-ykr0pq");
	var Z = D(X);
	p(Z, 1, "svelte-ykr0pq");
	var de = D(Z);
	p(de, 1, "svelte-ykr0pq"), T(de, 21, () => j(V), ({ index: e, item: t, key: n }) => n, (i, o) => {
		let s = () => j(o).index, c = () => j(o).item, l = () => j(o).key;
		var u = De();
		p(u, 1, "svelte-ykr0pq");
		var m = D(u), g = (e) => {
			var n = h(), r = N(n);
			E(r, () => a.children, () => ({
				item: c(),
				index: s()
			})), t(e, n);
		}, _ = (n) => {
			var r = Ee(), i = te(r);
			e(() => d(i, `Item ${s() ?? ""}`)), t(n, r);
		};
		r(m, (e) => {
			a.children ? e(g) : e(_, -1);
		}), f(u), n(u, (e, t) => H?.(e, t), () => ({
			key: l(),
			updateHeightFn: se
		})), t(i, u);
	}), f(de), f(Z), f(X), ee(X, (e) => x(b, e), () => j(b)), e(() => {
		F(Z, `height: ${j(ie) ?? ""}px;`), F(de, `transform: translateY(${j(oe) ?? ""}px);`);
	}), s("scroll", X, Y), k(X, "offsetHeight", (e) => x(w, e)), t(i, X), y();
}
// src/modules/app/guild/log.js
function Ae(e, t, n) {
	return z({
		subcmd: "log",
		log_id: e,
		latest: t,
		limit: n
	});
}
// src/modules/_dataAccess/daGuildLog.js
var je = 3, Me = 0, Ne = 0;
function Pe() {
	J("guildLog-progress", "Server Error.");
}
function Fe(e) {
	return R({
		cmd: "guild",
		subcmd: "log",
		page: e
	});
}
function Ie(e) {
	let t = oe("input[name=\"page\"]", e), n = Number(t.value);
	J("guildLog-progress", `page ${n}`);
	let [r] = se(/\d+/, B(t.parentNode));
	return n >= Math.min(Number(r), je);
}
async function Le(e = 1, t = []) {
	let n = await Fe(e);
	if (!n) return Pe();
	let r = t.concat(n);
	return Ie(n) ? r : Le(e + 1, r);
}
var Re = ({ cells: e }) => e.length === 3, ze = (e, t) => (Me = t > Ne ? Me + 1 : 0, Ne = t, `<link=a${Me}></link>`);
function Be([e]) {
	let t = V(e);
	if (t) return {
		data: {
			id: t,
			name: U(/>(?=([^<]+))\1</, e)
		},
		type: 0
	};
	let n = U(K, e);
	return n ? {
		data: {
			id: n,
			name: U(/>(?=([^<]+))\1</, e)
		},
		type: 1
	} : {};
}
function Ve([e, t, n, r]) {
	return {
		msg: {
			before: t,
			combat: n,
			text: r.replace(/<a.+?a>/g, ze),
			attachments: (n && [{
				data: Number(n),
				type: 11
			}]) ?? [...r.matchAll(/<a.+?a>/g)].map(Be)
		},
		time: X(ae(e.cells[1])) / 1e3,
		...n && { type: 17 }
	};
}
function He(e) {
	return H(".width_full tr", e).slice(1).filter(Re).map((e) => [e, e.cells[2].innerHTML]).map(([e, t]) => [
		e,
		t,
		U(/;combat_id=(\d+)/, t)
	]).map(([e, t, n]) => [
		e,
		t,
		n,
		t.split("&nbsp;&nbsp;[")[0]
	]).map(Ve);
}
async function Ue() {
	return (await Le()).flatMap(He);
}
async function We(e = -1, t = 1, n = []) {
	let r = 1e3, i = await Ae(e, t, r);
	if (!i?.s) return Pe();
	J("guildLog-progress");
	let a = n.concat(i.r.logs);
	return i.r.logs.length !== r || a.length >= r * je ? a : We(i.r.logs[0].id, 0, a);
}
function Ge() {
	return je = Number(Y("newGuildLogHistoryPages")), Z(We, Ue);
}
// src/modules/notepad/guildLog/FilterHeader.svelte
var Ke = a("<div class=\"filter-header svelte-1onji9i\"><div class=\"filters svelte-1onji9i\"><div class=\"front svelte-1onji9i\"><span>Filters:</span></div> <div><label>Potions: <input type=\"checkbox\"/></label></div> <div><label>Store/Recalls: <input type=\"checkbox\"/></label></div> <div><label>Relics: <input type=\"checkbox\"/></label></div> <div><label>Mercenaries: <input type=\"checkbox\"/></label></div> <div><label>Group Combats: <input type=\"checkbox\"/></label></div> <div><!></div> <div><label>Donations: <input type=\"checkbox\"/></label></div> <div><label>Rankings: <input type=\"checkbox\"/></label></div> <div><label>GvGs: <input type=\"checkbox\"/></label></div> <div><label>Tag/UnTags: <input type=\"checkbox\"/></label></div> <div><label>Titans: <input type=\"checkbox\"/></label></div> <div><label>Other: <input type=\"checkbox\"/></label></div></div> <div class=\"button-row svelte-1onji9i\"><div></div> <div class=\"buttons svelte-1onji9i\"><div><!></div> <div><!></div> <div><!></div></div> <div class=\"search-box svelte-1onji9i\"><label>Search: <span class=\"search-wrapper svelte-1onji9i\"><input type=\"text\" class=\"svelte-1onji9i\"/> <svelte-css-wrapper style=\"display: contents\"><!></svelte-css-wrapper></span></label></div></div></div>");
function qe(e, n) {
	re(n, !0);
	let r = M(n, "checks", 31, () => O(Array(11).fill(!0))), a = M(n, "searchValue", 15, "");
	function o() {
		ge("fsh_LogChecks", ie(r()));
	}
	function s() {
		o(), n.cbChange();
	}
	function c(e) {
		r(r().map(() => e)), o();
	}
	function l() {
		c(!0), n.selectAll();
	}
	function d() {
		c(!1), n.selectNone();
	}
	async function p() {
		r(await he("fsh_LogChecks") ?? Array(11).fill(!0));
	}
	p();
	var h = Ke(), g = D(h), _ = b(D(g), 2), x = D(_), S = b(D(x));
	P(S), S.value = S.__value = "1", f(x), f(_);
	var ee = b(_, 2), te = D(ee), T = b(D(te));
	P(T), T.value = T.__value = "2", f(te), f(ee);
	var E = b(ee, 2), ne = D(E), k = b(D(ne));
	P(k), k.value = k.__value = "4", f(ne), f(E);
	var A = b(E, 2), N = D(A), F = b(D(N));
	P(F), F.value = F.__value = "5", f(N), f(A);
	var L = b(A, 2), R = D(L), z = b(D(R));
	P(z), z.value = z.__value = "6", f(R), f(L);
	var B = b(L, 2), ae = D(B);
	$(ae, {
		get onclick() {
			return n.oldGuildLog;
		},
		children: (e, n) => {
			I();
			var r = m("Old Guild Log");
			t(e, r);
		},
		$$slots: { default: !0 }
	}), f(B);
	var V = b(B, 2), oe = D(V), H = b(D(oe));
	P(H), H.value = H.__value = "7", f(oe), f(V);
	var se = b(V, 2), U = D(se), W = b(D(U));
	P(W), W.value = W.__value = "8", f(U), f(se);
	var G = b(se, 2), ce = D(G), K = b(D(ce));
	P(K), K.value = K.__value = "9", f(ce), f(G);
	var le = b(G, 2), ue = D(le), q = b(D(ue));
	P(q), q.value = q.__value = "3", f(ue), f(le);
	var J = b(le, 2), Y = D(J), X = b(D(Y));
	P(X), X.value = X.__value = "10", f(Y), f(J);
	var Z = b(J, 2), de = D(Z), Q = b(D(de));
	P(Q), Q.value = Q.__value = "0", f(de), f(Z), f(g);
	var fe = b(g, 2), pe = b(D(fe), 2), _e = D(pe), ve = D(_e);
	me(ve, {
		onclick: l,
		children: (e, n) => {
			I();
			var r = m("Select All");
			t(e, r);
		},
		$$slots: { default: !0 }
	}), f(_e);
	var ye = b(_e, 2), be = D(ye);
	me(be, {
		onclick: d,
		children: (e, n) => {
			I();
			var r = m("Select None");
			t(e, r);
		},
		$$slots: { default: !0 }
	}), f(ye);
	var xe = b(ye, 2), Se = D(xe);
	me(Se, {
		get onclick() {
			return n.refresh;
		},
		children: (e, n) => {
			I();
			var r = m("Refresh");
			t(e, r);
		},
		$$slots: { default: !0 }
	}), f(xe), f(pe);
	var Ce = b(pe, 2), we = D(Ce), Te = b(D(we)), Ee = D(Te);
	P(Ee);
	var De = b(Ee, 2);
	{
		let e = C(() => !a());
		u(De, () => ({ "--button-deco": "none" })), $(De.lastChild, {
			get disabled() {
				return j(e);
			},
			get onclick() {
				return n.clearSearch;
			},
			children: (e, n) => {
				I();
				var r = m("×");
				t(e, r);
			},
			$$slots: { default: !0 }
		}), f(De);
	}
	f(Te), f(we), f(Ce), f(fe), f(h), i("change", S, s), w(S, () => r()[1], (e) => r(r()[1] = e, !0)), i("change", T, s), w(T, () => r()[2], (e) => r(r()[2] = e, !0)), i("change", k, s), w(k, () => r()[4], (e) => r(r()[4] = e, !0)), i("change", F, s), w(F, () => r()[5], (e) => r(r()[5] = e, !0)), i("change", z, s), w(z, () => r()[6], (e) => r(r()[6] = e, !0)), i("change", H, s), w(H, () => r()[7], (e) => r(r()[7] = e, !0)), i("change", W, s), w(W, () => r()[8], (e) => r(r()[8] = e, !0)), i("change", K, s), w(K, () => r()[9], (e) => r(r()[9] = e, !0)), i("change", q, s), w(q, () => r()[3], (e) => r(r()[3] = e, !0)), i("change", X, s), w(X, () => r()[10], (e) => r(r()[10] = e, !0)), i("change", Q, s), w(Q, () => r()[0], (e) => r(r()[0] = e, !0)), v(Ee, a), t(e, h), y();
}
g(["change"]);
// src/modules/app/guild/recruit/recruit.js
function Je(e) {
	return z({
		subcmd: "recruit",
		...e
	});
}
// src/modules/app/guild/recruit/view.js
function Ye() {
	return Je({ subcmd2: "view" });
}
// src/modules/notepad/guildLog/LogItem.svelte
var Xe = a("<i class=\"fas fa-envelope\" aria-hidden=\"true\"></i>"), Ze = a("<a class=\"svelte-87xocm\"> </a>"), Qe = a("[ <a class=\"svelte-87xocm\"><img class=\"svelte-87xocm\"/> </a> ]", 1), $e = a("<!> <!>", 1), et = a("<span class=\"action-buttons svelte-87xocm\">[ <!> | <!> ]</span>"), tt = a("<div class=\"rel svelte-87xocm\"> </div>"), nt = a("<div class=\"rel svelte-87xocm\"><span class=\"fshSpinner recruit-spinner svelte-87xocm\"></span></div>"), rt = a("<!> <span class=\"action-buttons svelte-87xocm\">[ <!> | <!> | <!> | <!> ]</span>", 1), it = a("<span class=\"action-buttons svelte-87xocm\">[ <!> ]</span>"), at = a("<div><a class=\"svelte-87xocm\"> </a>'s group looted an item</div>"), ot = a("<div><div><!></div> <div><!></div> <div><!> <!> <!> <!></div></div>");
function st(n, i) {
	re(i, !0);
	let a = M(i, "groupCombatItems", 3, null), s = M(i, "hideNonPlayerGuildLogMessages", 3, null), c = M(i, "logEntry", 3, null), u = A(O(Promise.resolve())), g = A("waiting");
	function _(e) {
		de("Guild Log", e);
	}
	let v = (e) => e;
	function S(e) {
		let t = e.msg.attachments?.filter((e) => e.type === 0);
		return t?.length && !t.filter(({ data: { id: e } }) => e === be()).length;
	}
	async function ee(e, t) {
		_(t), x(u, Ye(), !0);
		let n = await j(u);
		if (n?.s && Ce(n?.r)) {
			let r = n.r.find(({ player: { id: t } }) => t === e.id);
			r?.id ? Q(`${ce}recruit&subcmd2=${t}&id=${r.id}`) : x(g, "gone");
		} else x(g, "error");
	}
	function w(e) {
		_("buff"), ye(e.id);
	}
	function E(e) {
		_("combat"), Q(`${le}combat&subcmd=view&combat_id=${e}`);
	}
	function ne(e) {
		_("reply"), window.openQuickMsgDialog(e.name);
	}
	function k(e) {
		_("send"), Q(`${G}${e.name}`);
	}
	function P(e) {
		_("trade"), Q(`${W}${e.name}`);
	}
	var F = ot();
	let ie;
	var R = D(F);
	let z;
	var B = D(R), ae = (e) => {
		var n = Xe();
		t(e, n);
	};
	r(B, (e) => {
		c().time && e(ae);
	}), f(R);
	var V = b(R, 2);
	let oe;
	var H = D(V), se = (n) => {
		var r = m();
		e((e) => d(r, e), [() => _e(c().time)]), t(n, r);
	};
	r(H, (e) => {
		c().time && e(se);
	}), f(V);
	var U = b(V, 2);
	let K;
	var ue = D(U);
	T(ue, 17, () => c().msg.text.split(/<link=a(\d)><\/link>/).filter(v), l, (n, i) => {
		var a = h(), o = N(a), s = (n) => {
			var a = $e(), o = N(a), s = (n) => {
				var r = Ze(), a = te(r, !0);
				e(() => {
					L(r, "href", `index.php?cmd=profile&player_id=${c().msg.attachments[j(i)].data.id ?? ""}`), d(a, c().msg.attachments[j(i)].data.name);
				}), t(n, r);
			};
			r(o, (e) => {
				c().msg.attachments[j(i)].type === 0 && e(s);
			});
			var l = b(o, 2), u = (n) => {
				var r = Qe(), a = b(N(r)), o = D(a), s = b(o, 1, !0);
				f(a), I(), e(() => {
					L(a, "href", `index.php?cmd=guild&subcmd=view&guild_id=${c().msg.attachments[j(i)].data.id ?? ""}`), L(o, "src", `${Se ?? ""}guilds/${c().msg.attachments[j(i)].data.id ?? ""}_mini.png`), L(o, "alt", c().msg.attachments[j(i)].data.name), d(s, c().msg.attachments[j(i)].data.name);
				}), t(n, r);
			};
			r(l, (e) => {
				c().msg.attachments[j(i)].type === 1 && e(u);
			}), t(n, a);
		}, l = C(() => j(i).length === 1 && !ve(Number(j(i)))), u = (n) => {
			var r = m();
			e(() => d(r, j(i))), t(n, r);
		};
		r(o, (e) => {
			j(l) ? e(s) : e(u, -1);
		}), t(n, a);
	});
	var q = b(ue, 2);
	T(q, 17, () => c().msg.attachments && c().msg.attachments.filter(({ type: e }) => e === 0), l, (n, i) => {
		let a = () => j(i).data;
		var s = rt(), l = N(s), p = (n) => {
			var i = h(), s = N(i);
			o(s, () => j(u), (e) => {
				var n = nt();
				t(e, n);
			}, (n) => {
				var i = h(), o = N(i), s = (e) => {
					var n = et(), r = b(D(n));
					$(r, {
						onclick: () => ee(a(), "acceptjoin"),
						children: (e, n) => {
							I();
							var r = m("Accept");
							t(e, r);
						},
						$$slots: { default: !0 }
					});
					var i = b(r, 2);
					$(i, {
						onclick: () => ee(a(), "denyjoin"),
						children: (e, n) => {
							I();
							var r = m("Deny");
							t(e, r);
						},
						$$slots: { default: !0 }
					}), I(), f(n), t(e, n);
				}, c = (n) => {
					var r = tt(), i = te(r, !0);
					e(() => d(i, j(g))), t(n, r);
				};
				r(o, (e) => {
					j(g) === "waiting" ? e(s) : e(c, -1);
				}), t(n, i);
			}), t(n, i);
		};
		r(l, (e) => {
			c().type === 21 && e(p);
		});
		var _ = b(l, 2), v = b(D(_));
		$(v, {
			onclick: () => ne(a()),
			children: (e, n) => {
				I();
				var r = m("Reply");
				t(e, r);
			},
			$$slots: { default: !0 }
		});
		var y = b(v, 2);
		$(y, {
			onclick: () => w(a()),
			children: (e, n) => {
				I();
				var r = m("Buff");
				t(e, r);
			},
			$$slots: { default: !0 }
		});
		var x = b(y, 2);
		$(x, {
			onclick: () => k(a()),
			children: (e, n) => {
				I();
				var r = m("Send");
				t(e, r);
			},
			$$slots: { default: !0 }
		});
		var S = b(x, 2);
		$(S, {
			onclick: () => P(a()),
			children: (e, n) => {
				I();
				var r = m("Trade");
				t(e, r);
			},
			$$slots: { default: !0 }
		}), I(), f(_), t(n, s);
	});
	var J = b(q, 2);
	T(J, 17, () => c().msg.attachments && c().msg.attachments.filter(({ type: e }) => e === 11), l, (e, n) => {
		let r = () => j(n).data;
		var i = it(), a = b(D(i));
		$(a, {
			onclick: () => E(r()),
			children: (e, n) => {
				I();
				var r = m("View Combat");
				t(e, r);
			},
			$$slots: { default: !0 }
		}), I(), f(i), t(e, i);
	});
	var Y = b(J, 2), X = (n) => {
		var i = h(), a = N(i);
		o(a, () => xe(c().time, c().msg.attachments[0].data), null, (n, i) => {
			var a = h(), o = N(a), s = (n) => {
				var r = at(), a = D(r), o = te(a, !0);
				I(), f(r), e(() => {
					L(a, "href", `index.php?cmd=profile&player_id=${j(i).r.combat.attacker.group.players[0].id ?? ""}`), d(o, j(i).r.combat.attacker.group.players[0].name);
				}), t(n, r);
			};
			r(o, (e) => {
				j(i)?.r?.combat?.items?.[0] && e(s);
			}), t(n, a);
		}), t(n, i);
	}, Z = C(() => c().type === 17 && a() && c().msg.text.includes("victorious"));
	r(Y, (e) => {
		j(Z) && e(X);
	}), f(U), f(F), e((e) => {
		ie = p(F, 1, "row-container svelte-87xocm", null, ie, {
			"not-self": e,
			separator: c().index
		}), z = p(R, 1, "svelte-87xocm", null, z, {
			old: c().old,
			new: c().new
		}), oe = p(V, 1, "svelte-87xocm", null, oe, {
			old: c().old,
			new: c().new
		}), K = p(U, 1, "svelte-87xocm", null, K, {
			old: c().old,
			new: c().new
		});
	}, [() => s() && S(c())]), t(n, F), y();
}
// src/modules/notepad/guildLog/profiler.js
var ct = [
	[],
	["(Potion)"],
	[
		"recalled the item",
		"took the item",
		"auto-returned the",
		"stored the item"
	],
	[
		"has added flags to",
		"has removed flags to",
		"has added tags to",
		"has removed some tags from"
	],
	[
		"relic. This relic now has an empower level of",
		"relic. The relic empower level has been reset to zero.",
		"failed to capture the relic",
		"captured the relic",
		"captured your relic",
		"has captured the undefended relic",
		"attempted to capture your relic",
		/ empowered the .+ relic/,
		/ removed the empowerment from the .+ relic/
	],
	["disbanded a mercenary.", "hired the mercenary"],
	["has disbanded one of their groups", /A group from your guild was (.*) in combat./],
	[/deposited [,0-9]+ gold into the guild bank/, /deposited [,0-9]+ Fallen Sword Points into the guild./],
	[
		"has added a new rank entitled",
		"has deleted the rank",
		"has requested to join the guild",
		"has invited the player",
		"has officially joined the guild",
		"has been kicked from the guild by",
		"has left the guild",
		"has been assigned the rank",
		"has added/updated a rank entitled",
		"has been stripped of their rank by",
		/has revoked .+'s invite to the guild/,
		"has been rejected from joining the guild"
	],
	[
		/resulted in .* with a final score of/,
		"resulted in a draw. Your GvG rating ",
		"has just initiated a conflict with",
		"has initiated a conflict with your guild",
		"is participating in the conflict against"
	],
	[
		"Titan Reward item",
		"from your guild's contribution to the defeat of the titan",
		"7 day cooldown has been activated on your guild for this titan"
	]
];
function lt(e, t) {
	return we(t) ? e.includes(t) : t.test(e);
}
function ut(e, t) {
	return t.some(Te(lt, e));
}
function dt(e) {
	let t = ct.findIndex(Te(ut, e));
	return t === -1 ? 0 : t;
}
// src/modules/notepad/guildLog/GuildLog.svelte
var ft = a("<span class=\"white svelte-ertdo2\">(Guild Log messages not involving self are dimmed!)</span>"), pt = a("<div class=\"vs svelte-ertdo2\"><!></div>"), mt = a(" <br/>", 1), ht = a("<div class=\"fsh-guild-log svelte-ertdo2\"><!> <div class=\"row-container svelte-ertdo2\"><div class=\"innerColumnHeader svelte-ertdo2\">&nbsp;</div> <div class=\"innerColumnHeader svelte-ertdo2\">Date</div> <div class=\"innerColumnHeader svelte-ertdo2\">Message <!></div></div> <!></div>");
function gt(n, i) {
	re(i, !0);
	let a = M(i, "visible", 15, !0), s = A(O(Array(11).fill(!0))), c = A(null), u = A(null), p = A(O([])), g = A(O(Promise.resolve())), _ = A(O([])), v = A(""), ee = C(() => {
		let e = j(s), t = j(v).toLowerCase();
		return (n) => e[n.fshType] ? t === "" || n.searchable.includes(t) : !1;
	}), w = C(() => j(s).join(",") + "|" + j(v)), te = (e) => e.id, E = 0, ne = 0, k = null, P = null, F = null, L = ({ msg: e }) => e.text.replace(/<link=a(\d)><\/link>/g, (t, n) => e.attachments[n].data.name), ie = (e) => ({
		...e,
		id: ne++,
		fshType: dt(e.msg.text),
		new: k && e.time > P,
		old: k && (F - e.time) / 60 > 20 && e.time <= P,
		searchable: L(e).toLowerCase()
	}), R = (e, t) => t.time - e.time;
	function z(e) {
		de("Guild Log", e);
	}
	function B() {
		z("close"), a(!1);
	}
	function ae() {
		z("cbChange");
	}
	function V() {
		z("selectAll");
	}
	function oe() {
		z("selectNone");
	}
	function H() {
		z("oldGuildLog"), Q(ue);
	}
	function se() {
		z("clearSearch"), x(v, "");
	}
	function U() {
		x(_, ["Loading..."], !0), x(p, [], !0), ne = 0, F = (/* @__PURE__ */ new Date()).setUTCSeconds(0, 0) / 1e3, P = Y("lastModalGuildLogCheck") ?? F, pe("lastModalGuildLogCheck", F);
	}
	function W() {
		k = Y("enableLogColoring"), x(c, Y("groupCombatItems"), !0), x(u, Y("hideNonPlayerGuildLogMessages"), !0);
	}
	function G(e) {
		x(_, j(_).concat(e), !0);
	}
	function ce(e) {
		e ? G(e) : (E += 1, G(`chunk ${E}`));
	}
	function K() {
		E = 0, q("guildLog-progress", ce);
	}
	async function le() {
		U(), W(), K();
		let e = await Ge();
		e && x(p, e.toSorted(R).map(ie), !0);
	}
	function J() {
		x(g, le(), !0);
	}
	S(() => {
		a() && J();
	}), fe(n, {
		close: B,
		get visible() {
			return a();
		},
		title: (e) => {
			I();
			var n = m("Guild Log");
			t(e, n);
		},
		children: (n, i) => {
			var a = ht(), y = D(a);
			qe(y, {
				cbChange: ae,
				clearSearch: se,
				oldGuildLog: H,
				refresh: J,
				selectAll: V,
				selectNone: oe,
				get checks() {
					return j(s);
				},
				set checks(e) {
					x(s, e, !0);
				},
				get searchValue() {
					return j(v);
				},
				set searchValue(e) {
					x(v, e, !0);
				}
			});
			var S = b(y, 2), C = b(D(S), 4), E = b(D(C)), ne = (e) => {
				var n = ft();
				t(e, n);
			};
			r(E, (e) => {
				j(u) && e(ne);
			}), f(C), f(S);
			var O = b(S, 2);
			o(O, () => j(g), (n) => {
				var r = h(), i = N(r);
				T(i, 17, () => j(_), l, (n, r) => {
					I();
					var i = mt(), a = N(i);
					I(), e(() => d(a, `${j(r) ?? ""} `)), t(n, i);
				}), t(n, r);
			}, (e) => {
				var n = pt();
				ke(D(n), {
					get items() {
						return j(p);
					},
					get filter() {
						return j(ee);
					},
					get filterKey() {
						return j(w);
					},
					getKey: te,
					debounceMs: 50,
					overscan: 20,
					estimatedHeight: 22,
					children: (e, t) => {
						let n = () => (t?.()).item;
						st(e, {
							get groupCombatItems() {
								return j(c);
							},
							get hideNonPlayerGuildLogMessages() {
								return j(u);
							},
							get logEntry() {
								return n();
							}
						});
					},
					$$slots: { default: !0 }
				}), f(n), t(e, n);
			}, (n, r) => {
				var i = m();
				e(() => d(i, j(r))), t(n, i);
			}), f(a), t(n, a);
		},
		$$slots: {
			title: !0,
			default: !0
		}
	}), y();
}
// src/modules/notepad/guildLog/mountGuildLog.svelte.js
var _t = O({ visible: !0 }), vt = 0;
function yt() {
	vt ? _t.visible = !0 : vt = c(gt, {
		props: _t,
		target: document.body
	});
}
export { yt as default };

//# sourceMappingURL=mountGuildLog.svelte-nk0w18eT.js.map