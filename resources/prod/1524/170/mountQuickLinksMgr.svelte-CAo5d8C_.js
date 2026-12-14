import { $ as e, B as t, G as n, H as r, K as i, L as a, M as o, R as s, St as c, T as l, W as u, Z as d, _ as f, _t as p, at as m, dt as h, f as g, h as _, it as v, j as y, nt as b, ot as x, pt as S, q as C, r as w, rt as T, v as E, vt as D, xt as O } from "./disclose-version-VpsR00ry.js";
import { t as k } from "./sendEvent-DH5ZvYwi.js";
import { t as A } from "./ModalTabbed-DhviRtfQ.js";
import { t as j } from "./getValueJSON-C_86xhcR.js";
import { t as M } from "./setValueJSON-1434_mtM.js";
import { t as N } from "./isArray-PYVr_yCW.js";
import { t as P } from "./jsonParse-Djva63En.js";
import { t as F } from "./getValue-BptaB3YA.js";
import { t as I } from "./setValue-CM63wyqh.js";
// src/modules/notepad/quickLinksManager/QuickLinksManager.svelte
var L = r("<div class=\"svelte-8od2gi\"> </div> <div class=\"svelte-8od2gi\"> </div> <div class=\"centered svelte-8od2gi\"><input disabled=\"\" type=\"checkbox\"/></div> <div class=\"buttons centered svelte-8od2gi\">[ <button type=\"button\" class=\"svelte-8od2gi\">Del</button> ]</div>", 1), R = r("<div class=\"container svelte-8od2gi\"><div class=\"grid headings svelte-8od2gi\"><div class=\"svelte-8od2gi\">Name</div> <div class=\"svelte-8od2gi\">URL</div> <div class=\"centered svelte-8od2gi\">New <div class=\"wrapper svelte-8od2gi\">[ <div class=\"tooltip svelte-8od2gi\"><span class=\"tooltip-bottom-right\" data-tooltip=\"Open page in a new window/tab\">?</span></div> ]</div></div> <div class=\"centered svelte-8od2gi\">Action</div></div> <div class=\"grid items svelte-8od2gi\"></div> <div class=\"grid add svelte-8od2gi\"><div><input placeholder=\"Log\" required=\"\" type=\"text\"/></div> <div><input placeholder=\"?cmd=log\" required=\"\" type=\"text\"/></div> <div class=\"centered svelte-8od2gi\"><input type=\"checkbox\"/></div> <div class=\"buttons centered svelte-8od2gi\">[ <button type=\"button\" class=\"svelte-8od2gi\">Add</button> ]</div></div></div>");
function z(r, a) {
	D(a, !0);
	let u = S(0), d = S(0), f = S(0), w = S(0), A = S(0), N = S(x(j("quickLinks") || []));
	function P() {
		M("quickLinks", C(N));
	}
	function F(e) {
		k("Quick Links Manager", "Delete Item"), h(N, C(N).toSpliced(e, 1), !0), P();
	}
	function I() {
		k("Quick Links Manager", "Add Item"), C(d) || C(w) || (h(N, [...C(N), {
			name: C(u).value,
			url: C(f).value,
			newWindow: C(A).checked
		}], !0), C(u).value = "", C(f).value = "", C(A).checked = 0, P());
	}
	var z = R(), B = m(b(z), 2);
	y(B, 21, () => C(N), o, (r, i, a) => {
		let o = () => C(i).name, l = () => C(i).url;
		var u = L(), d = T(u), f = v(d, !0), p = m(d, 2), h = v(p, !0), g = m(p, 2), y = b(g);
		E(y), c(g);
		var x = m(g, 2), S = m(b(x));
		O(), c(x), e(() => {
			s(f, o()), s(h, l());
		}), _(y, () => C(N)[a].newWindow, (e) => C(N)[a].newWindow = e), n("click", S, () => F(a)), t(r, u);
	}), c(B);
	var V = m(B, 2), H = b(V), U = b(H);
	let W;
	g(U, (e) => h(u, e), () => C(u)), c(H);
	var G = m(H, 2), K = b(G);
	let q;
	g(K, (e) => h(f, e), () => C(f)), c(G);
	var J = m(G, 2), Y = b(J);
	g(Y, (e) => h(A, e), () => C(A)), c(J);
	var X = m(J, 2), Z = m(b(X));
	O(), c(X), c(V), c(z), e(() => {
		W = l(U, 1, "svelte-8od2gi", null, W, { invalid: C(d) }), q = l(K, 1, "svelte-8od2gi", null, q, { invalid: C(w) });
	}), i("blur", U, () => {
		h(d, C(u).validity.valueMissing, !0);
	}), i("focus", U, () => {
		h(d, 0);
	}), i("blur", K, () => {
		h(w, C(f).validity.valueMissing, !0);
	}), i("focus", K, () => {
		h(w, 0);
	}), n("click", Z, I), t(r, z), p();
}
u(["click"]);
// src/modules/notepad/quickLinksManager/QuickLinksRaw.svelte
var B = r("<div class=\"container svelte-xl4cmh\"><div class=\"textContainer svelte-xl4cmh\"><textarea></textarea></div> <div class=\"bottom svelte-xl4cmh\"><button type=\"button\">Save</button> <button type=\"button\">Reset</button></div></div>");
function V(r, a) {
	D(a, !0);
	let o = S(x(F("quickLinks"))), s = S(0), u = () => N(P(C(o))), g = () => !u(), _ = () => I("quickLinks", C(o).trim());
	function v() {
		k("Quick Links Raw Editor", "Save"), u() ? _() : h(s, 1);
	}
	function y() {
		k("Quick Links Raw Editor", "Reset"), h(o, "[]"), h(s, 0), _();
	}
	var w = B(), T = b(w), E = b(T);
	d(E);
	let O;
	c(T);
	var A = m(T, 2), j = b(A), M = m(j, 2);
	c(A), c(w), e(() => O = l(E, 1, "svelte-xl4cmh", null, O, { invalid: C(s) })), i("blur", E, () => {
		h(s, g(), !0);
	}), i("focus", E, () => {
		h(s, 0);
	}), f(E, () => C(o), (e) => h(o, e)), n("click", j, v), n("click", M, y), t(r, w), p();
}
u(["click"]);
// src/modules/notepad/quickLinksManager/QuickLinksModal.svelte
function H(e, t) {
	D(t, !0);
	let n = w(t, "visible", 15, !0);
	function r() {
		k("Quick Links Manager", "close"), n(!1);
	}
	let i = [{
		component: z,
		label: "Quick Links"
	}, {
		component: V,
		label: "Raw Editor"
	}];
	A(e, {
		close: r,
		get tabs() {
			return i;
		},
		get visible() {
			return n();
		}
	}), p();
}
// src/modules/notepad/quickLinksManager/mountQuickLinksMgr.svelte.js
var U = x({ visible: !0 }), W = 0;
function G() {
	W ? U.visible = !0 : W = a(H, {
		props: U,
		target: document.body
	});
}
export { G as default };

//# sourceMappingURL=mountQuickLinksMgr.svelte-CAo5d8C_.js.map