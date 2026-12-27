import { At as a, B, Ct as J, F as r, G, H as e, I, L, M, N, R, St as d, U, V, W as t, _t as h, at as g, bt as _, et as v, ft as k, it as b, j, mt as S, ot as C, q as O, r as T, rt as E, st as D, w, y, yt as A } from "./disclose-version-DPjHecZT.js";
import { t as x } from "./profile-DJG4qtVZ.js";
import { t as c } from "./_dataAccess-B1JXdQ9J.js";
import { t as l } from "./profileComponents-De863y2A.js";
import { t as P } from "./daLoadInventory-LYwftLn5.js";
import { t as F } from "./flattenItems-eJ9j2wob.js";
import { t as o } from "./indexAjaxDoc-NX5PympK.js";
import { t as s } from "./sendEvent-BICvaXZw.js";
import { t as u } from "./all-C4W50BcX.js";
import { t as ee } from "./alpha-BBbaDYOy.js";
import { t as z } from "./arrayFrom-BvkfFEPq.js";
import { t as te } from "./csvSplit-CyR5Tnoy.js";
import { t as ne } from "./fromEntries-PBgnAI6i.js";
import { t as re } from "./clone-Ce68N2nC.js";
import { t as m } from "./getTextTrim-CdcfNgkx.js";
import { t as ie } from "./isArray-PYVr_yCW.js";
import { t as ae } from "./LinkBtn-BiGJjT3_.js";
import { t as oe } from "./LinkBtnBracketed-DDPphSnf.js";
import { t as se } from "./querySelector-BqTxtTyp.js";
import { t as ce } from "./querySelectorAll-tFTBFfVq.js";
import { t as p } from "./querySelectorArray-DJXTmWUP.js";
import { t as le } from "./toLowerCase-CGmpTCTz.js";
import { t as ue } from "./uniq-CsJ5tKin.js";
import { t as de } from "./ModalTitled-GKK7R9wh.js";
import "./constants-DcTCECZz.js";
import { t as H } from "./getCustomUrlParameter-BIwBWCXj.js";
import { t as et } from "./getValue-CioxCfDY.js";
import { n as tt, r as nt } from "./idb-CURuRLpJ.js";
import { t as f } from "./system-BuxcID9h.js";
// src/modules/app/profile/loadcomponents.js
function rt() {
	return x({ subcmd: "loadcomponents" });
}
// src/modules/notepad/recipeMgr/RecipeMgr.svelte
var it = e("Recipe Manager <svelte-css-wrapper style=\"display: contents\"><!></svelte-css-wrapper>", 1), at = e(" <br/>", 1), ot = e("<div class=\"progress-log svelte-1vk75w6\"></div>"), W = e("<div><div class=\"small-image tip-dynamic svelte-1vk75w6\"></div> <div> </div></div>"), st = e("<div class=\"item-container svelte-1vk75w6\"><a class=\"svelte-1vk75w6\"><div class=\"image svelte-1vk75w6\"></div></a></div> <div class=\"item-container svelte-1vk75w6\"><a class=\"svelte-1vk75w6\"> </a></div> <div class=\"item-container svelte-1vk75w6\"></div> <div class=\"item-container svelte-1vk75w6\"></div> <div class=\"item-container svelte-1vk75w6\"><div class=\"image tip-dynamic svelte-1vk75w6\"></div></div>", 1), ct = e("<div class=\"recipes ui-widget-content svelte-1vk75w6\"><div class=\"innerColumnHeader item-container svelte-1vk75w6\">Recipe</div> <div class=\"innerColumnHeader item-container svelte-1vk75w6\"><svelte-css-wrapper style=\"display: contents\"><!></svelte-css-wrapper></div> <div class=\"innerColumnHeader item-container svelte-1vk75w6\">Items</div> <div class=\"innerColumnHeader item-container svelte-1vk75w6\">Components</div> <div class=\"innerColumnHeader item-container svelte-1vk75w6\">Target</div> <!></div>"), lt = e("<p style=\"color: red\"> </p>");
function i(e, t) {
	_(t, !0);
	let n = T(t, "visible", 15, !0), L = S(D({})), x = S(D({})), i = S(D([])), K = S(D([])), q = 1;
	function Y(e) {
		s("Recipe Manager", e);
	}
	let X = (e = -1, t = 0) => o({
		cmd: "inventing",
		folder_id: e,
		page: t
	}), ut = ([, e], [, t]) => q * ee(e, t);
	function dt() {
		Y("sort by name"), k(K, O(K).slice().sort(ut), !0), q *= -1;
	}
	function Z(e) {
		k(i, e.concat(O(i)), !0);
	}
	let Q = (e, t) => p(`#pCC td[background*="${t}"]`, e).map((e) => [e.children[0].children[0].dataset.tipped.split(/[?&=]/), e.parentNode.nextElementSibling]).map(([e, t]) => [
		e[2],
		e[10],
		...t ? [Number(m(t).split("/")[1])] : []
	]);
	async function en([e, t, n]) {
		let r = await o({
			cmd: "inventing",
			subcmd: "viewrecipe",
			recipe_id: e
		});
		return Z([`Parsing blueprint ${t}...`]), r ? [
			e,
			t,
			n,
			Q(r, "/inventory/2x3."),
			Q(r, "/inventory/1x1mini."),
			...Q(r, "/hellforge/2x3.")
		] : [
			e,
			t,
			n
		];
	}
	let $ = (e) => ne(ue(e).map(((e) => (t) => [t, e.filter((e) => e === t).length])(e)));
	async function tn() {
		Z(["Updating inventory."]);
		let e = await P();
		if (e?.s) {
			let t = F(e.r).map(({ b: e }) => e);
			k(x, $(t), !0);
		} else Z("No inventory.");
	}
	async function nn() {
		Z(["Updating components."]);
		let e = await c(rt, l);
		if (ie(e.r)) {
			let t = e.r.map(({ b: e }) => e);
			k(L, $(t), !0);
		} else Z("No components.");
	}
	async function rn() {
		await u([tn(), nn()]), k(i, [], !0);
	}
	async function an(e) {
		k(K, await u(e.map(en)), !0), nt("fsh_recipeMgr", re(O(K))), rn();
	}
	async function on([e, t]) {
		let n = H(e, "folder_id"), r = await X(n);
		return Z([`Parsing folder "${t}"...`]), [n, r];
	}
	let sn = (e) => e, cn = (e) => z(ce("#pCC a[href*=\"&recipe_id=\"]", e)), ln = (e) => [
		H(e.href, "recipe_id"),
		m(e),
		e.parentNode.previousElementSibling.children[0].src.split("/").at(-1)
	], un = (e, t) => e.some(((e) => (t) => t === e)(t)), dn = ([, e]) => e, er = ([e, t]) => [e, z(se("#pCC select[name=\"page\"]", t).options).slice(1).map((e) => e.value)], tr = ([, e]) => e.length, nr = ([e, t]) => t.map((t) => [e, t]), rr = ([e, t]) => X(e, t);
	async function ir(e) {
		let t = await u(e), n = t.filter(dn).map(er).filter(tr).flatMap(nr).map(rr), r = await u(n);
		{
			let e = t.map(([, e]) => e).concat(r), n = te(et("hideRecipeNames")), G = e.filter(sn).flatMap(cn).map(ln);
			Z(G.filter(((e) => ([, t]) => un(e, t))(n)).map(([, e]) => `Skipping blueprint "${e}" as it is hidden.`));
			let a = G.filter(((e) => ([, t]) => !un(e, t))(n));
			Z(a.map(([, e]) => `Found blueprint "${e}".`)), an(a);
		}
	}
	let ar = (e) => le(e).includes("quest"), or = ([, e]) => ar(e), sr = ([, e]) => !ar(e), cr = ([e, t]) => [e.previousElementSibling.children[0].href, t];
	async function lr() {
		k(i, ["Parsing inventing screen ..."], !0);
		let e = await X();
		e ? function(e) {
			Z(["Parsing folder \"Unassigned\"..."]);
			let t = p("div[id^=\"folder_name_\"]", e).map((e) => [e, m(e)]);
			Z(t.filter(or).map(([, e]) => `Skipping folder "${e}" as it has the word "quest" in folder name.`));
			let n = t.filter(sr).map(cr).map(on);
			ir([["-1", e], ...n]);
		}(e) : Z(["Server Error."]);
	}
	async function ur() {
		let e = await tt("fsh_recipeMgr");
		e || lr(), k(K, e, !0), rn();
	}
	function dr() {
		Y("Navigate to recipe");
	}
	function ei() {
		Y("refresh button"), lr();
	}
	de(e, {
		close: function() {
			Y("close"), n(!1);
		},
		get visible() {
			return n();
		},
		title: (e) => {
			d();
			var t = it(), n = C(b(t));
			N(n, () => ({
				"--button-color": "#494437",
				"--button-size": "10px"
			})), oe(n.lastChild, {
				onclick: ei,
				children: (e, t) => {
					d();
					var n = U("Refresh");
					B(e, n);
				},
				$$slots: { default: !0 }
			}), J(n), B(e, t);
		},
		children: (e, t) => {
			var n = V(), _ = b(n);
			I(_, ur, null, (e) => {
				var t = V(), n = b(t), I = (e) => {
					var t = ot();
					j(t, 21, () => O(i), M, (e, t) => {
						d();
						var n = at(), r = b(n);
						d(), v(() => R(r, `${O(t) ?? ""} `)), B(e, n);
					}), J(t), B(e, t);
				}, _ = (e) => {
					var t = ct(), n = C(E(t), 2), r = E(n);
					N(r, () => ({ "--button-color": "#383838" })), ae(r.lastChild, {
						onclick: dt,
						children: (e, t) => {
							d();
							var n = U("Name");
							B(e, n);
						},
						$$slots: { default: !0 }
					}), J(r), J(n);
					var I = C(n, 8);
					j(I, 17, () => O(K), M, (e, t) => {
						let n = h(() => a(O(t), 6)), r = () => O(n)[0], I = () => O(n)[3], N = () => O(n)[4], d = h(() => a(O(n)[5], 2)), U = () => O(d)[0];
						var V = st(), _ = b(V), k = E(_), S = E(k);
						let T;
						J(k), J(_);
						var D = C(_, 2), A = E(D), c = g(A, !0);
						J(D);
						var l = C(D, 2);
						j(l, 21, I, M, (e, t) => {
							let n = h(() => a(O(t), 3)), r = () => O(n)[0];
							var G = W(), I = E(G);
							let L;
							var M = C(I, 2), N = g(M);
							J(G), v(() => {
								y(I, "data-tipped", `fetchitem.php?item_id=${r() ?? ""}&t=2&vcode=${O(n)[1] ?? ""}`), L = w(I, "", L, { "background-image": `url('${f ?? ""}items/${r() ?? ""}.gif')` }), R(N, `${O(x)[r()] ?? 0}/${O(n)[2] ?? ""}`);
							}), B(e, G);
						}), J(l);
						var P = C(l, 2);
						j(P, 21, N, M, (e, t) => {
							let n = h(() => a(O(t), 3)), r = () => O(n)[0];
							var G = W(), I = E(G);
							let M;
							var N = C(I, 2), d = g(N);
							J(G), v(() => {
								y(I, "data-tipped", `fetchitem.php?item_id=${r() ?? ""}&t=2&vcode=${O(n)[1] ?? ""}`), M = w(I, "", M, { "background-image": `url('${f ?? ""}items/${r() ?? ""}.gif')` }), R(d, `${O(L)[r()] ?? 0}/${O(n)[2] ?? ""}`);
							}), B(e, G);
						}), J(P);
						var F = C(P, 2), o = E(F);
						let s;
						J(F), v(() => {
							y(k, "href", `index.php?cmd=inventing&subcmd=viewrecipe&recipe_id=${r() ?? ""}`), T = w(S, "", T, { "background-image": `url('${f ?? ""}recipes/${O(n)[2] ?? ""}')` }), y(A, "href", `index.php?cmd=inventing&subcmd=viewrecipe&recipe_id=${r() ?? ""}`), R(c, O(n)[1]), y(o, "data-tipped", `fetchitem.php?item_id=${U() ?? ""}&t=2&vcode=${O(d)[1] ?? ""}`), s = w(o, "", s, { "background-image": `url('${f ?? ""}items/${U() ?? ""}.gif')` });
						}), G("click", k, dr), G("click", A, dr), B(e, V);
					}), J(t), B(e, t);
				};
				r(n, (e) => {
					O(i).length ? e(I) : O(K) && e(_, 1);
				}), B(e, t);
			}, (e, t) => {
				var n = lt(), r = g(n, !0);
				v(() => R(r, O(t).message)), B(e, n);
			}), B(e, n);
		},
		$$slots: {
			title: !0,
			default: !0
		}
	}), A();
}
t(["click"]);
// src/modules/notepad/recipeMgr/mountRecipeMgr.svelte.js
var K = D({ visible: !0 }), q = 0;
function n() {
	q ? K.visible = !0 : q = L(i, {
		props: K,
		target: document.body
	});
}
export { n as default };

//# sourceMappingURL=mountRecipeMgr.svelte-Scg24ZZ6.js.map