import { B, Ct as u, F, G, H as e, L, R, St as s, T, U, W as t, Y, _, at as p, bt as m, et as h, ft as g, it as f, j, mt as E, ot as b, q, r, rt as C, st as w, tt, v, vt as te, y, yt as D } from "./disclose-version-DPjHecZT.js";
import { t as O } from "./sendEvent-BICvaXZw.js";
import { t as k } from "./ModalTitled-GKK7R9wh.js";
import { t as A } from "./alpha-BBbaDYOy.js";
import { t as ne } from "./currentGuildId-Dez36reP.js";
import { i as re, n as ie } from "./levelHighlight--emNp6Gv.js";
import "./constants-DcTCECZz.js";
import { t as c } from "./dataObj-DSim5D6J.js";
import { t as ae } from "./addCommas-BmLUa77J.js";
import { t as M } from "./getValue-CioxCfDY.js";
import { t as N } from "./setValue-DbzygwI5.js";
import { t as oe } from "./system-BuxcID9h.js";
import { t as P } from "./getApp-PgRPnm4m.js";
import { t as W } from "./all-C4W50BcX.js";
import { t as I } from "./isArray-PYVr_yCW.js";
import { o } from "./now-DlWxc2Pp.js";
// src/modules/notepad/onlinePlayers/getOnlinePlayers.js
var a = 100;
async function z(e) {
	let t = await (
	// src/modules/_dataAccess/daOnlinePlayers.js
	function(e, t) {
		return P({
			cmd: "onlineplayers",
			limit: t,
			offset: e
		});
	})(e, a);
	if (!I(t?.r?.players)) throw Error("No online players");
	return t;
}
var i = (e) => Number(e?.split(" ")[1]) || o();
async function se() {
	let e = await z(0), t = Math.ceil(e.r.remaining_players / a), n = await W(Array.from({ length: t }, (e, t) => z((t + 1) * a))), G = i(e.t);
	return [...new Map([e, ...n].flatMap(({ r: e }) => e.players).map((e) => [e.id, e])).values()].map((e) => ({
		guildId: e.guild_id,
		id: e.id,
		idle: Math.max(0, G - e.last_activity),
		level: e.level,
		name: e.name
	}));
}
// src/modules/notepad/onlinePlayers/OnlinePlayers.svelte
var ce = e("<td class=\"header svelte-125i2cy\"><button class=\"sort svelte-125i2cy\" type=\"button\"> <span class=\"arrow svelte-125i2cy\"> </span></button></td>"), le = e("<a><img alt=\"Guild\" height=\"16\" width=\"16\" class=\"svelte-125i2cy\"/></a>"), ue = e("<tr class=\"svelte-125i2cy\"><td class=\"svelte-125i2cy\"><!></td><td class=\"svelte-125i2cy\"><a> </a></td><td> </td><td class=\"svelte-125i2cy\"> </td></tr>"), de = e("<div class=\"controls svelte-125i2cy\"><span class=\"status svelte-125i2cy\" role=\"status\"><!></span> <button class=\"custombutton\" type=\"button\">Refresh</button> <label>Min lvl: <input min=\"0\" type=\"number\" class=\"svelte-125i2cy\"/></label> <label>Max lvl: <input min=\"0\" type=\"number\" class=\"svelte-125i2cy\"/></label> <button class=\"custombutton\" type=\"button\">Reset</button></div> <div><table class=\"svelte-125i2cy\"><thead class=\"svelte-125i2cy\"><tr><td class=\"guild header svelte-125i2cy\">Guild</td><!></tr></thead><tbody class=\"svelte-125i2cy\"></tbody></table></div>", 1);
t(["click", "input"]);
// src/modules/notepad/onlinePlayers/OnlinePlayersModal.svelte
function V(e, t) {
	m(t, !0);
	let n = r(t, "visible", 15, !0);
	k(e, {
		close: function() {
			O("OnlinePlayers", "close"), n(!1);
		},
		gameStyle: !0,
		get visible() {
			return n();
		},
		title: (e) => {
			s();
			var t = U("Online Players");
			B(e, t);
		},
		children: (e, t) => {
			(function(e, t) {
				m(t, !0);
				let n = [
					{
						compare: (e, t) => A(e.name, t.name),
						key: "name",
						title: "Name"
					},
					{
						compare: (e, t) => t.level - e.level,
						key: "level",
						title: "Level"
					},
					{
						compare: (e, t) => e.idle - t.idle,
						key: "idle",
						title: "Last Seen"
					}
				], L = E([]), s = E(""), r = E(!1), k = E(w(M("onlinePlayerMinLvl"))), P = E(w(M("onlinePlayerMaxLvl"))), W = E({
					key: "idle",
					reverse: !1
				}), I = M("highlightPlayersNearMyLvl"), o = te(() => {
					let { compare: e } = n.find(({ key: e }) => e === q(W).key), t = q(W).reverse ? -1 : 1;
					return q(L).filter(({ level: e }) => e >= (q(k) ?? 0) && e <= (q(P) ?? Number.MAX_VALUE)).sort((n, G) => t * e(n, G) || A(n.name, G.name));
				});
				async function a() {
					if (!q(r)) {
						g(r, !0), g(s, "Loading...");
						try {
							g(L, await se()), g(s, "");
						} catch {
							g(s, "Couldn't load the online players.");
						}
						g(r, !1);
					}
				}
				tt(() => {
					t.visible && Y(a);
				});
				function z() {
					O("OnlinePlayers", "changeLvl"), N("onlinePlayerMinLvl", q(k) ?? c.onlinePlayerMinLvl), N("onlinePlayerMaxLvl", q(P) ?? c.onlinePlayerMaxLvl);
				}
				function i({ key: e }) {
					return e === q(W).key ? e === "level" === q(W).reverse ? "▲" : "▼" : "";
				}
				let V = ({ guildId: e, level: t }) => I && e !== ne() && t >= ie() && t <= re();
				var H = de(), l = f(H), S = C(l), et = C(S), ee = (e) => {
					var t = U();
					h(() => R(t, q(s))), B(e, t);
				}, nt = (e) => {
					var t = U();
					h(() => R(t, `${q(L).length ?? ""} players`)), B(e, t);
				}, rt = (e) => {
					var t = U();
					h(() => R(t, `${q(o).length ?? ""} of ${q(L).length ?? ""} players`)), B(e, t);
				};
				F(et, (e) => {
					q(s) ? e(ee) : q(o).length === q(L).length ? e(nt, 1) : e(rt, -1);
				}), u(S);
				var K = b(S, 2), x = b(K, 2), J = b(C(x));
				v(J), u(x);
				var d = b(x, 2), X = b(C(d));
				v(X), u(d);
				var it = b(d, 2);
				u(l);
				var Z = b(l, 2);
				let at;
				var Q = C(Z), $ = C(Q), ot = C($), st = b(C(ot));
				j(st, 17, () => n, (e) => e.key, (e, t) => {
					var n = ce(), L = C(n), s = C(L, !0), T = b(s), U = p(T, !0);
					u(L), u(n), h((e) => {
						R(s, q(t).title), R(U, e);
					}, [() => i(q(t))]), G("click", L, () => function(e) {
						O("OnlinePlayers", "sorting"), g(W, {
							key: e,
							reverse: e === q(W).key && !q(W).reverse
						});
					}(q(t).key)), B(e, n);
				}), u(ot), u($);
				var ct = b($);
				j(ct, 21, () => q(o), (e) => e.id, (e, t) => {
					var n = ue(), L = C(n), s = C(L), U = (e) => {
						var n = le(), L = p(n);
						h(() => {
							y(n, "href", `index.php?cmd=guild&subcmd=view&guild_id=${q(t).guildId ?? ""}`), y(L, "src", `${oe ?? ""}guilds/${q(t).guildId ?? ""}_mini.png`);
						}), G("click", n, () => O("OnlinePlayers", "guild click")), B(e, n);
					};
					F(s, (e) => {
						q(t).guildId && e(U);
					}), u(L);
					var Y = b(L), _ = C(Y), m = p(_, !0);
					u(Y);
					var g = b(Y);
					let f;
					var j = p(g, !0), E = b(g), r = p(E, !0);
					u(n), h((e, n, G) => {
						y(_, "href", `index.php?cmd=profile&player_id=${q(t).id ?? ""}`), R(m, q(t).name), f = T(g, 1, "svelte-125i2cy", null, f, { lvlHighlight: e }), R(j, n), R(r, G);
					}, [
						() => V(q(t)),
						() => ae(q(t).level),
						() => function(e) {
							let t = Math.floor(e / 60);
							return t < 1 ? "< 1m" : t < 60 ? `${t}m` : `${Math.floor(t / 60)}h ${t % 60}m`;
						}(q(t).idle)
					]), G("click", _, () => O("OnlinePlayers", "player click")), B(e, n);
				}), u(ct), u(Q), u(Z), h(() => {
					K.disabled = q(r), at = T(Z, 1, "list svelte-125i2cy", null, at, { loading: q(r) });
				}), G("click", K, function() {
					O("OnlinePlayers", "refreshEvt"), a();
				}), G("input", J, z), _(J, () => q(k), (e) => g(k, e)), G("input", X, z), _(X, () => q(P), (e) => g(P, e)), G("click", it, function() {
					O("OnlinePlayers", "resetEvt"), g(k, c.onlinePlayerMinLvl, !0), g(P, c.onlinePlayerMaxLvl, !0), N("onlinePlayerMinLvl", q(k)), N("onlinePlayerMaxLvl", q(P));
				}), B(e, H), D();
			})(e, { get visible() {
				return n();
			} });
		},
		$$slots: {
			title: !0,
			default: !0
		}
	}), D();
}
// src/modules/notepad/onlinePlayers/mountOnlinePlayers.svelte.js
var H = w({ visible: !0 }), l = 0;
function n() {
	l ? H.visible = !0 : l = L(V, {
		props: H,
		target: document.body
	});
}
export { n as default };

//# sourceMappingURL=mountOnlinePlayers.svelte-BTcgf92B.js.map