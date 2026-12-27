import { B, Ct as k, G, H, K, L, M, Q as s, R, St as l, T, W, _, at as p, bt as m, et as D, f, ft as g, h, it as y, j, mt as x, ot as S, q, r, rt as u, st as E, v, yt as O } from "./disclose-version-DPjHecZT.js";
import { t } from "./sendEvent-BICvaXZw.js";
import { t as A } from "./ModalTabbed-B2LOnvij.js";
import { t as b } from "./getValueJSON-Dna-KEdg.js";
import { t as o } from "./setValueJSON-X2cOAjiu.js";
import { t as N } from "./isArray-PYVr_yCW.js";
import { t as P } from "./jsonParse-Djva63En.js";
import { t as F } from "./getValue-CioxCfDY.js";
import { t as I } from "./setValue-DbzygwI5.js";
// src/modules/notepad/quickLinksManager/QuickLinksManager.svelte
var a = H("<div class=\"svelte-8od2gi\"> </div> <div class=\"svelte-8od2gi\"> </div> <div class=\"centered svelte-8od2gi\"><input disabled=\"\" type=\"checkbox\"/></div> <div class=\"buttons centered svelte-8od2gi\">[ <button type=\"button\" class=\"svelte-8od2gi\">Del</button> ]</div>", 1), c = H("<div class=\"container svelte-8od2gi\"><div class=\"grid headings svelte-8od2gi\"><div class=\"svelte-8od2gi\">Name</div> <div class=\"svelte-8od2gi\">URL</div> <div class=\"centered svelte-8od2gi\">New <div class=\"wrapper svelte-8od2gi\">[ <div class=\"tooltip svelte-8od2gi\"><span class=\"tooltip-bottom-right\" data-tooltip=\"Open page in a new window/tab\">?</span></div> ]</div></div> <div class=\"centered svelte-8od2gi\">Action</div></div> <div class=\"grid items svelte-8od2gi\"></div> <div class=\"grid add svelte-8od2gi\"><div><input placeholder=\"Log\" required=\"\" type=\"text\"/></div> <div><input placeholder=\"?cmd=log\" required=\"\" type=\"text\"/></div> <div class=\"centered svelte-8od2gi\"><input type=\"checkbox\"/></div> <div class=\"buttons centered svelte-8od2gi\">[ <button type=\"button\" class=\"svelte-8od2gi\">Add</button> ]</div></div></div>");
function z(H, L) {
	m(L, !0);
	let s = x(0), W = x(0), _ = x(0), r = x(0), A = x(0), N = x(E(b("quickLinks") || []));
	function P() {
		o("quickLinks", q(N));
	}
	var F = c(), I = S(u(F), 2);
	j(I, 21, () => q(N), M, (H, K, L) => {
		var M = a(), s = y(M), T = p(s, !0), W = S(s, 2), _ = p(W, !0), m = S(W, 2), f = u(m);
		v(f), k(m);
		var j = S(m, 2), x = S(u(j));
		l(), k(j), D(() => {
			R(T, q(K).name), R(_, q(K).url);
		}), h(f, () => q(N)[L].newWindow, (B) => q(N)[L].newWindow = B), G("click", x, () => function(B) {
			t("Quick Links Manager", "Delete Item"), g(N, q(N).toSpliced(B, 1), !0), P();
		}(L)), B(H, M);
	}), k(I);
	var z = S(I, 2), e = u(z), V = u(e);
	let w;
	f(V, (B) => g(s, B), () => q(s)), k(e);
	var U = S(e, 2), d = u(U);
	let n;
	f(d, (B) => g(_, B), () => q(_)), k(U);
	var i = S(U, 2), C = u(i);
	f(C, (B) => g(A, B), () => q(A)), k(i);
	var J = S(i, 2), Y = S(u(J));
	l(), k(J), k(z), k(F), D(() => {
		w = T(V, 1, "svelte-8od2gi", null, w, { invalid: q(W) }), n = T(d, 1, "svelte-8od2gi", null, n, { invalid: q(r) });
	}), K("blur", V, () => {
		g(W, q(s).validity.valueMissing, !0);
	}), K("focus", V, () => {
		g(W, 0);
	}), K("blur", d, () => {
		g(r, q(_).validity.valueMissing, !0);
	}), K("focus", d, () => {
		g(r, 0);
	}), G("click", Y, function() {
		t("Quick Links Manager", "Add Item"), q(W) || q(r) || (g(N, [...q(N), {
			name: q(s).value,
			url: q(_).value,
			newWindow: q(A).checked
		}], !0), q(s).value = "", q(_).value = "", q(A).checked = 0, P());
	}), B(H, F), O();
}
W(["click"]);
// src/modules/notepad/quickLinksManager/QuickLinksRaw.svelte
var e = H("<div class=\"container svelte-xl4cmh\"><div class=\"textContainer svelte-xl4cmh\"><textarea></textarea></div> <div class=\"bottom svelte-xl4cmh\"><button type=\"button\">Save</button> <button type=\"button\">Reset</button></div></div>");
function V(H, L) {
	m(L, !0);
	let M = x(E(F("quickLinks"))), R = x(0), l = () => N(P(q(M))), W = () => I("quickLinks", q(M).trim());
	var p = e(), f = u(p), h = u(f);
	s(h);
	let y;
	k(f);
	var j = S(f, 2), r = u(j), v = S(r, 2);
	k(j), k(p), D(() => y = T(h, 1, "svelte-xl4cmh", null, y, { invalid: q(R) })), K("blur", h, () => {
		g(R, !l(), !0);
	}), K("focus", h, () => {
		g(R, 0);
	}), _(h, () => q(M), (B) => g(M, B)), G("click", r, function() {
		t("Quick Links Raw Editor", "Save"), l() ? W() : g(R, 1);
	}), G("click", v, function() {
		t("Quick Links Raw Editor", "Reset"), g(M, "[]"), g(R, 0), W();
	}), B(H, p), O();
}
W(["click"]);
// src/modules/notepad/quickLinksManager/QuickLinksModal.svelte
function w(B, k) {
	m(k, !0);
	let G = r(k, "visible", 15, !0), H = [{
		component: z,
		label: "Quick Links"
	}, {
		component: V,
		label: "Raw Editor"
	}];
	A(B, {
		close: function() {
			t("Quick Links Manager", "close"), G(!1);
		},
		get tabs() {
			return H;
		},
		get visible() {
			return G();
		}
	}), O();
}
// src/modules/notepad/quickLinksManager/mountQuickLinksMgr.svelte.js
var U = E({ visible: !0 }), d = 0;
function n() {
	d ? U.visible = !0 : d = L(w, {
		props: U,
		target: document.body
	});
}
export { n as default };

//# sourceMappingURL=mountQuickLinksMgr.svelte-B1OvR5rI.js.map