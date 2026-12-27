import { B as a, Ct as h, E as ia, F as r, G as i, H as e, I as o, K as s, L, M, N as ee, R, St as d, T, U, V, W as t, Y, _, at as N, bt as te, et as F, f, ft as x, h as S, it as C, j, k as ne, mt as b, n as E, ot as D, p as re, q as O, r as k, rt as A, st as P, tt as l, v, vt as ie, w, y, yt as ae } from "./disclose-version-DPjHecZT.js";
import { t as I } from "./indexAjaxDoc-NX5PympK.js";
import { t as c } from "./guild-xgIbQHNI.js";
import { t as u } from "./getText-BSwwOoYz.js";
import { t as z } from "./getTextTrim-CdcfNgkx.js";
import { t as B } from "./playerIdFromAnchor-DuJho1Jf.js";
import { t as m } from "./querySelector-BqTxtTyp.js";
import { t as H } from "./querySelectorArray-DJXTmWUP.js";
import { t as p } from "./regExpExec-BC8iIfmU.js";
import { t as W } from "./regExpFirstCapture-CngW5js5.js";
import { At as G, Nt as oe, at as se, it as K, p as ce, rt as q } from "./constants-DcTCECZz.js";
import { r as J, t as g } from "./pubsub-Cec23IzM.js";
import { t as X } from "./getValue-CioxCfDY.js";
import { t as Z } from "./parseDateAsTimestamp-DNAvK7qf.js";
import { t as le } from "./clone-Ce68N2nC.js";
import { t as ue } from "./_dataAccess-B1JXdQ9J.js";
import { t as de } from "./sendEvent-BICvaXZw.js";
import { t as Q } from "./navigateTo-CqfAPPm8.js";
import { t as et } from "./ModalTitled-GKK7R9wh.js";
import { t as tt } from "./setValue-DbzygwI5.js";
import { t as $ } from "./LinkBtn-BiGJjT3_.js";
import { t as nt } from "./LinkBtnBracketed-DDPphSnf.js";
import { n as rt, r as it } from "./idb-CURuRLpJ.js";
import { t as at } from "./formatUtcTimestamp-C5ohK-bB.js";
import { t as ot } from "./numberIsNaN-CUzBEpyj.js";
import { t as st } from "./openQuickBuffById-D1dXkFGG.js";
import { t as ct } from "./playerId-Dvy5QRm5.js";
import { t as lt } from "./getCombat-B6_5Elau.js";
import { t as ut } from "./system-BuxcID9h.js";
import { t as dt } from "./isArray-PYVr_yCW.js";
import { t as en } from "./isString-BFbtd1lV.js";
import { t as tn } from "./partial-Dx0l5SL8.js";
// src/modules/common/VirtualScrollFiltered.svelte
var nn = e("<div> </div>"), rn = e("<virtual-scroll-item><!></virtual-scroll-item>"), an = e("<virtual-scroll-viewport><virtual-scroll-content><virtual-scroll-items></virtual-scroll-items></virtual-scroll-content></virtual-scroll-viewport>"), 
// src/modules/_dataAccess/daGuildLog.js
on = 3, sn = 0, cn = 0;
function ln() {
	g("guildLog-progress", "Server Error.");
}
async function un(e = 1, t = []) {
	let n = await function(e) {
		return I({
			cmd: "guild",
			subcmd: "log",
			page: e
		});
	}(e);
	if (!n) return ln();
	let r = t.concat(n);
	return function(e) {
		let t = m("input[name=\"page\"]", e), n = Number(t.value);
		g("guildLog-progress", `page ${n}`);
		let [r] = p(/\d+/, u(t.parentNode));
		return n >= Math.min(Number(r), on);
	}(n) ? r : un(e + 1, r);
}
var dn = ({ cells: e }) => e.length === 3, er = (e, t) => (sn = t > cn ? sn + 1 : 0, cn = t, `<link=a${sn}></link>`);
function tr([e]) {
	let t = B(e);
	if (t) return {
		data: {
			id: t,
			name: W(/>(?=([^<]+))\1</, e)
		},
		type: 0
	};
	let n = W(K, e);
	return n ? {
		data: {
			id: n,
			name: W(/>(?=([^<]+))\1</, e)
		},
		type: 1
	} : {};
}
function nr([e, t, n, r]) {
	return {
		msg: {
			before: t,
			combat: n,
			text: r.replace(/<a.+?a>/g, er),
			attachments: (n && [{
				data: Number(n),
				type: 11
			}]) ?? [...r.matchAll(/<a.+?a>/g)].map(tr)
		},
		time: Z(z(e.cells[1])) / 1e3,
		...n && { type: 17 }
	};
}
function rr(e) {
	return H(".width_full tr", e).slice(1).filter(dn).map((e) => [e, e.cells[2].innerHTML]).map(([e, t]) => [
		e,
		t,
		W(/;combat_id=(\d+)/, t)
	]).map(([e, t, n]) => [
		e,
		t,
		n,
		t.split("&nbsp;&nbsp;[")[0]
	]).map(nr);
}
async function ir() {
	return (await un()).flatMap(rr);
}
async function ar(e = -1, t = 1, n = []) {
	let r = await c({
		subcmd: "log",
		log_id: e,
		latest: t,
		limit: 1e3
	});
	if (!r?.s) return ln();
	g("guildLog-progress");
	let i = n.concat(r.r.logs);
	return r.r.logs.length !== 1e3 || i.length >= 1e3 * on ? i : ar(r.r.logs[0].id, 0, i);
}
// src/modules/notepad/guildLog/FilterHeader.svelte
var or = e("<div class=\"filter-header svelte-1onji9i\"><div class=\"filters svelte-1onji9i\"><div class=\"front svelte-1onji9i\"><span>Filters:</span></div> <div><label>Potions: <input type=\"checkbox\"/></label></div> <div><label>Store/Recalls: <input type=\"checkbox\"/></label></div> <div><label>Relics: <input type=\"checkbox\"/></label></div> <div><label>Mercenaries: <input type=\"checkbox\"/></label></div> <div><label>Group Combats: <input type=\"checkbox\"/></label></div> <div><!></div> <div><label>Donations: <input type=\"checkbox\"/></label></div> <div><label>Rankings: <input type=\"checkbox\"/></label></div> <div><label>GvGs: <input type=\"checkbox\"/></label></div> <div><label>Tag/UnTags: <input type=\"checkbox\"/></label></div> <div><label>Titans: <input type=\"checkbox\"/></label></div> <div><label>Other: <input type=\"checkbox\"/></label></div></div> <div class=\"button-row svelte-1onji9i\"><div></div> <div class=\"buttons svelte-1onji9i\"><div><!></div> <div><!></div> <div><!></div></div> <div class=\"search-box svelte-1onji9i\"><label>Search: <span class=\"search-wrapper svelte-1onji9i\"><input type=\"text\" class=\"svelte-1onji9i\"/> <svelte-css-wrapper style=\"display: contents\"><!></svelte-css-wrapper></span></label></div></div></div>");
t(["change"]);
// src/modules/notepad/guildLog/LogItem.svelte
var sr = e("<i class=\"fas fa-envelope\" aria-hidden=\"true\"></i>"), cr = e("<a class=\"svelte-87xocm\"> </a>"), lr = e("[ <a class=\"svelte-87xocm\"><img class=\"svelte-87xocm\"/> </a> ]", 1), ur = e("<!> <!>", 1), dr = e("<span class=\"action-buttons svelte-87xocm\">[ <!> | <!> ]</span>"), ei = e("<div class=\"rel svelte-87xocm\"> </div>"), ti = e("<div class=\"rel svelte-87xocm\"><span class=\"fshSpinner recruit-spinner svelte-87xocm\"></span></div>"), ni = e("<!> <span class=\"action-buttons svelte-87xocm\">[ <!> | <!> | <!> | <!> ]</span>", 1), ri = e("<span class=\"action-buttons svelte-87xocm\">[ <!> ]</span>"), ii = e("<div><a class=\"svelte-87xocm\"> </a>'s group looted an item</div>"), ai = e("<div><div><!></div> <div><!></div> <div><!> <!> <!> <!></div></div>"), 
// src/modules/notepad/guildLog/profiler.js
oi = [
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
function si(e, t) {
	return en(t) ? e.includes(t) : t.test(e);
}
function ci(e, t) {
	return t.some(tn(si, e));
}
// src/modules/notepad/guildLog/GuildLog.svelte
var li = e("<span class=\"white svelte-ertdo2\">(Guild Log messages not involving self are dimmed!)</span>"), ui = e("<div class=\"vs svelte-ertdo2\"><!></div>"), di = e(" <br/>", 1), ea = e("<div class=\"fsh-guild-log svelte-ertdo2\"><!> <div class=\"row-container svelte-ertdo2\"><div class=\"innerColumnHeader svelte-ertdo2\">&nbsp;</div> <div class=\"innerColumnHeader svelte-ertdo2\">Date</div> <div class=\"innerColumnHeader svelte-ertdo2\">Message <!></div></div> <!></div>");
function ta(e, t) {
	te(t, !0);
	let n = k(t, "visible", 15, !0), L = b(P(Array(11).fill(!0))), I = b(null), u = b(null), z = b(P([])), B = b(P(Promise.resolve())), m = b(P([])), H = b(""), p = ie(() => {
		let e = O(L), t = O(H).toLowerCase();
		return (n) => e[n.fshType] ? t === "" || n.searchable.includes(t) : !1;
	}), W = ie(() => O(L).join(",") + "|" + O(H)), K = (e) => e.id, g = 0, Z = 0, en = null, sn = null, cn = null, ln = ({ msg: e }) => e.text.replace(/<link=a(\d)><\/link>/g, (t, n) => e.attachments[n].data.name), un = (e) => ({
		...e,
		id: Z++,
		fshType: function(e) {
			let t = oi.findIndex(tn(ci, e));
			return t === -1 ? 0 : t;
		}(e.msg.text),
		new: en && e.time > sn,
		old: en && (cn - e.time) / 60 > 20 && e.time <= sn,
		searchable: ln(e).toLowerCase()
	}), dn = (e, t) => t.time - e.time;
	function er(e) {
		de("Guild Log", e);
	}
	function tr() {
		er("cbChange");
	}
	function nr() {
		er("selectAll");
	}
	function rr() {
		er("selectNone");
	}
	function si() {
		er("oldGuildLog"), Q(q);
	}
	function ta() {
		er("clearSearch"), x(H, "");
	}
	function na(e) {
		x(m, O(m).concat(e), !0);
	}
	function ra(e) {
		e ? na(e) : (g += 1, na(`chunk ${g}`));
	}
	async function aa() {
		x(m, ["Loading..."], !0), x(z, [], !0), Z = 0, cn = (/* @__PURE__ */ new Date()).setUTCSeconds(0, 0) / 1e3, sn = X("lastModalGuildLogCheck") ?? cn, tt("lastModalGuildLogCheck", cn), en = X("enableLogColoring"), x(I, X("groupCombatItems"), !0), x(u, X("hideNonPlayerGuildLogMessages"), !0), g = 0, J("guildLog-progress", ra);
		let e = (on = Number(X("newGuildLogHistoryPages")), await ue(ar, ir));
		e && x(z, e.toSorted(dn).map(un), !0);
	}
	function oa() {
		x(B, aa(), !0);
	}
	l(() => {
		n() && oa();
	}), et(e, {
		close: function() {
			er("close"), n(!1);
		},
		get visible() {
			return n();
		},
		title: (e) => {
			d();
			var t = U("Guild Log");
			a(e, t);
		},
		children: (e, t) => {
			var n = ea(), q = A(n);
			(function(e, t) {
				te(t, !0);
				let n = k(t, "checks", 31, () => P(Array(11).fill(!0))), r = k(t, "searchValue", 15, "");
				function o() {
					it("fsh_LogChecks", le(n()));
				}
				function s() {
					o(), t.cbChange();
				}
				function L(e) {
					n(n().map(() => e)), o();
				}
				(async function() {
					n(await rt("fsh_LogChecks") ?? Array(11).fill(!0));
				})();
				var M = or(), R = A(M), T = D(A(R), 2), V = A(T), Y = D(A(V));
				v(Y), Y.value = Y.__value = "1", h(V), h(T);
				var N = D(T, 2), F = A(N), f = D(A(F));
				v(f), f.value = f.__value = "2", h(F), h(N);
				var x = D(N, 2), C = A(x), j = D(A(C));
				v(j), j.value = j.__value = "4", h(C), h(x);
				var ne = D(x, 2), b = A(ne), E = D(A(b));
				v(E), E.value = E.__value = "5", h(b), h(ne);
				var re = D(ne, 2), l = A(re), w = D(A(l));
				v(w), w.value = w.__value = "6", h(l), h(re);
				var y = D(re, 2), I = A(y);
				$(I, {
					get onclick() {
						return t.oldGuildLog;
					},
					children: (e, t) => {
						d();
						var n = U("Old Guild Log");
						a(e, n);
					},
					$$slots: { default: !0 }
				}), h(y);
				var c = D(y, 2), u = A(c), z = D(A(u));
				v(z), z.value = z.__value = "7", h(u), h(c);
				var B = D(c, 2), m = A(B), H = D(A(m));
				v(H), H.value = H.__value = "8", h(m), h(B);
				var p = D(B, 2), W = A(p), G = D(A(W));
				v(G), G.value = G.__value = "9", h(W), h(p);
				var oe = D(p, 2), se = A(oe), K = D(A(se));
				v(K), K.value = K.__value = "3", h(se), h(oe);
				var ce = D(oe, 2), q = A(ce), J = D(A(q));
				v(J), J.value = J.__value = "10", h(q), h(ce);
				var g = D(ce, 2), X = A(g), Z = D(A(X));
				v(Z), Z.value = Z.__value = "0", h(X), h(g), h(R);
				var ue = D(R, 2), de = D(A(ue), 2), Q = A(de), et = A(Q);
				nt(et, {
					onclick: function() {
						L(!0), t.selectAll();
					},
					children: (e, t) => {
						d();
						var n = U("Select All");
						a(e, n);
					},
					$$slots: { default: !0 }
				}), h(Q);
				var tt = D(Q, 2), at = A(tt);
				nt(at, {
					onclick: function() {
						L(!1), t.selectNone();
					},
					children: (e, t) => {
						d();
						var n = U("Select None");
						a(e, n);
					},
					$$slots: { default: !0 }
				}), h(tt);
				var ot = D(tt, 2), st = A(ot);
				nt(st, {
					get onclick() {
						return t.refresh;
					},
					children: (e, t) => {
						d();
						var n = U("Refresh");
						a(e, n);
					},
					$$slots: { default: !0 }
				}), h(ot), h(de);
				var ct = D(de, 2), lt = A(ct), ut = D(A(lt)), dt = A(ut);
				v(dt);
				var en = D(dt, 2);
				{
					let e = ie(() => !r());
					ee(en, () => ({ "--button-deco": "none" })), $(en.lastChild, {
						get disabled() {
							return O(e);
						},
						get onclick() {
							return t.clearSearch;
						},
						children: (e, t) => {
							d();
							var n = U("×");
							a(e, n);
						},
						$$slots: { default: !0 }
					}), h(en);
				}
				h(ut), h(lt), h(ct), h(ue), h(M), i("change", Y, s), S(Y, () => n()[1], (e) => n(n()[1] = e, !0)), i("change", f, s), S(f, () => n()[2], (e) => n(n()[2] = e, !0)), i("change", j, s), S(j, () => n()[4], (e) => n(n()[4] = e, !0)), i("change", E, s), S(E, () => n()[5], (e) => n(n()[5] = e, !0)), i("change", w, s), S(w, () => n()[6], (e) => n(n()[6] = e, !0)), i("change", z, s), S(z, () => n()[7], (e) => n(n()[7] = e, !0)), i("change", H, s), S(H, () => n()[8], (e) => n(n()[8] = e, !0)), i("change", G, s), S(G, () => n()[9], (e) => n(n()[9] = e, !0)), i("change", K, s), S(K, () => n()[3], (e) => n(n()[3] = e, !0)), i("change", J, s), S(J, () => n()[10], (e) => n(n()[10] = e, !0)), i("change", Z, s), S(Z, () => n()[0], (e) => n(n()[0] = e, !0)), _(dt, r), a(e, M), ae();
			})(q, {
				cbChange: tr,
				clearSearch: ta,
				oldGuildLog: si,
				refresh: oa,
				selectAll: nr,
				selectNone: rr,
				get checks() {
					return O(L);
				},
				set checks(e) {
					x(L, e, !0);
				},
				get searchValue() {
					return O(H);
				},
				set searchValue(e) {
					x(H, e, !0);
				}
			});
			var J = D(q, 2), g = D(A(J), 4), X = D(A(g)), Z = (e) => {
				var t = li();
				a(e, t);
			};
			r(X, (e) => {
				O(u) && e(Z);
			}), h(g), h(J);
			var ue = D(J, 2);
			o(ue, () => O(B), (e) => {
				var t = V(), n = C(t);
				j(n, 17, () => O(m), M, (e, t) => {
					d();
					var n = di(), r = C(n);
					d(), F(() => R(r, `${O(t) ?? ""} `)), a(e, n);
				}), a(e, t);
			}, (e) => {
				var t = ui();
				(function(e, t) {
					te(t, !0);
					let n = k(t, "items", 19, () => []), i = k(t, "filter", 3, () => !0), o = k(t, "filterKey", 3, 0), L = k(t, "debounceMs", 3, 150), M = k(t, "overscan", 3, 5), ee = k(t, "estimatedHeight", 3, 50), d = /* @__PURE__ */ new Map(), U = b(void 0), _ = b(0), S = b(!1), D = b(0), v = b(0), y = b(0), I = b(P([])), c = b(P([])), u = null, z = !1;
					l(() => {
						let e = n(), t = i();
						return o(), clearTimeout(u), u = setTimeout(() => {
							x(c, e.filter(t), !0);
						}, L()), () => clearTimeout(u);
					});
					let B = ie(() => O(c).slice(O(D), O(v)).map((e, n) => ({
						index: n + O(D),
						item: e,
						key: t.getKey(e)
					}))), m = ie(() => O(D) > 0 && O(I)[O(D)] || 0);
					function H(e, { key: t, updateHeightFn: n }) {
						let r = e.offsetHeight;
						r > 0 && n(t, r);
					}
					function p(e, t) {
						d.has(e) || (d.set(e, t), K || z || (z = !0, requestAnimationFrame(() => {
							z = !1, G();
						})));
					}
					function W() {
						if (d.size === 0) return ee();
						let e = 0;
						for (let t of d.values()) e += t;
						return e / d.size;
					}
					function G() {
						Y(() => {
							let e = O(c);
							if (!e.length) {
								x(I, [], !0), x(y, 0);
								return;
							}
							let n = W(), r = [], i = 0;
							for (let a = 0; a < e.length; a++) {
								r[a] = i;
								let o = t.getKey(e[a]), s = d.get(o) || n;
								i += s;
							}
							x(I, r, !0), x(y, i, !0);
						});
					}
					function oe(e) {
						let n = W();
						if (e < 0 || e >= O(c).length) return n;
						let r = t.getKey(O(c)[e]);
						return d.get(r) || n;
					}
					function se(e) {
						let t = function(e) {
							if (!O(c).length || !O(I).length) return 0;
							let t = 0, n = O(c).length - 1;
							for (; t < n;) {
								let r = Math.floor((t + n) / 2);
								O(I)[r] + oe(r) > e ? n = r : t = r + 1;
							}
							return Math.max(0, t - M());
						}(e), n = function(e, t) {
							if (!O(c).length) return 0;
							let n = t + O(_);
							for (let t = e; t < O(c).length; t++) if ((O(I)[t] || 0) > n) return Math.min(O(c).length, t + M());
							return O(c).length;
						}(t, e);
						(O(D) !== t || O(v) !== n) && (x(D, t, !0), x(v, n, !0));
					}
					let K = !1, ce;
					E(() => {
						x(S, !0);
					}), l(() => {
						let e = O(c).length;
						O(S) && (G(), O(U) && (O(U).scrollTop = 0), x(D, 0), x(v, Math.min(e, M() * 4), !0));
					}), l(() => {
						O(_) > 0 && O(S) && O(c).length > 0 && Y(() => {
							se(O(U)?.scrollTop || 0);
						});
					});
					var q = an();
					T(q, 1, "svelte-ykr0pq");
					var J = A(q);
					T(J, 1, "svelte-ykr0pq");
					var g = A(J);
					T(g, 1, "svelte-ykr0pq"), j(g, 21, () => O(B), ({ index: e, item: t, key: n }) => n, (e, n) => {
						let i = () => O(n).index;
						var o = rn();
						T(o, 1, "svelte-ykr0pq");
						var s = A(o), L = (e) => {
							var r = V(), o = C(r);
							ne(o, () => t.children, () => ({
								item: O(n).item,
								index: i()
							})), a(e, r);
						}, M = (e) => {
							var t = nn(), n = N(t);
							F(() => R(n, `Item ${i() ?? ""}`)), a(e, t);
						};
						r(s, (e) => {
							t.children ? e(L) : e(M, -1);
						}), h(o), ia(o, (e, t) => H?.(e, t), () => ({
							key: O(n).key,
							updateHeightFn: p
						})), a(e, o);
					}), h(g), h(J), h(q), f(q, (e) => x(U, e), () => O(U)), F(() => {
						w(J, `height: ${O(y) ?? ""}px;`), w(g, `transform: translateY(${O(m) ?? ""}px);`);
					}), s("scroll", q, function() {
						O(S) && (K = !0, clearTimeout(ce), ce = setTimeout(() => {
							K = !1;
						}, 150), se(O(U).scrollTop));
					}), re(q, "offsetHeight", (e) => x(_, e)), a(e, q), ae();
				})(A(t), {
					get items() {
						return O(z);
					},
					get filter() {
						return O(p);
					},
					get filterKey() {
						return O(W);
					},
					getKey: K,
					debounceMs: 50,
					overscan: 20,
					estimatedHeight: 22,
					children: (e, t) => {
						(function(e, t) {
							te(t, !0);
							let n = k(t, "groupCombatItems", 3, null), i = k(t, "hideNonPlayerGuildLogMessages", 3, null), s = k(t, "logEntry", 3, null), L = b(P(Promise.resolve())), ee = b("waiting");
							function Y(e) {
								de("Guild Log", e);
							}
							let _ = (e) => e;
							async function f(e, t) {
								Y(t), x(L, (
								// src/modules/app/guild/recruit/recruit.js
								function(e) {
									return c({
										subcmd: "recruit",
										...e
									});
								})({ subcmd2: "view" }), !0);
								let n = await O(L);
								if (n?.s && dt(n?.r)) {
									let r = n.r.find(({ player: { id: t } }) => t === e.id);
									r?.id ? Q(`${se}recruit&subcmd2=${t}&id=${r.id}`) : x(ee, "gone");
								} else x(ee, "error");
							}
							var S = ai();
							let ne;
							var E = A(S);
							let re;
							var l = A(E), v = (e) => {
								var t = sr();
								a(e, t);
							};
							r(l, (e) => {
								s().time && e(v);
							}), h(E);
							var w = D(E, 2);
							let I;
							var u = A(w), z = (e) => {
								var t = U();
								F((e) => R(t, e), [() => at(s().time)]), a(e, t);
							};
							r(u, (e) => {
								s().time && e(z);
							}), h(w);
							var B = D(w, 2);
							let m;
							var H = A(B);
							j(H, 17, () => s().msg.text.split(/<link=a(\d)><\/link>/).filter(_), M, (e, t) => {
								var n = V(), i = C(n), o = (e) => {
									var n = ur(), i = C(n), o = (e) => {
										var n = cr(), r = N(n, !0);
										F(() => {
											y(n, "href", `index.php?cmd=profile&player_id=${s().msg.attachments[O(t)].data.id ?? ""}`), R(r, s().msg.attachments[O(t)].data.name);
										}), a(e, n);
									};
									r(i, (e) => {
										s().msg.attachments[O(t)].type === 0 && e(o);
									});
									var L = D(i, 2), M = (e) => {
										var n = lr(), r = D(C(n)), i = A(r), o = D(i, 1, !0);
										h(r), d(), F(() => {
											y(r, "href", `index.php?cmd=guild&subcmd=view&guild_id=${s().msg.attachments[O(t)].data.id ?? ""}`), y(i, "src", `${ut ?? ""}guilds/${s().msg.attachments[O(t)].data.id ?? ""}_mini.png`), y(i, "alt", s().msg.attachments[O(t)].data.name), R(o, s().msg.attachments[O(t)].data.name);
										}), a(e, n);
									};
									r(L, (e) => {
										s().msg.attachments[O(t)].type === 1 && e(M);
									}), a(e, n);
								}, L = ie(() => O(t).length === 1 && !ot(Number(O(t)))), M = (e) => {
									var n = U();
									F(() => R(n, O(t))), a(e, n);
								};
								r(i, (e) => {
									O(L) ? e(o) : e(M, -1);
								}), a(e, n);
							});
							var p = D(H, 2);
							j(p, 17, () => s().msg.attachments && s().msg.attachments.filter(({ type: e }) => e === 0), M, (e, t) => {
								let n = () => O(t).data;
								var i = ni(), M = C(i), T = (e) => {
									var t = V(), i = C(t);
									o(i, () => O(L), (e) => {
										var t = ti();
										a(e, t);
									}, (e) => {
										var t = V(), i = C(t), o = (e) => {
											var t = dr(), r = D(A(t));
											$(r, {
												onclick: () => f(n(), "acceptjoin"),
												children: (e, t) => {
													d();
													var n = U("Accept");
													a(e, n);
												},
												$$slots: { default: !0 }
											});
											var i = D(r, 2);
											$(i, {
												onclick: () => f(n(), "denyjoin"),
												children: (e, t) => {
													d();
													var n = U("Deny");
													a(e, n);
												},
												$$slots: { default: !0 }
											}), d(), h(t), a(e, t);
										}, s = (e) => {
											var t = ei(), n = N(t, !0);
											F(() => R(n, O(ee))), a(e, t);
										};
										r(i, (e) => {
											O(ee) === "waiting" ? e(o) : e(s, -1);
										}), a(e, t);
									}), a(e, t);
								};
								r(M, (e) => {
									s().type === 21 && e(T);
								});
								var _ = D(M, 2), te = D(A(_));
								$(te, {
									onclick: () => function(e) {
										Y("reply"), window.openQuickMsgDialog(e.name);
									}(n()),
									children: (e, t) => {
										d();
										var n = U("Reply");
										a(e, n);
									},
									$$slots: { default: !0 }
								});
								var x = D(te, 2);
								$(x, {
									onclick: () => function(e) {
										Y("buff"), st(e.id);
									}(n()),
									children: (e, t) => {
										d();
										var n = U("Buff");
										a(e, n);
									},
									$$slots: { default: !0 }
								});
								var S = D(x, 2);
								$(S, {
									onclick: () => function(e) {
										Y("send"), Q(`${oe}${e.name}`);
									}(n()),
									children: (e, t) => {
										d();
										var n = U("Send");
										a(e, n);
									},
									$$slots: { default: !0 }
								});
								var j = D(S, 2);
								$(j, {
									onclick: () => function(e) {
										Y("trade"), Q(`${G}${e.name}`);
									}(n()),
									children: (e, t) => {
										d();
										var n = U("Trade");
										a(e, n);
									},
									$$slots: { default: !0 }
								}), d(), h(_), a(e, i);
							});
							var W = D(p, 2);
							j(W, 17, () => s().msg.attachments && s().msg.attachments.filter(({ type: e }) => e === 11), M, (e, t) => {
								var n = ri(), r = D(A(n));
								$(r, {
									onclick: () => function(e) {
										Y("combat"), Q(`${ce}combat&subcmd=view&combat_id=${e}`);
									}(O(t).data),
									children: (e, t) => {
										d();
										var n = U("View Combat");
										a(e, n);
									},
									$$slots: { default: !0 }
								}), d(), h(n), a(e, n);
							});
							var K = D(W, 2), q = (e) => {
								var t = V(), n = C(t);
								o(n, () => lt(s().time, s().msg.attachments[0].data), null, (e, t) => {
									var n = V(), i = C(n), o = (e) => {
										var n = ii(), r = A(n), i = N(r, !0);
										d(), h(n), F(() => {
											y(r, "href", `index.php?cmd=profile&player_id=${O(t).r.combat.attacker.group.players[0].id ?? ""}`), R(i, O(t).r.combat.attacker.group.players[0].name);
										}), a(e, n);
									};
									r(i, (e) => {
										O(t)?.r?.combat?.items?.[0] && e(o);
									}), a(e, n);
								}), a(e, t);
							}, J = ie(() => s().type === 17 && n() && s().msg.text.includes("victorious"));
							r(K, (e) => {
								O(J) && e(q);
							}), h(B), h(S), F((e) => {
								ne = T(S, 1, "row-container svelte-87xocm", null, ne, {
									"not-self": e,
									separator: s().index
								}), re = T(E, 1, "svelte-87xocm", null, re, {
									old: s().old,
									new: s().new
								}), I = T(w, 1, "svelte-87xocm", null, I, {
									old: s().old,
									new: s().new
								}), m = T(B, 1, "svelte-87xocm", null, m, {
									old: s().old,
									new: s().new
								});
							}, [() => i() && function(e) {
								let t = e.msg.attachments?.filter((e) => e.type === 0);
								return t?.length && !t.filter(({ data: { id: e } }) => e === ct()).length;
							}(s())]), a(e, S), ae();
						})(e, {
							get groupCombatItems() {
								return O(I);
							},
							get hideNonPlayerGuildLogMessages() {
								return O(u);
							},
							get logEntry() {
								return (t?.()).item;
							}
						});
					},
					$$slots: { default: !0 }
				}), h(t), a(e, t);
			}, (e, t) => {
				var n = U();
				F(() => R(n, O(t))), a(e, n);
			}), h(n), a(e, n);
		},
		$$slots: {
			title: !0,
			default: !0
		}
	}), ae();
}
// src/modules/notepad/guildLog/mountGuildLog.svelte.js
var na = P({ visible: !0 }), ra = 0;
function n() {
	ra ? na.visible = !0 : ra = L(ta, {
		props: na,
		target: document.body
	});
}
export { n as default };

//# sourceMappingURL=mountGuildLog.svelte-CXbamIXZ.js.map