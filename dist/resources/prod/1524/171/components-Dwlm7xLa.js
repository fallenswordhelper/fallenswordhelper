import { t as s } from "./getElementById-Cbk_S2nL.js";
import { t as E } from "./getElementsByClassName-atC5sv9x.js";
import { t as P } from "./partial-Dx0l5SL8.js";
import { $, B, Ct as g, F, H as e, I, L, N, R, St as f, U, V, X, a, at as _, bt as v, c as t, ct as b, et as x, ft as S, gt as C, ht as w, it as T, j as ee, l, lt as D, mt as O, o, ot as A, pt as j, q, rt as u, u as n, ut as k, vt as c, y, yt as d } from "./disclose-version-DPjHecZT.js";
import { t as z } from "./sendEvent-BICvaXZw.js";
import { t as te } from "./quickExtract-BgPj4jCR.js";
import { t as i } from "./LinkBtnBracketed-DDPphSnf.js";
import { t as ne } from "./profileComponents-De863y2A.js";
import { t as re } from "./uniq-CsJ5tKin.js";
import "./index-client-DyszaFVG.js";
import { t as m } from "./playerId-Dvy5QRm5.js";
import { t as H } from "./system-BuxcID9h.js";
import { t as ie } from "./entries-CziJT7Xb.js";
import { t as p } from "./closestTd-B127vAt2.js";
import { t as ae } from "./querySelectorArray-DJXTmWUP.js";
import { t as oe } from "./indexAjaxDoc-NX5PympK.js";
import { t as se } from "./profile-DJG4qtVZ.js";
import { t as W } from "./all-C4W50BcX.js";
import { t as ce } from "./infoBox-SZwQIBLt.js";
import { t as le } from "./_dataAccess-B1JXdQ9J.js";
import { t as ue } from "./dynamicAlert-Bv4llBvH.js";
import { t as de } from "./createDiv-BVWB432F.js";
import { t as et } from "./chunk-hylqcXCU.js";
import { t as tt } from "./regExpGroups-fcnJ3OtQ.js";
import { $ as nt } from "./constants-DcTCECZz.js";
import { t as rt } from "./querySelector-BqTxtTyp.js";
import { t as it } from "./hideQTip-DFnp4Eit.js";
import { t as at } from "./onclick-CPLOaS-S.js";
// node_modules/svelte/src/reactivity/map.js
var G = class extends Map {
	#e = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ O(0);
	#n = /* @__PURE__ */ O(0);
	#r = X || -1;
	constructor(e) {
		if (super(), e) {
			for (var [t, n] of e) super.set(t, n);
			this.#n.v = super.size;
		}
	}
	#i(e) {
		return X === this.#r ? /* @__PURE__ */ O(e) : j(e);
	}
	has(e) {
		var t = this.#e, n = t.get(e);
		if (n === void 0) {
			if (super.has(e)) n = this.#i(0), t.set(e, n);
			else return q(this.#t), !1;
		}
		return q(n), !0;
	}
	forEach(e, t) {
		q(this.#t), super.forEach(e, t);
	}
	get(e) {
		var t = this.#e, n = t.get(e);
		if (n === void 0) {
			if (super.has(e)) n = this.#i(0), t.set(e, n);
			else {
				q(this.#t);
				return;
			}
		}
		return q(n), super.get(e);
	}
	getOrInsert(e, t) {
		return super.has(e) || this.set(e, t), this.get(e);
	}
	getOrInsertComputed(e, t) {
		if (typeof t != "function") throw TypeError("callback must be a function");
		return super.has(e) || (b(this.#t), this.set(e, t(e))), this.get(e);
	}
	set(e, t) {
		var n = this.#e.get(e), r = super.get(e), B = super.has(e);
		b(this.#t);
		var g = super.set(e, t);
		return B && r === t || ($ && D(), B ? n !== void 0 && w(n) : C(this.#n, super.size), w(this.#t), $ && k()), g;
	}
	delete(e) {
		var t = this.#e, n = t.get(e);
		b(this.#t);
		var r = super.delete(e);
		return r && ($ && D(), n !== void 0 && (t.delete(e), C(n, -1)), C(this.#n, super.size), w(this.#t), $ && k()), r;
	}
	clear() {
		if (b(this.#t), super.size !== 0) {
			super.clear();
			var e = this.#e;
			$ && D(), C(this.#n, 0);
			for (var t of e.values()) C(t, -1);
			e.clear(), w(this.#t), $ && k();
		}
	}
	keys() {
		return q(this.#n), super.keys();
	}
	values() {
		return q(this.#t), super.values();
	}
	entries() {
		return q(this.#t), super.entries();
	}
	[Symbol.iterator]() {
		return this.entries();
	}
	get size() {
		return q(this.#n), super.size;
	}
}, 
// src/modules/profile/components/componentsStore.js
K = n(new G()), ot = t(K, (e) => [...e].reduce((e, [, t]) => e + (t.get("del")?.length ?? 0), 0)), 
// src/modules/profile/components/CountRow.svelte
st = e("<td class=\"compSumSpin\"><span class=\"fshSpinner fshSpinner12\"></span></td>"), ct = e("<td><!></td>"), lt = e("<tr><td><img class=\"tip-dynamic\" alt=\"component\"/></td><td> </td><!></tr>"), ut = e("<tr><td class=\"compDel svelte-1phdchv\" colspan=\"3\">Deleted</td></tr>");
function dt(e, t) {
	v(t, !0);
	let [n, r] = a(), s = c(() => o(K, "$compStore", n).get(t.itemId)), I = !0, L = m();
	function N() {
		I && (I = !1, z("components", "delType"), t.dispatchDelType(t.itemId));
	}
	var X = V(), E = T(X), b = (e) => {
		var t = lt(), n = u(t), r = _(n), I = A(n), V = _(I, !0), X = A(I), a = (e) => {
			var t = st();
			B(e, t);
		}, v = c(() => q(s).get("delPending")), E = (e) => {
			var t = ct(), n = u(t);
			i(n, {
				onclick: N,
				children: (e, t) => {
					f();
					var n = U("Del");
					B(e, n);
				},
				$$slots: { default: !0 }
			}), g(t), B(e, t);
		};
		F(X, (e) => {
			q(v) ? e(a) : e(E, -1);
		}), g(t), x((e, t, n) => {
			y(r, "src", e), y(r, "data-tipped", t), R(V, n);
		}, [
			() => ((e) => `${H}items/${e.get("b")}.gif`)(q(s)),
			() => ((e) => `fetchitem.php?item_id=${e.get("b")}&inv_id=${e.get("a")}&t=2&p=${L}&vcode=${e.get("v")}`)(q(s)),
			() => q(s).get("del").length
		]), B(e, t);
	}, S = c(() => q(s).get("del").length), C = (e) => {
		var t = ut();
		B(e, t);
	};
	F(E, (e) => {
		q(S) ? e(b) : e(C, -1);
	}), B(e, X), d(), r();
}
// src/modules/profile/components/getAsyncData.js
async function en(e) {
	let t = await e();
	if (!t?.s) throw Error(t?.e?.message ?? "Unknown Error");
	return t;
}
// src/modules/profile/components/Count.svelte
var tn = e("<div><table class=\"fshTblCenter\"><thead><tr><th colspan=\"3\">Component Summary</th></tr><tr><th>Total:</th><th colspan=\"2\"> </th></tr></thead><tbody></tbody></table></div>"), nn = e("<p style=\"color: red\"> </p>"), rn = e("<div class=\"compSumSpin\"><span class=\"fshSpinner fshSpinner12\"></span></div>"), 
// src/modules/profile/components/Components.svelte
M = e("<div><!></div>"), an = e("<div><svelte-css-wrapper style=\"display: contents\"><!></svelte-css-wrapper></div>"), on = e("<div class=\"fshCenter\"><!> <!> <div><!></div> <!></div>");
function sn(e, t) {
	v(t, !0);
	let n = O(void 0), r = O(void 0), s = !0, L = !0, X = !0;
	function E() {
		s && (s = !1, z("components", "enableQuickDel"), S(n, !0), t.dispatchQuickDel());
	}
	function b() {
		L && (L = !1, z("components", "countComponents"), S(r, !0));
	}
	function C() {
		X && (X = !1, z("components", "deleteAllVisible"), t.dispatchDelete());
	}
	var w = on(), l = u(w), D = (e) => {
		var t = M(), n = u(t);
		i(n, {
			onclick: E,
			children: (e, t) => {
				f();
				var n = U("Enable Quick Del");
				B(e, n);
			},
			$$slots: { default: !0 }
		}), g(t), B(e, t);
	};
	F(l, (e) => {
		q(n) || e(D);
	});
	var j = A(l, 2), P = (e) => {
		var t = M(), n = u(t);
		i(n, {
			onclick: b,
			children: (e, t) => {
				f();
				var n = U("Count Components");
				B(e, n);
			},
			$$slots: { default: !0 }
		}), g(t), B(e, t);
	}, k = (e) => {
		(function(e, t) {
			v(t, !0);
			let [n, r] = a();
			var F = V(), s = T(F);
			I(s, async function() {
				let e = await en(ne);
				return {
					rollup: function(e) {
						let t = new G(re(e, "b").map((t) => [t.b, function(e) {
							return new G(ie(e));
						}({
							...t,
							del: e.filter(({ b: e }) => e === t.b).map(({ a: e }) => e),
							delPending: !1
						})]));
						return K.set(t), [...t.keys()];
					}(e.r),
					maxComp: e.h?.p.find(({ k: e }) => e === 56)?.v
				};
			}, (e) => {
				var t = rn();
				B(e, t);
			}, (e, r) => {
				var F = c(() => {
					var { rollup: e, maxComp: t } = q(r);
					return {
						rollup: e,
						maxComp: t
					};
				}), s = c(() => q(F).rollup), I = c(() => q(F).maxComp), L = tn(), N = u(L), f = u(N), U = A(u(f)), V = A(u(U)), X = _(V);
				g(U), g(f);
				var a = A(f);
				ee(a, 20, () => q(s), (e) => e, (e, n) => {
					dt(e, {
						get dispatchDelType() {
							return t.dispatchDelType;
						},
						get itemId() {
							return n;
						}
					});
				}), g(a), g(N), g(L), x(() => R(X, `${o(ot, "$total", n) ?? ""} / ${q(I) ?? ""}`)), B(e, L);
			}, (e, t) => {
				var n = nn(), r = _(n, !0);
				x(() => R(r, q(t).message)), B(e, n);
			}), B(e, F), d(), r();
		})(e, { get dispatchDelType() {
			return t.dispatchDelType;
		} });
	};
	F(j, (e) => {
		q(r) ? e(k, -1) : e(P);
	});
	var y = A(j, 2), m = u(y);
	i(m, {
		onclick: function() {
			z("components", "insertQuickExtract"), te();
		},
		children: (e, t) => {
			f();
			var n = U("Quick Extract");
			B(e, n);
		},
		$$slots: { default: !0 }
	}), g(y);
	var H = A(y, 2), p = (e) => {
		var t = an(), n = u(t);
		N(n, () => ({ "--button-color": "red" })), i(n.lastChild, {
			onclick: C,
			children: (e, t) => {
				f();
				var n = U("Delete All Visible");
				B(e, n);
			},
			$$slots: { default: !0 }
		}), g(n), g(t), B(e, t);
	};
	F(H, (e) => {
		q(n) && e(p);
	}), g(w), B(e, w), d();
}
// src/modules/app/profile/destroycomponent.js
function cn(e) {
	return se({
		subcmd: "destroycomponent",
		removeIndex: e
	});
}
async function ln(e) {
	let t = await oe({
		cmd: "profile",
		subcmd: "destroycomponent",
		component_id: e
	});
	return t ? (
	// src/modules/_dataAccess/daDestroyComponent.js
	function(e, t) {
		let n = ce(t);
		return {
			r: n === "Component destroyed." ? 0 : 1,
			m: n,
			c: e
		};
	})(e, t) : { s: !1 };
}
async function un(e) {
	return function(e) {
		let t = e.filter((e) => e.r === 0), n = e.filter((e) => e.r === 1);
		return t.length > 0 ? {
			r: t.map((e) => e.c),
			s: !0
		} : n.length > 0 ? {
			e: { message: n[0].m },
			s: !1
		} : {
			e: { message: e[0].m },
			s: !1
		};
	}(await W(e.map(ln)));
}
function J(e, t) {
	{
		let n = t, r = e;
		K.update((e) => (e.get(n)?.set("delPending", r), e));
	}
}
var dn = (e) => e.forEach(([e]) => e?.children[0]?.remove()), er = (e) => e.map(([e]) => [e, function(e) {
	if (!e) return;
	let t = e.children[0];
	return t.replaceWith(de({
		className: "compSumSpin",
		innerHTML: "<span class=\"fshSpinner fshSpinner12\"></span>"
	})), t;
}(e)]), tr = ([, e]) => e, Y = (e) => re(e.map(tr)), h = ([, , e]) => e, nr = (e) => Y(e).map((t) => [t, e.filter(([, e]) => e === t).map(h)]), rr = (e) => function(e, t) {
	K.update((n) => ((
	// src/modules/profile/components/deleteBatch.js
	function(e, t) {
		if (!t) return;
		let n = t.get("del").filter((t) => !e.includes(t));
		t.set("del", n);
	})(t, n.get(e)), n));
}(...e);
async function ir(e) {
	let t = er(e), n = await function(e) {
		return le(cn, un, e);
	}(e.map(h));
	n?.s ? (nr(e).forEach(rr), dn(t)) : (ue(n?.e?.message ?? "Unknown Error"), t.forEach(([e, t]) => {
		t && e.children[0].replaceWith(t);
	}));
}
async function Z(e) {
	let t = Y(e);
	t.forEach(P(J, !0)), await W(et(30, e).map(ir)), t.forEach(P(J, !1));
}
// src/modules/profile/components/getProps.js
function Q(e) {
	let { itemId: t, invId: n } = tt(nt, e.dataset.tipped);
	return [Number(t), Number(n)];
}
// src/modules/profile/components/dispatchDelete.js
var ar = (e) => [p(e), ...Q(e)];
function or(e) {
	Z(ae("img", e).map(ar));
}
// src/modules/profile/components/dispatchDelType.js
var sr = (e) => l(K).get(e).get("del"), cr = (e, t) => p(rt(`img[data-tipped*="&inv_id=${t}&"]`, e));
function lr(e, t) {
	Z(sr(t).map((n) => [
		cr(e, n),
		t,
		n
	]));
}
// src/modules/profile/components/dispatchQuickDel.js
function ur(e) {
	e.target.tagName === "IMG" && (e.preventDefault(), z("components", "quickDel"), it(e.target), Z([[p(e.target), ...Q(e.target)]]));
}
function dr(e) {
	e.classList.add("fshQuickDel"), at(e, ur);
}
function r() {
	let e = (
	// src/modules/profile/components/components.js
	function() {
		let e = s("profileRightColumn"), t = E("inventory-table", e);
		if (t.length === 2) return t[1];
	})();
	e && L(sn, {
		props: {
			dispatchDelete: P(or, e),
			dispatchDelType: P(lr, e),
			dispatchQuickDel: P(dr, e)
		},
		target: e.parentNode
	});
}
export { r as default };

//# sourceMappingURL=components-Dwlm7xLa.js.map