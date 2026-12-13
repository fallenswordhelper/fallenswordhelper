import { $ as e, B as t, F as n, G as r, H as i, I as a, L as o, M as s, N as c, R as l, St as u, Tt as d, U as f, V as p, W as m, _t as h, at as g, dt as _, gt as v, it as y, j as b, nt as x, ot as S, pt as C, q as w, r as T, rt as E, vt as D, w as O, xt as k, y as A, yt as j } from "./disclose-version-VpsR00ry.js";
import { t as M } from "./profile-C13tzY3D.js";
import { t as N } from "./_dataAccess-B1JXdQ9J.js";
import { t as P } from "./profileComponents-BCuHt2eM.js";
import { t as F } from "./daLoadInventory-CnbiQAYU.js";
import { t as I } from "./flattenItems-Beesvu0m.js";
import { t as L } from "./indexAjaxDoc-BLNvX20q.js";
import { t as R } from "./sendEvent-PavwS0SR.js";
import { t as z } from "./all-C4W50BcX.js";
import { t as B } from "./alpha-ObMb3P1S.js";
import { t as V } from "./arrayFrom-BvkfFEPq.js";
import { t as ee } from "./csvSplit-C_S-c1Xc.js";
import { t as te } from "./fromEntries-COvL1suy.js";
import { t as H } from "./getTextTrim-HQSCI6A3.js";
import { t as ne } from "./isArray-PYVr_yCW.js";
import { t as re } from "./LinkBtn-D6jijlSz.js";
import { t as ie } from "./LinkBtnBracketed-maQKcmxO.js";
import { t as ae } from "./querySelector-BqTxtTyp.js";
import { t as oe } from "./querySelectorAll-tFTBFfVq.js";
import { t as U } from "./querySelectorArray-DpCExRwK.js";
import { t as se } from "./toLowerCase-CGmpTCTz.js";
import { t as ce } from "./uniq-Si6ZvuQD.js";
import { t as le } from "./ModalTitled-Pvtx9iVz.js";
import "./constants-U9rLdBPe.js";
import { t as W } from "./getCustomUrlParameter-BIwBWCXj.js";
import { t as ue } from "./getValue-BptaB3YA.js";
import { n as de, r as fe } from "./idb-Ddf5VgTI.js";
import { t as G } from "./system-BuxcID9h.js";
// src/modules/app/profile/loadcomponents.js
function K() {
	return M({ subcmd: "loadcomponents" });
}
// src/modules/_dataAccess/daComponents.js
function pe() {
	return N(K, P);
}
// src/modules/notepad/recipeMgr/RecipeMgr.svelte
var me = i("Recipe Manager <svelte-css-wrapper style=\"display: contents\"><!></svelte-css-wrapper>", 1), he = i(" <br/>", 1), ge = i("<div class=\"progress-log svelte-1vk75w6\"></div>"), q = i("<div><div class=\"small-image tip-dynamic svelte-1vk75w6\"></div> <div> </div></div>"), _e = i("<div class=\"item-container svelte-1vk75w6\"><a class=\"svelte-1vk75w6\"><div class=\"image svelte-1vk75w6\"></div></a></div> <div class=\"item-container svelte-1vk75w6\"><a class=\"svelte-1vk75w6\"> </a></div> <div class=\"item-container svelte-1vk75w6\"></div> <div class=\"item-container svelte-1vk75w6\"></div> <div class=\"item-container svelte-1vk75w6\"><div class=\"image tip-dynamic svelte-1vk75w6\"></div></div>", 1), ve = i("<div class=\"recipes ui-widget-content svelte-1vk75w6\"><div class=\"innerColumnHeader item-container svelte-1vk75w6\">Recipe</div> <div class=\"innerColumnHeader item-container svelte-1vk75w6\"><svelte-css-wrapper style=\"display: contents\"><!></svelte-css-wrapper></div> <div class=\"innerColumnHeader item-container svelte-1vk75w6\">Items</div> <div class=\"innerColumnHeader item-container svelte-1vk75w6\">Components</div> <div class=\"innerColumnHeader item-container svelte-1vk75w6\">Target</div> <!></div>"), ye = i("<p style=\"color: red\"> </p>");
function J(i, o) {
	D(o, !0);
	let m = T(o, "visible", 15, !0), M = C(S({})), N = C(S({})), P = C(S([])), K = C(S([])), J = 1;
	function Y(e) {
		R("Recipe Manager", e);
	}
	function X() {
		Y("close"), m(!1);
	}
	let Z = (e = -1, t = 0) => L({
		cmd: "inventing",
		folder_id: e,
		page: t
	}), be = ([, e], [, t]) => J * B(e, t);
	function xe() {
		Y("sort by name"), _(K, w(K).slice().sort(be), !0), J *= -1;
	}
	function Q(e) {
		_(P, e.concat(w(P)), !0);
	}
	let $ = (e, t) => U(`#pCC td[background*="${t}"]`, e).map((e) => [e.children[0].children[0].dataset.tipped.split(/[?&=]/), e.parentNode.nextElementSibling]).map(([e, t]) => [
		e[2],
		e[10],
		...t ? [Number(H(t).split("/")[1])] : []
	]);
	async function Se([e, t, n]) {
		let r = await L({
			cmd: "inventing",
			subcmd: "viewrecipe",
			recipe_id: e
		});
		return Q([`Parsing blueprint ${t}...`]), r ? [
			e,
			t,
			n,
			$(r, "/inventory/2x3."),
			$(r, "/inventory/1x1mini."),
			...$(r, "/hellforge/2x3.")
		] : [
			e,
			t,
			n
		];
	}
	let Ce = (e) => (t) => [t, e.filter((e) => e === t).length], we = (e) => te(ce(e).map(Ce(e)));
	async function Te() {
		Q(["Updating inventory."]);
		let e = await F();
		if (e?.s) {
			let t = I(e.r).map(({ b: e }) => e);
			_(N, we(t), !0);
		} else Q("No inventory.");
	}
	async function Ee() {
		Q(["Updating components."]);
		let e = await pe();
		if (ne(e.r)) {
			let t = e.r.map(({ b: e }) => e);
			_(M, we(t), !0);
		} else Q("No components.");
	}
	async function De() {
		await z([Te(), Ee()]), _(P, [], !0);
	}
	async function Oe(e) {
		_(K, await z(e.map(Se)), !0), fe("fsh_recipeMgr", j(w(K))), De();
	}
	async function ke([e, t]) {
		let n = W(e, "folder_id"), r = await Z(n);
		return Q([`Parsing folder "${t}"...`]), [n, r];
	}
	let Ae = (e) => e, je = (e) => V(oe("#pCC a[href*=\"&recipe_id=\"]", e)), Me = (e) => [
		W(e.href, "recipe_id"),
		H(e),
		e.parentNode.previousElementSibling.children[0].src.split("/").at(-1)
	], Ne = (e) => (t) => t === e, Pe = (e, t) => e.some(Ne(t)), Fe = (e) => ([, t]) => Pe(e, t), Ie = (e) => ([, t]) => !Pe(e, t), Le = (e) => e.map(([, e]) => `Skipping blueprint "${e}" as it is hidden.`), Re = (e) => e.map(([, e]) => `Found blueprint "${e}".`);
	function ze(e) {
		let t = ee(ue("hideRecipeNames")), n = e.filter(Ae).flatMap(je).map(Me);
		Q(Le(n.filter(Fe(t))));
		let r = n.filter(Ie(t));
		Q(Re(r)), Oe(r);
	}
	let Be = ([, e]) => e, Ve = ([e, t]) => [e, V(ae("#pCC select[name=\"page\"]", t).options).slice(1).map((e) => e.value)], He = ([, e]) => e.length, Ue = ([e, t]) => t.map((t) => [e, t]), We = ([e, t]) => Z(e, t);
	async function Ge(e) {
		let t = await z(e), n = t.filter(Be).map(Ve).filter(He).flatMap(Ue).map(We), r = await z(n);
		ze(t.map(([, e]) => e).concat(r));
	}
	let Ke = (e) => se(e).includes("quest"), qe = ([, e]) => Ke(e), Je = (e) => e.filter(qe).map(([, e]) => `Skipping folder "${e}" as it has the word "quest" in folder name.`), Ye = ([, e]) => !Ke(e), Xe = ([e, t]) => [e.previousElementSibling.children[0].href, t];
	function Ze(e) {
		Q(["Parsing folder \"Unassigned\"..."]);
		let t = U("div[id^=\"folder_name_\"]", e).map((e) => [e, H(e)]);
		Q(Je(t));
		let n = t.filter(Ye).map(Xe).map(ke);
		Ge([["-1", e], ...n]);
	}
	async function Qe() {
		_(P, ["Parsing inventing screen ..."], !0);
		let e = await Z();
		e ? Ze(e) : Q(["Server Error."]);
	}
	async function $e() {
		let e = await de("fsh_recipeMgr");
		e || Qe(), _(K, e, !0), De();
	}
	function et() {
		Y("Navigate to recipe");
	}
	function tt() {
		Y("refresh button"), Qe();
	}
	le(i, {
		close: X,
		get visible() {
			return m();
		},
		title: (e) => {
			k();
			var n = me(), r = g(E(n));
			c(r, () => ({
				"--button-color": "#494437",
				"--button-size": "10px"
			})), ie(r.lastChild, {
				onclick: tt,
				children: (e, n) => {
					k();
					var r = f("Refresh");
					t(e, r);
				},
				$$slots: { default: !0 }
			}), u(r), t(e, n);
		},
		children: (i, o) => {
			var m = p(), h = E(m);
			a(h, $e, null, (i) => {
				var a = p(), o = E(a), m = (n) => {
					var r = ge();
					b(r, 21, () => w(P), s, (n, r) => {
						k();
						var i = he(), a = E(i);
						k(), e(() => l(a, `${w(r) ?? ""} `)), t(n, i);
					}), u(r), t(n, r);
				}, h = (n) => {
					var i = ve(), a = g(x(i), 2), o = x(a);
					c(o, () => ({ "--button-color": "#383838" })), re(o.lastChild, {
						onclick: xe,
						children: (e, n) => {
							k();
							var r = f("Name");
							t(e, r);
						},
						$$slots: { default: !0 }
					}), u(o), u(a);
					var p = g(a, 8);
					b(p, 17, () => w(K), s, (n, i) => {
						var a = v(() => d(w(i), 6)), o = v(() => d(w(a)[5], 2));
						let c = () => w(a)[0], f = () => w(a)[1], p = () => w(a)[2], m = () => w(a)[3], h = () => w(a)[4], _ = () => w(o)[0], S = () => w(o)[1];
						var C = _e(), T = E(C), D = x(T), k = x(D);
						let j;
						u(D), u(T);
						var P = g(T, 2), F = x(P), I = y(F, !0);
						u(P);
						var L = g(P, 2);
						b(L, 21, m, s, (n, r) => {
							var i = v(() => d(w(r), 3));
							let a = () => w(i)[0], o = () => w(i)[1], s = () => w(i)[2];
							var c = q(), f = x(c);
							let p;
							var m = g(f, 2), h = y(m);
							u(c), e(() => {
								A(f, "data-tipped", `fetchitem.php?item_id=${a() ?? ""}&t=2&vcode=${o() ?? ""}`), p = O(f, "", p, { "background-image": `url('${G ?? ""}items/${a() ?? ""}.gif')` }), l(h, `${w(N)[a()] ?? 0 ?? ""}/${s() ?? ""}`);
							}), t(n, c);
						}), u(L);
						var R = g(L, 2);
						b(R, 21, h, s, (n, r) => {
							var i = v(() => d(w(r), 3));
							let a = () => w(i)[0], o = () => w(i)[1], s = () => w(i)[2];
							var c = q(), f = x(c);
							let p;
							var m = g(f, 2), h = y(m);
							u(c), e(() => {
								A(f, "data-tipped", `fetchitem.php?item_id=${a() ?? ""}&t=2&vcode=${o() ?? ""}`), p = O(f, "", p, { "background-image": `url('${G ?? ""}items/${a() ?? ""}.gif')` }), l(h, `${w(M)[a()] ?? 0 ?? ""}/${s() ?? ""}`);
							}), t(n, c);
						}), u(R);
						var z = g(R, 2), B = x(z);
						let V;
						u(z), e(() => {
							A(D, "href", `index.php?cmd=inventing&subcmd=viewrecipe&recipe_id=${c() ?? ""}`), j = O(k, "", j, { "background-image": `url('${G ?? ""}recipes/${p() ?? ""}')` }), A(F, "href", `index.php?cmd=inventing&subcmd=viewrecipe&recipe_id=${c() ?? ""}`), l(I, f()), A(B, "data-tipped", `fetchitem.php?item_id=${_() ?? ""}&t=2&vcode=${S() ?? ""}`), V = O(B, "", V, { "background-image": `url('${G ?? ""}items/${_() ?? ""}.gif')` });
						}), r("click", D, et), r("click", F, et), t(n, C);
					}), u(i), t(n, i);
				};
				n(o, (e) => {
					w(P).length ? e(m) : w(K) && e(h, 1);
				}), t(i, a);
			}, (n, r) => {
				var i = ye(), a = y(i, !0);
				e(() => l(a, w(r).message)), t(n, i);
			}), t(i, m);
		},
		$$slots: {
			title: !0,
			default: !0
		}
	}), h();
}
m(["click"]);
// src/modules/notepad/recipeMgr/mountRecipeMgr.svelte.js
var Y = S({ visible: !0 }), X = 0;
function Z() {
	X ? Y.visible = !0 : X = o(J, {
		props: Y,
		target: document.body
	});
}
export { Z as default };

//# sourceMappingURL=mountRecipeMgr.svelte-B0bqfvvX.js.map