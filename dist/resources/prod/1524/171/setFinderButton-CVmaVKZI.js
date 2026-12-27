import { t as c } from "./sendEvent-BICvaXZw.js";
import { t as g } from "./createButton-CABWawdZ.js";
import { t as nn } from "./onclick-CPLOaS-S.js";
import { t as r } from "./querySelector-BqTxtTyp.js";
import { B as i, Ct as a, F, G, H as e, I, L, Q, R, St as p, T as ee, U, V, W as t, _, at as v, bt as y, et as b, ft as x, it as S, j, mt as w, ot as T, q as E, r as D, rt as O, st as k, vt as A, y as te, yt as C } from "./disclose-version-DPjHecZT.js";
import { t as M } from "./ModalTitled-GKK7R9wh.js";
import { r as N } from "./useItem-VnoICoql.js";
import { n as P, t as q } from "./queue-CqM8Dpx8.js";
import { t as l } from "./LinkBtn-BiGJjT3_.js";
import { Et as ne, ct as u } from "./constants-DcTCECZz.js";
import { t as f } from "./assets-CcUK9wOl.js";
import { t as z } from "./guildStore-CdB9vITT.js";
import { t as B } from "./inventory-CaPIQoA5.js";
import { t as h } from "./getMembrList-BZiMSu9z.js";
import { t as H } from "./all-C4W50BcX.js";
import { t as m } from "./currentGuildId-Dez36reP.js";
import { t as W } from "./fromEntries-PBgnAI6i.js";
import { t as s } from "./isArray-PYVr_yCW.js";
import { t as K } from "./splitTime-B2Kbax-x.js";
import { o } from "./now-DlWxc2Pp.js";
// src/modules/notepad/setFinder/normalise.js
function J(e) {
	return e.replace(/[\u2018\u2019]/gu, "'").replace(/\s+/g, " ").trim().toLowerCase();
}
// src/modules/notepad/setFinder/findItems.js
var Y = [
	"worn",
	"backpack",
	"store",
	"member"
], X = ({ craft: e }) => f[e]?.index ?? 0, Z = ({ equipped: e, source: t }) => Number(t === "member" && !!e), re = (e, t) => t.forge - e.forge || X(t) - X(e) || Y.indexOf(e.source) - Y.indexOf(t.source) || Z(e) - Z(t) || t.durability - e.durability, 
// src/modules/notepad/setFinder/getItems.js
d = ({ item_id: e, inv_id: t }, n, r) => `fetchitem.php?item_id=${e}&inv_id=${t}&t=${n}&p=${r}`;
function ie({ folders: e, player_id: t }) {
	return (n) => ({
		...n,
		source: n.equipped ? "worn" : "backpack",
		tip: d(n, n.guild_tag === -1 ? 1 : 7, t),
		where: n.equipped ? "Worn" : e?.[n.folder_id] ?? "Main"
	});
}
async function ae() {
	let e = m();
	if (!e) return [];
	let [t, n] = await H([z(), h(!0)]);
	if (!s(t?.items)) throw Error("Failed to load guild inventory");
	let r = W(Object.values(n ?? {}).map((e) => [e.id, e]));
	return t.items.filter(({ player_id: e }) => e !== t.current_player_id).map(function(e, t) {
		return (n) => {
			if (n.player_id === -1) return {
				...n,
				source: "store",
				tip: d(n, 4, e),
				where: "Guild Store"
			};
			let r = t[n.player_id], i = r?.username ?? "???";
			return {
				...n,
				idle: r && (
				// src/modules/notepad/setFinder/formatIdle.js
				function(e) {
					if (!e) return "30d+";
					let [t, n, r] = K(Math.max(0, o() - e));
					return t ? `${t}d ${n}h` : n ? `${n}h ${r}m` : `${r}m`;
				})(r.last_login),
				source: "member",
				tip: d(n, 7, n.player_id),
				where: n.equipped ? `${i} (worn)` : i
			};
		};
	}(e, r));
}
async function oe() {
	let e = await B();
	if (!s(e?.items)) throw Error("Failed to load your inventory");
	return e.items.map(ie(e));
}
async function se() {
	return (await H([oe(), ae()])).flat();
}
// src/modules/notepad/setFinder/parseList.js
var ce = /^\s*(?:\d+[.)]|[-*\u2022])\s+/u, le = new RegExp(String.raw`^\s*(?:${u.slice(0, 9).join("|")})\s*:`, "i"), ue = (e) => e.replace(ce, "").replace(le, "").trim(), 
// src/modules/notepad/setFinder/SetFinder.svelte
de = e("<tr><td class=\"note svelte-1w5lggy\" colspan=\"9\"> </td></tr>"), et = e("<span class=\"fshGreen\">Done</span>"), tt = e("<span class=\"fshSpinner fshSpin12\"></span>"), nt = e("<!> <!>", 1), rt = e("<tr><td class=\"svelte-1w5lggy\"><span> </span></td><td class=\"svelte-1w5lggy\"> </td><td class=\"svelte-1w5lggy\"> </td><td class=\"svelte-1w5lggy\"> </td><td class=\"idle svelte-1w5lggy\"> </td><td class=\"svelte-1w5lggy\"> </td><td class=\"svelte-1w5lggy\"> </td><td class=\"svelte-1w5lggy\"> </td><td class=\"actions svelte-1w5lggy\"><!></td></tr>"), it = e("<tr><td colspan=\"9\" class=\"svelte-1w5lggy\"><!></td></tr>"), at = e("<tbody class=\"svelte-1w5lggy\"><!><!><!></tbody>"), ot = e("<p> </p> <table class=\"svelte-1w5lggy\"><thead><tr><th class=\"svelte-1w5lggy\">Item</th><th class=\"svelte-1w5lggy\">Type</th><th class=\"svelte-1w5lggy\">Level</th><th class=\"svelte-1w5lggy\">Where</th><th class=\"svelte-1w5lggy\">Idle</th><th class=\"svelte-1w5lggy\">Craft</th><th class=\"svelte-1w5lggy\">Forge</th><th class=\"svelte-1w5lggy\">Dur</th><th class=\"svelte-1w5lggy\">Actions</th></tr></thead><!></table>", 1), st = e("<p class=\"fshRed\"> </p>"), ct = e("<p>Getting inventory data...</p>"), lt = e("<div class=\"container svelte-1w5lggy\"><label for=\"fshSetFinder\">Paste item names, separated by commas or one per line:</label> <textarea id=\"fshSetFinder\" rows=\"9\" class=\"svelte-1w5lggy\"></textarea> <div class=\"bar\"><button class=\"custombutton svelte-1w5lggy\" type=\"button\">Find</button> </div> <!></div>");
t(["click"]);
// src/modules/notepad/setFinder/SetFinderModal.svelte
var ut = e("Set Finder <sup class=\"fshRed\">beta</sup>", 1);
function dt(e, t) {
	y(t, !0);
	let n = D(t, "visible", 15, !0);
	M(e, {
		close: function() {
			c("Set Finder", "Close"), n(!1);
		},
		get visible() {
			return n();
		},
		title: (e) => {
			p();
			var t = ut();
			p(), i(e, t);
		},
		children: (e, t) => {
			(function(e, t) {
				y(t, !0);
				let n = w(""), r = w(null), L = w(k({})), g = w(k({})), D = w(0), M = A(() => function(e) {
					return [...new Map(e.split(/[\n,]/).map(ue).filter(Boolean).map((e) => [J(e), e])).values()];
				}(E(n))), z = ({ type: e }) => e < 9, B = ({ durability: e, max_durability: t }) => t > 0 ? `${Math.floor(e / t * 100)}%` : "";
				async function h(e) {
					return function(e, t) {
						let n = t.map((e) => [J(e.item_name), e]), r = (e) => n.filter(([t]) => e(t)).map(([, e]) => e).sort(re);
						return e.map((e) => {
							let t = J(e), n = r((e) => e === t);
							if (n.length) return {
								copies: n,
								name: e
							};
							let i = r((e) => e.includes(t));
							return {
								copies: i,
								name: e,
								partial: i.length > 0
							};
						});
					}(e, await se());
				}
				function H(e, t) {
					let { inv_id: n, player_id: r, source: i } = e;
					return i === "store" ? P(n, t ? "wear" : "take") : i === "member" ? q(n, r, 0, t ? "wear" : "recall") : N(n);
				}
				async function m(e, t) {
					c("Set Finder", t ? "Wear" : "BP"), x(D, e.inv_id, !0);
					try {
						(await H(e, t))?.r === 0 && (E(g)[e.inv_id] = !0);
					} finally {
						x(D, 0);
					}
				}
				function W(e) {
					c("Set Finder", "Show all"), E(L)[e] = !0;
				}
				var s = lt(), K = T(O(s), 2);
				Q(K);
				var o = T(K, 2), Y = O(o), X = T(Y);
				a(o);
				var Z = T(o, 2), d = (e) => {
					var t = V(), n = S(t);
					I(n, () => E(r), (e) => {
						var t = ct();
						i(e, t);
					}, (e, t) => {
						var n = ot(), r = S(n), G = v(r), c = T(r, 2), I = T(O(c));
						j(I, 17, () => E(t), ({ copies: e, name: t, partial: n }) => t, (e, t) => {
							let n = () => E(t).copies, r = () => E(t).name, G = () => E(t).partial;
							var c = at(), I = O(c), Q = (e) => {
								var t = de(), n = O(t), F = v(n);
								a(t), b(() => R(F, `${r() ?? ""}:
                  ${G() ? "no exact match, similar names" : "not found"}`)), i(e, t);
							};
							F(I, (e) => {
								(!n().length || G()) && e(Q);
							});
							var V = T(I);
							j(V, 17, () => E(L)[r()] ? n() : n().slice(0, 3), (e) => e.inv_id, (e, t) => {
								var n = rt(), r = O(n), G = O(r), c = v(G, !0);
								a(r);
								var I = T(r), L = v(I, !0), Q = T(I), V = v(Q, !0), _ = T(Q), y = v(_, !0), x = T(_), j = v(x, !0), w = T(x), k = v(w, !0), C = T(w), M = v(C, !0), N = T(C), P = v(N, !0), q = T(N), h = O(q), H = (e) => {
									var t = et();
									i(e, t);
								}, W = (e) => {
									var t = tt();
									i(e, t);
								}, s = (e) => {
									var n = nt(), r = S(n), a = (e) => {
										l(e, {
											get disabled() {
												return E(D);
											},
											onclick: () => m(E(t), !1),
											children: (e, t) => {
												p();
												var n = U("BP");
												i(e, n);
											},
											$$slots: { default: !0 }
										});
									};
									F(r, (e) => {
										(E(t).source === "store" || E(t).source === "member") && e(a);
									});
									var G = T(r, 2), c = (e) => {
										l(e, {
											get disabled() {
												return E(D);
											},
											onclick: () => m(E(t), !0),
											children: (e, t) => {
												p();
												var n = U("Wear");
												i(e, n);
											},
											$$slots: { default: !0 }
										});
									}, I = A(() => E(t).source !== "worn" && z(E(t)));
									F(G, (e) => {
										E(I) && e(c);
									}), i(e, n);
								};
								F(h, (e) => {
									E(g)[E(t).inv_id] ? e(H) : E(D) === E(t).inv_id ? e(W, 1) : e(s, -1);
								}), a(q), a(n), b((e) => {
									ee(G, 1, `tip-dynamic ${ne[E(t).rarity]?.clas ?? ""}`, "svelte-1w5lggy"), te(G, "data-tipped", E(t).tip), R(c, E(t).item_name), R(L, u[E(t).type]), R(V, E(t).stats?.min_level), R(y, E(t).where), R(j, E(t).idle), R(k, f[E(t).craft]?.abbr), R(M, E(t).forge), R(P, e);
								}, [() => B(E(t))]), i(e, n);
							});
							var _ = T(V), y = (e) => {
								var t = it(), F = O(t), G = O(F);
								l(G, {
									onclick: () => W(r()),
									children: (e, t) => {
										p();
										var r = U();
										b(() => R(r, `${n().length - 3} more`)), i(e, r);
									},
									$$slots: { default: !0 }
								}), a(F), a(t), i(e, t);
							};
							F(_, (e) => {
								n().length > 3 && !E(L)[r()] && e(y);
							}), a(c), i(e, c);
						}), a(c), b((e) => R(G, `Found ${e ?? ""} of ${E(t).length ?? ""}`), [() => E(t).filter((e) => e.copies.length && !e.partial).length]), i(e, n);
					}, (e, t) => {
						var n = st(), r = v(n, !0);
						b(() => R(r, E(t).message)), i(e, n);
					}), i(e, t);
				};
				F(Z, (e) => {
					E(r) && e(d);
				}), a(s), b(() => {
					Y.disabled = !E(M).length || E(D), R(X, ` ${E(M).length ?? ""} items`);
				}), _(K, () => E(n), (e) => x(n, e)), G("click", Y, function() {
					c("Set Finder", "Find"), x(L, {}, !0), x(g, {}, !0), x(r, h(E(M)));
				}), i(e, s), C();
			})(e, {});
		},
		$$slots: {
			title: !0,
			default: !0
		}
	}), C();
}
// src/modules/notepad/setFinder/mountSetFinder.svelte.js
var en = k({ visible: !0 }), $ = 0;
// src/modules/notepad/setFinder/setFinderButton.js
function tn() {
	c("Set Finder", "Open"), $ ? en.visible = !0 : $ = L(dt, {
		props: en,
		target: document.body
	});
}
function n() {
	let e = r("#pCC input.custombutton")?.parentElement;
	if (!e) return;
	let t = g({
		className: "custombutton",
		style: {
			fontFamily: "inherit",
			fontSize: "inherit"
		},
		textContent: "Set Finder"
	});
	e.append(" ", t), nn(t, tn);
}
export { n as default };

//# sourceMappingURL=setFinderButton-CVmaVKZI.js.map