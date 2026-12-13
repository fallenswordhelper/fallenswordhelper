import { $ as e, B as t, F as n, G as r, H as i, L as a, R as o, St as s, U as c, V as l, W as u, _t as d, at as f, dt as p, it as m, j as h, nt as g, ot as _, pt as v, q as y, r as b, rt as x, vt as S, xt as C, y as w } from "./disclose-version-VpsR00ry.js";
import { t as T } from "./sendEvent-PavwS0SR.js";
import { n as E, t as D } from "./view-Ds99LpOi.js";
import { t as O } from "./ModalTitled-Pvtx9iVz.js";
import { r as k } from "./now-DlWxc2Pp.js";
import { t as A } from "./addCommas-BmLUa77J.js";
import { t as j } from "./system-BuxcID9h.js";
// src/modules/app/guild/mercs/accept.js
function M() {
	return E({ subcmd2: "acceptoffer" });
}
// src/modules/app/guild/mercs/decline.js
function N() {
	return E({ subcmd2: "declineoffer" });
}
// src/modules/app/guild/mercs/disband.js
function P(e) {
	return E({
		subcmd2: "disband",
		merc_id: e
	});
}
// src/modules/app/guild/mercs/search.js
function F() {
	return E({ subcmd2: "search" });
}
// src/modules/notepad/mercs/Mercs.svelte
var I = i("<button class=\"custombutton svelte-prywca\" type=\"button\"> </button>"), L = i("<button class=\"custombutton svelte-prywca\" type=\"button\">Accept Offer</button> &nbsp; <button class=\"custombutton svelte-prywca\" type=\"button\">Decline Offer</button>", 1), ee = i("<div class=\"merc svelte-prywca\"><div><b> </b></div> <div><img alt=\"alt\" height=\"125\" width=\"125\"/></div> <div class=\"offer svelte-prywca\"><div class=\"svelte-prywca\">Hire Price:</div> <div class=\"svelte-prywca\"><b> </b> <img alt=\"Gold\" class=\"gold svelte-prywca\"/></div> <div class=\"svelte-prywca\">Hire Time:</div> <div class=\"svelte-prywca\"><b> </b> hour(s)</div> <div class=\"svelte-prywca\">Offer Time Left:</div> <div class=\"svelte-prywca\"><b> </b> hour(s) <b> </b> min(s)</div></div></div> <div class=\"attribs svelte-prywca\"><div>Level:</div> <div> </div> <div>Classification:</div> <div> </div> <div>Type:</div> <div> </div> <div>Attack:</div> <div> </div> <div>Defense:</div> <div> </div> <div>Armor:</div> <div> </div> <div>HP:</div> <div> </div> <div>Damage:</div> <div> </div></div>", 1), R = i("<div class=\"no-offer svelte-prywca\">Your expedition returned without finding any mercenaries.</div>"), z = i("<div class=\"active-merc svelte-prywca\"><div><b> </b></div> <div><img alt=\"alt\" class=\"tip-static\" height=\"125\" width=\"125\"/></div> <div>Time Remaining</div> <div><b> </b> hour(s) <b> </b> min(s)</div> <div class=\"disband svelte-prywca\"><button class=\"custombutton svelte-prywca\" type=\"button\">Disband</button></div></div>"), B = i("<div class=\"no-active svelte-prywca\">[ no active mercenaries ]</div>"), V = i("<div class=\"merc-hunter svelte-prywca\"><div class=\"top-div svelte-prywca\">(<b> </b> available for hire)</div> <div class=\"button-div svelte-prywca\"><!></div> <div class=\"result-div svelte-prywca\"><div class=\"cols svelte-prywca\"><!> <!> <div class=\"auto-decline svelte-prywca\"></div></div></div> <div class=\"active-title svelte-prywca\"><b>Active Mercenaries</b></div> <div class=\"lower-div svelte-prywca\"><div class=\"active svelte-prywca\"><!></div></div></div>");
function H(i, a) {
	S(a, !0);
	let u = [
		"Normal",
		"Champion",
		"Elite",
		"Super Elite",
		"Titan",
		"Legendary"
	], E = [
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
	], H = b(a, "visible", 15, !0), U = v(1), W = v(0), G = v(0), K = v("?"), q = v("?"), J = v(_([]));
	function Y() {
		T("mercs", "close"), H(!1);
	}
	function X() {
		p(W, 0), p(G, 1), p(U, 0);
	}
	async function Z() {
		T("mercs", "doDecline"), p(U, 1), await N(), p(W, 0), p(U, 0);
	}
	function Q(e) {
		let t = Math.floor((e - k()) / 60), n = Math.floor(t / 60);
		return t %= 60, {
			hours: n,
			mins: t
		};
	}
	let $ = (e) => ({
		...e,
		...Q(e.expires)
	});
	async function te() {
		T("mercs", "doAccept"), p(U, 1);
		let e = await M();
		p(J, [...y(J), $({
			...y(W),
			expires: e.r.expires
		})], !0), p(K, e.r.mercs_available.toString(), !0), p(W, 0), p(U, 0);
	}
	function ne(e) {
		p(W, $(e.r), !0), p(U, 0);
	}
	async function re() {
		T("mercs", "getOffer"), p(U, 1), p(G, 0);
		let e = await F();
		e.r ? ne(e) : X();
	}
	async function ie(e) {
		T("mercs", "doDisband"), p(U, 1), await P(e), p(J, y(J).filter(({ id: t }) => t !== e), !0), p(U, 0);
	}
	async function ae() {
		let e = await D();
		p(J, e.r.mercs?.map($) || [], !0), p(K, e.r.mercs_available.toString(), !0), p(q, e.r.gold.toString(), !0), e.r.offer ? ne({ r: e.r.offer }) : p(U, 0);
	}
	ae(), O(i, {
		close: Y,
		get visible() {
			return H();
		},
		title: (e) => {
			C();
			var n = c("Merc Hunter");
			t(e, n);
		},
		children: (i, a) => {
			var c = V(), d = g(c), p = f(g(d)), _ = m(p, !0);
			C(), s(d);
			var v = f(d, 2), b = g(v), S = (n) => {
				var i = I(), a = m(i);
				e(() => {
					i.disabled = y(U), o(a, `Send Expedition (${y(q) ?? ""}g)`);
				}), r("click", i, re), t(n, i);
			}, T = (n) => {
				var i = L(), a = x(i), o = f(a, 2);
				e(() => {
					a.disabled = y(U), o.disabled = y(U);
				}), r("click", a, te), r("click", o, Z), t(n, i);
			};
			n(b, (e) => {
				y(W) ? e(T, -1) : e(S);
			}), s(v);
			var D = f(v, 2), O = g(D), k = g(O), M = (n) => {
				var r = ee(), i = x(r), a = g(i), c = g(a), l = m(c, !0);
				s(a);
				var d = f(a, 2), p = m(d), h = f(d, 2), _ = f(g(h), 2), v = g(_), b = m(v, !0), S = f(v, 2);
				s(_);
				var T = f(_, 4), D = g(T), O = m(D, !0);
				C(), s(T);
				var k = f(T, 4), M = g(k), N = m(M, !0), P = f(M, 2), F = m(P, !0);
				C(), s(k), s(h), s(i);
				var I = f(i, 2), L = f(g(I), 2), R = m(L, !0), z = f(L, 4), B = m(z, !0), V = f(z, 4), H = m(V, !0), U = f(V, 4), G = m(U, !0), K = f(U, 4), q = m(K, !0), J = f(K, 4), Y = m(J, !0), X = f(J, 4), Z = m(X, !0), Q = f(X, 4), $ = m(Q, !0);
				s(I), e((e) => {
					o(l, y(W).name), w(p, "src", `${j ?? ""}mercs/${y(W).id ?? ""}.png`), o(b, e), w(S, "src", `${j ?? ""}currency/0.png`), o(O, y(W).hire_time / 3600), o(N, y(W).hours), o(F, y(W).mins), o(R, y(W).level), o(B, E[y(W).class]), o(H, u[y(W).type]), o(G, y(W).attributes[0].value), o(q, y(W).attributes[1].value), o(Y, y(W).attributes[2].value), o(Z, y(W).attributes[3].value), o($, y(W).attributes[4].value);
				}, [() => A(y(W).gold)]), t(n, r);
			};
			n(k, (e) => {
				y(W) && e(M);
			});
			var N = f(k, 2), P = (e) => {
				var n = R();
				t(e, n);
			};
			n(N, (e) => {
				y(G) && e(P);
			}), C(2), s(O), s(D);
			var F = f(D, 4), H = g(F), Y = g(H), X = (n) => {
				var i = l(), a = x(i);
				h(a, 17, () => y(J), ({ attributes: e, class: t, id: n, level: r, name: i, type: a, hours: o, mins: s }) => n, (n, i) => {
					let a = () => y(i).attributes, c = () => y(i).class, l = () => y(i).id, d = () => y(i).level, p = () => y(i).name, h = () => y(i).type, _ = () => y(i).hours, v = () => y(i).mins;
					var b = z(), x = g(b), S = g(x), T = m(S, !0);
					s(x);
					var D = f(x, 2), O = m(D), k = f(D, 4), A = g(k), M = m(A, !0), N = f(A, 2), P = m(N, !0);
					C(), s(k);
					var F = f(k, 2), I = m(F);
					s(b), e(() => {
						o(T, p()), w(O, "data-tipped", `<div style="column-gap: 2px; display: grid;
                    grid-template-columns: repeat(2, 1fr);">
                    <div>Name:</div><div>${p() ?? ""}</div>
                      <div>Level:</div><div>${d() ?? ""}</div>
                      <div>Classification:</div><div>${E[c()] ?? ""}</div>
                      <div>Type:</div><div>${u[h()] ?? ""}</div>
                      <div>Attack:</div><div>${a()[0].value ?? ""}</div>
                      <div>Defense:</div><div>${a()[1].value ?? ""}</div>
                      <div>Armor:</div><div>${a()[2].value ?? ""}</div>
                      <div>HP:</div><div>${a()[3].value ?? ""}</div>
                      <div>Damage:</div><div>${a()[4].value ?? ""}</div>
                      </div>`), w(O, "src", `${j ?? ""}mercs/${l() ?? ""}.png`), o(M, _()), o(P, v()), I.disabled = y(U);
					}), r("click", I, () => ie(l())), t(n, b);
				}), t(n, i);
			}, Q = (e) => {
				var n = B();
				t(e, n);
			};
			n(Y, (e) => {
				y(J).length ? e(X) : e(Q, -1);
			}), s(H), s(F), s(c), e(() => o(_, y(K))), t(i, c);
		},
		$$slots: {
			title: !0,
			default: !0
		}
	}), d();
}
u(["click"]);
// src/modules/notepad/mercs/mountMercs.svelte.js
var U = _({ visible: !0 }), W = 0;
function G() {
	W ? U.visible = !0 : W = a(H, {
		props: U,
		target: document.body
	});
}
export { G as default };

//# sourceMappingURL=mountMercs.svelte-DG9RnuMj.js.map