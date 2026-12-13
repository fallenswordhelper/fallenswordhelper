import { t as e } from "./getElementById-Cbk_S2nL.js";
import { t } from "./getElementsByClassName-atC5sv9x.js";
import { t as n } from "./partial-Dx0l5SL8.js";
import { $ as r, B as i, F as a, H as o, I as s, L as c, N as l, Q as u, R as d, St as f, U as p, V as m, X as h, _t as g, a as _, at as v, c as y, ct as b, dt as x, ft as S, gt as C, ht as w, it as T, j as E, l as D, lt as O, mt as k, nt as A, o as j, pt as M, q as N, rt as P, st as F, u as ee, vt as I, xt as L, y as R } from "./disclose-version-VpsR00ry.js";
import { t as z } from "./sendEvent-PavwS0SR.js";
import { t as te } from "./quickExtract-BX2k2RLW.js";
import { t as B } from "./LinkBtnBracketed-maQKcmxO.js";
import { t as ne } from "./profileComponents-BCuHt2eM.js";
import { t as V } from "./uniq-Si6ZvuQD.js";
import "./index-client-BxxFrumx.js";
import { t as re } from "./playerId-l1HJJFYQ.js";
import { t as ie } from "./system-BuxcID9h.js";
import { t as ae } from "./entries-CziJT7Xb.js";
import { t as H } from "./closestTd-CLcyfE6K.js";
import { t as oe } from "./querySelectorArray-DpCExRwK.js";
import { t as se } from "./indexAjaxDoc-BLNvX20q.js";
import { t as ce } from "./profile-C13tzY3D.js";
import { t as U } from "./all-C4W50BcX.js";
import { t as le } from "./infoBox-C0lJ8Xwp.js";
import { t as W } from "./_dataAccess-B1JXdQ9J.js";
import { t as ue } from "./dynamicAlert-g4uPDw9u.js";
import { t as de } from "./createDiv-DF8LCUw0.js";
import { t as fe } from "./chunk-hylqcXCU.js";
import { t as pe } from "./regExpGroups-Dj2PHhPZ.js";
import { $ as me } from "./constants-U9rLdBPe.js";
import { t as he } from "./querySelector-BqTxtTyp.js";
import { t as ge } from "./hideQTip-DFnp4Eit.js";
import { t as _e } from "./onclick-DS2SxB93.js";
// node_modules/svelte/src/reactivity/map.js
var G = class extends Map {
	#e = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ M(0);
	#n = /* @__PURE__ */ M(0);
	#r = h || -1;
	constructor(e) {
		if (super(), e) {
			for (var [t, n] of e) super.set(t, n);
			this.#n.v = super.size;
		}
	}
	#i(e) {
		return h === this.#r ? /* @__PURE__ */ M(e) : S(e);
	}
	has(e) {
		var t = this.#e, n = t.get(e);
		if (n === void 0) {
			if (super.has(e)) n = this.#i(0), t.set(e, n);
			else return N(this.#t), !1;
		}
		return N(n), !0;
	}
	forEach(e, t) {
		N(this.#t), super.forEach(e, t);
	}
	get(e) {
		var t = this.#e, n = t.get(e);
		if (n === void 0) {
			if (super.has(e)) n = this.#i(0), t.set(e, n);
			else {
				N(this.#t);
				return;
			}
		}
		return N(n), super.get(e);
	}
	getOrInsert(e, t) {
		return super.has(e) || this.set(e, t), this.get(e);
	}
	getOrInsertComputed(e, t) {
		return super.has(e) || (F(this.#t), this.set(e, t(e))), this.get(e);
	}
	set(e, t) {
		var n = this.#e.get(e), r = super.get(e), i = super.has(e);
		F(this.#t);
		var a = super.set(e, t);
		return i && r === t || (u && b(), i ? n !== void 0 && k(n) : w(this.#n, super.size), k(this.#t), u && O()), a;
	}
	delete(e) {
		var t = this.#e, n = t.get(e);
		F(this.#t);
		var r = super.delete(e);
		return r && (u && b(), n !== void 0 && (t.delete(e), w(n, -1)), w(this.#n, super.size), k(this.#t), u && O()), r;
	}
	clear() {
		if (F(this.#t), super.size !== 0) {
			super.clear();
			var e = this.#e;
			u && b(), w(this.#n, 0);
			for (var t of e.values()) w(t, -1);
			e.clear(), k(this.#t), u && O();
		}
	}
	keys() {
		return N(this.#n), super.keys();
	}
	values() {
		return N(this.#t), super.values();
	}
	entries() {
		return N(this.#t), super.entries();
	}
	[Symbol.iterator]() {
		return this.entries();
	}
	get size() {
		return N(this.#n), super.size;
	}
}, K = ee(new G()), ve = y(K, (e) => [...e].reduce((e, [, t]) => e + (t.get("del")?.length ?? 0), 0)), ye = o("<td class=\"compSumSpin\"><span class=\"fshSpinner fshSpinner12\"></span></td>"), be = o("<td><!></td>"), xe = o("<tr><td><img class=\"tip-dynamic\" alt=\"component\"/></td><td> </td><!></tr>"), Se = o("<tr><td class=\"compDel svelte-1phdchv\" colspan=\"3\">Deleted</td></tr>");
function Ce(e, t) {
	I(t, !0);
	let n = () => j(K, "$compStore", o), [o, s] = _(), c = C(() => n().get(t.itemId)), l = !0, u = re(), h = (e) => `${ie}items/${e.get("b")}.gif`, y = (e) => `fetchitem.php?item_id=${e.get("b")}&inv_id=${e.get("a")}&t=2&p=${u}&vcode=${e.get("v")}`;
	function b() {
		l && (l = !1, z("components", "delType"), t.dispatchDelType(t.itemId));
	}
	var x = m(), S = P(x), w = (e) => {
		var t = xe(), n = A(t), o = T(n), s = v(n), l = T(s, !0), u = v(s), m = (e) => {
			var t = ye();
			i(e, t);
		}, g = C(() => N(c).get("delPending")), _ = (e) => {
			var t = be(), n = A(t);
			B(n, {
				onclick: b,
				children: (e, t) => {
					L();
					var n = p("Del");
					i(e, n);
				},
				$$slots: { default: !0 }
			}), f(t), i(e, t);
		};
		a(u, (e) => {
			N(g) ? e(m) : e(_, -1);
		}), f(t), r((e, t, n) => {
			R(o, "src", e), R(o, "data-tipped", t), d(l, n);
		}, [
			() => h(N(c)),
			() => y(N(c)),
			() => N(c).get("del").length
		]), i(e, t);
	}, E = C(() => N(c).get("del").length), D = (e) => {
		var t = Se();
		i(e, t);
	};
	a(S, (e) => {
		N(E) ? e(w) : e(D, -1);
	}), i(e, x), g(), s();
}
// src/modules/profile/components/getAsyncData.js
async function we(e) {
	let t = await e();
	if (!t?.s) throw Error(t?.e?.message ?? "Unknown Error");
	return t;
}
// src/modules/profile/components/Count.svelte
var Te = o("<div><table class=\"fshTblCenter\"><thead><tr><th colspan=\"3\">Component Summary</th></tr><tr><th>Total:</th><th colspan=\"2\"> </th></tr></thead><tbody></tbody></table></div>"), Ee = o("<p style=\"color: red\"> </p>"), De = o("<div class=\"compSumSpin\"><span class=\"fshSpinner fshSpinner12\"></span></div>");
function Oe(e, t) {
	I(t, !0);
	let n = () => j(ve, "$total", a), [a, o] = _();
	function c(e) {
		return new G(ae(e));
	}
	function l(e) {
		let t = new G(V(e, "b").map((t) => [t.b, c({
			...t,
			del: e.filter(({ b: e }) => e === t.b).map(({ a: e }) => e),
			delPending: !1
		})]));
		return K.set(t), [...t.keys()];
	}
	async function u() {
		let e = await we(ne);
		return {
			rollup: l(e.r),
			maxComp: e.h?.p.find(({ k: e }) => e === 56)?.v
		};
	}
	var p = m(), h = P(p);
	s(h, u, (e) => {
		var t = De();
		i(e, t);
	}, (e, a) => {
		var o = C(() => {
			var { rollup: e, maxComp: t } = N(a);
			return {
				rollup: e,
				maxComp: t
			};
		}), s = C(() => N(o).rollup), c = C(() => N(o).maxComp), l = Te(), u = A(l), p = A(u), m = v(A(p)), h = v(A(m)), g = T(h);
		f(m), f(p);
		var _ = v(p);
		E(_, 20, () => N(s), (e) => e, (e, n) => {
			Ce(e, {
				get dispatchDelType() {
					return t.dispatchDelType;
				},
				get itemId() {
					return n;
				}
			});
		}), f(_), f(u), f(l), r(() => d(g, `${n() ?? ""} / ${N(c) ?? ""}`)), i(e, l);
	}, (e, t) => {
		var n = Ee(), a = T(n, !0);
		r(() => d(a, N(t).message)), i(e, n);
	}), i(e, p), g(), o();
}
// src/modules/profile/components/Components.svelte
var q = o("<div><!></div>"), ke = o("<div><svelte-css-wrapper style=\"display: contents\"><!></svelte-css-wrapper></div>"), Ae = o("<div class=\"fshCenter\"><!> <!> <div><!></div> <!></div>");
function je(e, t) {
	I(t, !0);
	let n = M(void 0), r = M(void 0), o = !0, s = !0, c = !0;
	function u() {
		o && (o = !1, z("components", "enableQuickDel"), x(n, !0), t.dispatchQuickDel());
	}
	function d() {
		s && (s = !1, z("components", "countComponents"), x(r, !0));
	}
	function m() {
		z("components", "insertQuickExtract"), te();
	}
	function h() {
		c && (c = !1, z("components", "deleteAllVisible"), t.dispatchDelete());
	}
	var _ = Ae(), y = A(_), b = (e) => {
		var t = q(), n = A(t);
		B(n, {
			onclick: u,
			children: (e, t) => {
				L();
				var n = p("Enable Quick Del");
				i(e, n);
			},
			$$slots: { default: !0 }
		}), f(t), i(e, t);
	};
	a(y, (e) => {
		N(n) || e(b);
	});
	var S = v(y, 2), C = (e) => {
		var t = q(), n = A(t);
		B(n, {
			onclick: d,
			children: (e, t) => {
				L();
				var n = p("Count Components");
				i(e, n);
			},
			$$slots: { default: !0 }
		}), f(t), i(e, t);
	}, w = (e) => {
		Oe(e, { get dispatchDelType() {
			return t.dispatchDelType;
		} });
	};
	a(S, (e) => {
		N(r) ? e(w, -1) : e(C);
	});
	var T = v(S, 2), E = A(T);
	B(E, {
		onclick: m,
		children: (e, t) => {
			L();
			var n = p("Quick Extract");
			i(e, n);
		},
		$$slots: { default: !0 }
	}), f(T);
	var D = v(T, 2), O = (e) => {
		var t = ke(), n = A(t);
		l(n, () => ({ "--button-color": "red" })), B(n.lastChild, {
			onclick: h,
			children: (e, t) => {
				L();
				var n = p("Delete All Visible");
				i(e, n);
			},
			$$slots: { default: !0 }
		}), f(n), f(t), i(e, t);
	};
	a(D, (e) => {
		N(n) && e(O);
	}), f(_), i(e, _), g();
}
// src/modules/app/profile/destroycomponent.js
function Me(e) {
	return ce({
		subcmd: "destroycomponent",
		removeIndex: e
	});
}
// src/modules/_dataAccess/daDestroyComponent.js
function Ne(e, t) {
	let n = le(t);
	return {
		r: n === "Component destroyed." ? 0 : 1,
		m: n,
		c: e
	};
}
async function Pe(e) {
	let t = await se({
		cmd: "profile",
		subcmd: "destroycomponent",
		component_id: e
	});
	return t ? Ne(e, t) : { s: !1 };
}
function Fe(e) {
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
}
async function Ie(e) {
	return Fe(await U(e.map(Pe)));
}
function Le(e) {
	return W(Me, Ie, e);
}
// src/modules/profile/components/deleteBatch.js
function Re(e, t) {
	if (!t) return;
	let n = t.get("del").filter((t) => !e.includes(t));
	t.set("del", n);
}
function ze(e, t) {
	K.update((n) => (Re(t, n.get(e)), n));
}
function Be(e, t, n) {
	K.update((r) => (r.get(e)?.set(t, n), r));
}
function Ve(e) {
	if (!e) return;
	let t = e.children[0];
	return t.replaceWith(de({
		className: "compSumSpin",
		innerHTML: "<span class=\"fshSpinner fshSpinner12\"></span>"
	})), t;
}
function J(e, t) {
	Be(t, "delPending", e);
}
function He(e) {
	e.forEach(([e, t]) => {
		t && e.children[0].replaceWith(t);
	});
}
var Ue = (e) => e.forEach(([e]) => e?.children[0]?.remove()), We = (e) => e.map(([e]) => [e, Ve(e)]), Ge = ([, e]) => e, Y = (e) => V(e.map(Ge)), X = ([, , e]) => e, Ke = (e) => Y(e).map((t) => [t, e.filter(([, e]) => e === t).map(X)]), Z = (e) => ze(...e);
async function qe(e) {
	let t = We(e), n = await Le(e.map(X));
	n?.s ? (Ke(e).forEach(Z), Ue(t)) : (ue(n?.e?.message ?? "Unknown Error"), He(t));
}
async function Q(e) {
	let t = Y(e);
	t.forEach(n(J, !0)), await U(fe(30, e).map(qe)), t.forEach(n(J, !1));
}
// src/modules/profile/components/getProps.js
function $(e) {
	let { itemId: t, invId: n } = pe(me, e.dataset.tipped);
	return [Number(t), Number(n)];
}
// src/modules/profile/components/dispatchDelete.js
var Je = (e) => [H(e), ...$(e)];
function Ye(e) {
	Q(oe("img", e).map(Je));
}
// src/modules/profile/components/dispatchDelType.js
var Xe = (e) => D(K).get(e).get("del"), Ze = (e, t) => H(he(`img[data-tipped*="&inv_id=${t}&"]`, e));
function Qe(e, t) {
	Q(Xe(t).map((n) => [
		Ze(e, n),
		t,
		n
	]));
}
// src/modules/profile/components/dispatchQuickDel.js
function $e(e) {
	e.target.tagName === "IMG" && (e.preventDefault(), z("components", "quickDel"), ge(e.target), Q([[H(e.target), ...$(e.target)]]));
}
function et(e) {
	e.classList.add("fshQuickDel"), _e(e, $e);
}
// src/modules/profile/components/components.js
function tt() {
	let n = e("profileRightColumn"), r = t("inventory-table", n);
	if (r.length === 2) return r[1];
}
function nt() {
	let e = tt();
	e && c(je, {
		props: {
			dispatchDelete: n(Ye, e),
			dispatchDelType: n(Qe, e),
			dispatchQuickDel: n(et, e)
		},
		target: e.parentNode
	});
}
export { nt as default };

//# sourceMappingURL=components-Cw4OZWGg.js.map