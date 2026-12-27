import { B as e, Ct as t, F as n, G, H as i, L, R, St as s, U, V, W, at as d, bt as f, et as p, ft as m, it as h, j, mt as _, ot as v, q as C, r, rt as x, st as S, y, yt as w } from "./disclose-version-DPjHecZT.js";
import { t as T } from "./sendEvent-BICvaXZw.js";
import { n as E, t as D } from "./view-DJ527ynU.js";
import { t as O } from "./ModalTitled-GKK7R9wh.js";
import { r as k } from "./now-DlWxc2Pp.js";
import { t as A } from "./addCommas-BmLUa77J.js";
import { t as g } from "./system-BuxcID9h.js";
// src/modules/notepad/mercs/Mercs.svelte
var M = i("<button class=\"custombutton svelte-prywca\" type=\"button\"> </button>"), N = i("<button class=\"custombutton svelte-prywca\" type=\"button\">Accept Offer</button> &nbsp; <button class=\"custombutton svelte-prywca\" type=\"button\">Decline Offer</button>", 1), ee = i("<div class=\"merc svelte-prywca\"><div><b> </b></div> <div><img alt=\"alt\" height=\"125\" width=\"125\"/></div> <div class=\"offer svelte-prywca\"><div class=\"svelte-prywca\">Hire Price:</div> <div class=\"svelte-prywca\"><b> </b> <img alt=\"Gold\" class=\"gold svelte-prywca\"/></div> <div class=\"svelte-prywca\">Hire Time:</div> <div class=\"svelte-prywca\"><b> </b> hour(s)</div> <div class=\"svelte-prywca\">Offer Time Left:</div> <div class=\"svelte-prywca\"><b> </b> hour(s) <b> </b> min(s)</div></div></div> <div class=\"attribs svelte-prywca\"><div>Level:</div> <div> </div> <div>Classification:</div> <div> </div> <div>Type:</div> <div> </div> <div>Attack:</div> <div> </div> <div>Defense:</div> <div> </div> <div>Armor:</div> <div> </div> <div>HP:</div> <div> </div> <div>Damage:</div> <div> </div></div>", 1), P = i("<div class=\"no-offer svelte-prywca\">Your expedition returned without finding any mercenaries.</div>"), F = i("<div class=\"active-merc svelte-prywca\"><div><b> </b></div> <div><img alt=\"alt\" class=\"tip-static\" height=\"125\" width=\"125\"/></div> <div>Time Remaining</div> <div><b> </b> hour(s) <b> </b> min(s)</div> <div class=\"disband svelte-prywca\"><button class=\"custombutton svelte-prywca\" type=\"button\">Disband</button></div></div>"), I = i("<div class=\"no-active svelte-prywca\">[ no active mercenaries ]</div>"), a = i("<div class=\"merc-hunter svelte-prywca\"><div class=\"top-div svelte-prywca\">(<b> </b> available for hire)</div> <div class=\"button-div svelte-prywca\"><!></div> <div class=\"result-div svelte-prywca\"><div class=\"cols svelte-prywca\"><!> <!> <div class=\"auto-decline svelte-prywca\"></div></div></div> <div class=\"active-title svelte-prywca\"><b>Active Mercenaries</b></div> <div class=\"lower-div svelte-prywca\"><div class=\"active svelte-prywca\"><!></div></div></div>");
function o(i, L) {
	f(L, !0);
	let W = [
		"Normal",
		"Champion",
		"Elite",
		"Super Elite",
		"Titan",
		"Legendary"
	], o = [
		"Human",
		"Vermin",
		"Undead",
		"Dragon",
		"Greenskin",
		"Demon",
		"Golem",
		"Dwarf",
		"Feline",
		"Elf",
		"Avian",
		"Aquatic",
		"Plant",
		"Canine",
		"Reptile",
		"Beast",
		"Mechanical",
		"Mounted",
		"Magical"
	], z = r(L, "visible", 15, !0), B = _(1), l = _(0), H = _(0), c = _("?"), u = _("?"), b = _(S([]));
	async function K() {
		T("mercs", "doDecline"), m(B, 1), await E({ subcmd2: "declineoffer" }), m(l, 0), m(B, 0);
	}
	let q = (e) => ({
		...e,
		...function(e) {
			let t = Math.floor((e - k()) / 60), n = Math.floor(t / 60);
			return t %= 60, {
				hours: n,
				mins: t
			};
		}(e.expires)
	});
	async function J() {
		T("mercs", "doAccept"), m(B, 1);
		let e = await E({ subcmd2: "acceptoffer" });
		m(b, [...C(b), q({
			...C(l),
			expires: e.r.expires
		})], !0), m(c, e.r.mercs_available.toString(), !0), m(l, 0), m(B, 0);
	}
	function Y(e) {
		m(l, q(e.r), !0), m(B, 0);
	}
	async function X() {
		T("mercs", "getOffer"), m(B, 1), m(H, 0);
		let e = await E({ subcmd2: "search" });
		e.r ? Y(e) : (m(l, 0), m(H, 1), m(B, 0));
	}
	async function Z(e) {
		T("mercs", "doDisband"), m(B, 1), await (
		// src/modules/app/guild/mercs/disband.js
		function(e) {
			return E({
				subcmd2: "disband",
				merc_id: e
			});
		})(e), m(b, C(b).filter(({ id: t }) => t !== e), !0), m(B, 0);
	}
	(async function() {
		let e = await D();
		m(b, e.r.mercs?.map(q) || [], !0), m(c, e.r.mercs_available.toString(), !0), m(u, e.r.gold.toString(), !0), e.r.offer ? Y({ r: e.r.offer }) : m(B, 0);
	})(), O(i, {
		close: function() {
			T("mercs", "close"), z(!1);
		},
		get visible() {
			return z();
		},
		title: (t) => {
			s();
			var n = U("Merc Hunter");
			e(t, n);
		},
		children: (i, L) => {
			var U = a(), f = x(U), m = v(x(f)), _ = d(m, !0);
			s(), t(f);
			var r = v(f, 2), S = x(r), w = (t) => {
				var n = M(), i = d(n);
				p(() => {
					n.disabled = C(B), R(i, `Send Expedition (${C(u) ?? ""}g)`);
				}), G("click", n, X), e(t, n);
			}, T = (t) => {
				var n = N(), i = h(n), L = v(i, 2);
				p(() => {
					i.disabled = C(B), L.disabled = C(B);
				}), G("click", i, J), G("click", L, K), e(t, n);
			};
			n(S, (e) => {
				C(l) ? e(T, -1) : e(w);
			}), t(r);
			var E = v(r, 2), D = x(E), O = x(D), k = (n) => {
				var G = ee(), i = h(G), L = x(i), U = x(L), V = d(U, !0);
				t(L);
				var f = v(L, 2), m = d(f), j = v(f, 2), _ = v(x(j), 2), r = x(_), S = d(r, !0), w = v(r, 2);
				t(_);
				var T = v(_, 4), E = x(T), D = d(E, !0);
				s(), t(T);
				var O = v(T, 4), k = x(O), M = d(k, !0), N = v(k, 2), P = d(N, !0);
				s(), t(O), t(j), t(i);
				var F = v(i, 2), I = v(x(F), 2), a = d(I, !0), z = v(I, 4), B = d(z, !0), H = v(z, 4), c = d(H, !0), u = v(H, 4), b = d(u, !0), K = v(u, 4), q = d(K, !0), J = v(K, 4), Y = d(J, !0), X = v(J, 4), Z = d(X, !0), Q = v(X, 4), $ = d(Q, !0);
				t(F), p((e) => {
					R(V, C(l).name), y(m, "src", `${g ?? ""}mercs/${C(l).id ?? ""}.png`), R(S, e), y(w, "src", `${g ?? ""}currency/0.png`), R(D, C(l).hire_time / 3600), R(M, C(l).hours), R(P, C(l).mins), R(a, C(l).level), R(B, o[C(l).class]), R(c, W[C(l).type]), R(b, C(l).attributes[0].value), R(q, C(l).attributes[1].value), R(Y, C(l).attributes[2].value), R(Z, C(l).attributes[3].value), R($, C(l).attributes[4].value);
				}, [() => A(C(l).gold)]), e(n, G);
			};
			n(O, (e) => {
				C(l) && e(k);
			});
			var z = v(O, 2), q = (t) => {
				var n = P();
				e(t, n);
			};
			n(z, (e) => {
				C(H) && e(q);
			}), s(2), t(D), t(E);
			var Y = v(E, 4), Q = x(Y), $ = x(Q), te = (n) => {
				var i = V(), L = h(i);
				j(L, 17, () => C(b), ({ attributes: e, class: t, id: n, level: G, name: i, type: L, hours: R, mins: s }) => n, (n, i) => {
					let L = () => C(i).attributes, U = () => C(i).id, V = () => C(i).name;
					var f = F(), m = x(f), h = x(m), j = d(h, !0);
					t(m);
					var _ = v(m, 2), r = d(_), S = v(_, 4), w = x(S), T = d(w, !0), E = v(w, 2), D = d(E, !0);
					s(), t(S);
					var O = v(S, 2), k = d(O);
					t(f), p(() => {
						R(j, V()), y(r, "data-tipped", `<div style="column-gap: 2px; display: grid;
                    grid-template-columns: repeat(2, 1fr);">
                    <div>Name:</div><div>${V() ?? ""}</div>
                      <div>Level:</div><div>${C(i).level ?? ""}</div>
                      <div>Classification:</div><div>${o[C(i).class] ?? ""}</div>
                      <div>Type:</div><div>${W[C(i).type] ?? ""}</div>
                      <div>Attack:</div><div>${L()[0].value ?? ""}</div>
                      <div>Defense:</div><div>${L()[1].value ?? ""}</div>
                      <div>Armor:</div><div>${L()[2].value ?? ""}</div>
                      <div>HP:</div><div>${L()[3].value ?? ""}</div>
                      <div>Damage:</div><div>${L()[4].value ?? ""}</div>
                      </div>`), y(r, "src", `${g ?? ""}mercs/${U() ?? ""}.png`), R(T, C(i).hours), R(D, C(i).mins), k.disabled = C(B);
					}), G("click", k, () => Z(U())), e(n, f);
				}), e(n, i);
			}, ne = (t) => {
				var n = I();
				e(t, n);
			};
			n($, (e) => {
				C(b).length ? e(te) : e(ne, -1);
			}), t(Q), t(Y), t(U), p(() => R(_, C(c))), e(i, U);
		},
		$$slots: {
			title: !0,
			default: !0
		}
	}), w();
}
W(["click"]);
// src/modules/notepad/mercs/mountMercs.svelte.js
var z = S({ visible: !0 }), B = 0;
function l() {
	B ? z.visible = !0 : B = L(o, {
		props: z,
		target: document.body
	});
}
export { l as default };

//# sourceMappingURL=mountMercs.svelte-D8sitFf2.js.map