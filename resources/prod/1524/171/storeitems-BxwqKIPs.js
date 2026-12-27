import { t as s } from "./arrayFrom-BvkfFEPq.js";
import { t as m } from "./jQueryNotPresent-BYxVr5cR.js";
import { t as $ } from "./getValue-CioxCfDY.js";
import { B, Ct as i, F, G, H as e, L, N, R, S, St as f, U, W as t, Z, at as g, bt as _, et as v, ft as y, it as b, j as ee, mt as te, ot as x, q, r, rt as w, x as ne, yt as T } from "./disclose-version-DPjHecZT.js";
import { t as E } from "./sendEvent-BICvaXZw.js";
import { t as D } from "./batch-BT2LG3jV.js";
import { t as O } from "./closestTr-D0WlXh9x.js";
import { t as k } from "./partial-Dx0l5SL8.js";
import { t as A } from "./toggleForce-B7-BCbhX.js";
import { t as re } from "./FolderButtons-fWZQ1kqY.js";
import { t as ie } from "./arrayFromRadioNodeList-kMegzvQ3.js";
import { n as ae, r as oe, t as j } from "./dropItem-BYwip_ce.js";
import { t as M } from "./profile-DJG4qtVZ.js";
import { t as l } from "./_dataAccess-B1JXdQ9J.js";
import { t as se } from "./chunk-hylqcXCU.js";
import { t as P } from "./entries-CziJT7Xb.js";
import { t as a } from "./querySelectorArray-DJXTmWUP.js";
import { t as I } from "./hasClass-BvYrBVp7.js";
import { t as ce } from "./inventory-CaPIQoA5.js";
import { t as c } from "./fromEntries-PBgnAI6i.js";
import { t as le } from "./onclick-CPLOaS-S.js";
import { t as ue } from "./doStatTotal-DdpYqnQK.js";
import { t as de } from "./layout-B0yvanw7.js";
import { t as et } from "./errorDialog-S9tHdfiC.js";
import { t as tt } from "./getText-BSwwOoYz.js";
import { t as u } from "./LinkBtnBracketed-DDPphSnf.js";
import { t as z } from "./calf-CFMXEH_H.js";
import { t as C } from "./setValue-DbzygwI5.js";
import { Et as at, G as rt, i as it, nt } from "./constants-DcTCECZz.js";
import { t as ot } from "./task-D1aNfmzc.js";
import { t as st } from "./getTextTrim-CdcfNgkx.js";
// src/modules/guild/inventory/storeitems/CheckAll.svelte
var ct = e("<button class=\"custombutton svelte-wn7xht\" type=\"button\">Check All</button>&nbsp;", 1);
function lt(e, t) {
	_(t, !0);
	var n = ct(), i = b(n);
	f(), G("click", i, function() {
		E("storeitems", "Check All"), t.dispatchCheckAll();
	}), B(e, n), T();
}
t(["click"]);
// src/modules/guild/inventory/storeitems/FolderFilter.svelte
var ut = e("<tr class=\"fshCenter\"><td colspan=\"3\" class=\"svelte-105bt0i\"><!></td></tr>");
function dt(e, t) {
	_(t, !0);
	let n = r(t, "inv", 19, () => ({ folders: {} }));
	var F = ut(), G = w(F), s = w(G);
	re(s, {
		get doFilter() {
			return t.doFilter;
		},
		get folders() {
			return n().folders;
		}
	}), i(G), i(F), B(e, F), T();
}
// src/modules/guild/inventory/storeitems/getCheckboxes.js
var V = 0, en = 0;
function H() {
	return en ||= (V = document.forms[0]?.elements["storeIndex[]"], !0), V;
}
// src/modules/guild/inventory/storeitems/getCheckboxesArray.js
function p() {
	let e = H();
	return e ? ie(e) : [];
}
// src/modules/guild/inventory/storeitems/doFolderFilter.js
function tn(e, t, n) {
	n.checked = !1;
	let B = O(n), i = e.items[n.value]?.folder_id, F = t !== -2 && t !== i;
	A(B, F), A(B.nextElementSibling, F);
}
function nn(e, t) {
	E("storeitems", "Filter Folder"), D([
		3,
		p(),
		0,
		k(tn, e, Number(t))
	]);
}
// src/modules/app/profile/sendtofolder.js
function rn(e, t) {
	return M({
		subcmd: "sendtofolder",
		folder_id: e,
		folderItem: t
	});
}
// src/modules/_dataAccess/daSendToFolder.js
async function an(e, t) {
	return await oe(t, e), { r: t };
}
// src/modules/guild/inventory/storeitems/MoveItems.svelte
var on = e("<option> </option>"), sn = e("<tr><td class=\"fshCenter\"><span>Move selected items to:</span> <select class=\"customselect\"></select> <span>&nbsp;</span> <button class=\"custombutton svelte-1qoifp3\" type=\"button\">Move</button></td></tr>");
function cn(e, t) {
	_(t, !0);
	let n = te(void 0);
	var F = sn(), s = w(F), L = x(w(s), 2);
	ee(L, 21, () => t.folders, (e) => e.id, (e, t) => {
		var n = on(), i = g(n, !0), F = {};
		v(() => {
			R(i, q(t).name), F !== (F = q(t).id) && (n.value = (n.__value = F) ?? "");
		}), B(e, n);
	}), i(L), S(L);
	var N = x(L, 4);
	i(s), i(F), ne(L, () => q(n), (e) => y(n, L.multiple ? Z(q(n), e) : e)), G("click", N, function() {
		t.moveItemsToFolder(q(n));
	}), B(e, F), T();
}
t(["click"]);
function ln(e, t, n) {
	n.checked = !1, (
	// src/modules/guild/inventory/storeitems/doMoveItems.js
	function(e, t, n) {
		e.items[n].folder_id = Number(t);
	})(e, t, n.value);
	let B = O(n);
	A(B, !0), A(B.nextElementSibling, !0);
}
async function un(e, t, n) {
	(await function(e, t) {
		return l(rn, an, e, t);
	}(t, n.map((e) => e.value))).s && n.forEach(k(ln, e, t));
}
function dn(e, t) {
	E("storeitems", "Move to Folder");
	let n = a("[name=\"storeIndex[]\"]:checked");
	se(30, n).forEach(k(un, e, t));
}
// src/modules/guild/inventory/storeitems/getCheckboxesVisible.js
function W() {
	return p().filter((e) => !I("fshHide", O(e)));
}
// src/modules/guild/inventory/storeitems/getInv.js
var er = null;
async function tr() {
	let e = await ce();
	if (e?.items) return {
		folders: e.folders,
		items: c(e.items.map((e) => [e.inv_id, e]))
	};
}
function o() {
	return er ||= tr();
}
// src/modules/app/profile/dodropitems.js
function nr(e) {
	return M({
		subcmd: "dodropitems",
		items: e
	});
}
// src/modules/_dataAccess/daDropItems.js
async function rr(e) {
	let t = await j(e), n = { s: t.r === 0 };
	return n.s ? n.r = {
		items: [],
		deleted_items: e
	} : n.e = { message: t.m }, n;
}
function ir(e) {
	return l(nr, rr, e);
}
// src/modules/guild/inventory/storeitems/buttonPress.js
function K(e) {
	return O(e.target).cells[0].children[0].value;
}
async function d(e, t, n) {
	{
		let t = e.target, n = O(t);
		n.cells[0].children[0].disabled = !0, a(".actionButton", n).forEach((e) => {
			e.disabled = !0, e.textContent = "", e.removeAttribute("data-tooltip"), e.classList.add("inProgress");
		}), t.blur(), t.classList.add("fshSpinner", "fshSpinner12");
	}
	let B = await t([K(e)]);
	B?.s ? function(e, t) {
		e.target.classList.remove("fshSpinner", "fshSpinner12"), e.target.classList.add("fshGreen"), e.target.textContent = t;
	}(e, n) : et(B);
}
var ar = [
	["Check All", async function(e) {
		let { items: t } = await o();
		E("storeitems", "Check All of Type"), W().filter((n) => t[n.value] && t[n.value].item_id === t[K(e)].item_id).forEach((e) => {
			e.checked = !e.disabled && !e.checked;
		});
	}],
	["Quick Send", (e) => {
		E("storeitems", "Quick Send"), d(e, ae, "Sent");
	}],
	["Quick Drop", (e) => {
		E("storeitems", "Quick Drop"), d(e, ir, "Dropped");
	}]
];
function or(e) {
	if (e.target.tagName === "A" && ["AH", "UFSG"].includes(e.target.textContent) && E("storeitems", e.target.textContent), e.target.tagName !== "BUTTON" || I("custombutton", e.target)) return;
	let t = ar.find(([t]) => t === tt(e.target));
	t && t[1](e);
}
// src/modules/guild/inventory/storeitems/constants.js
var sr = [
	"showExtraLinks",
	"enableItemColoring",
	"checkAllOfType",
	"showQuickSendLinks",
	"showQuickDropLinks"
], 
// src/modules/guild/inventory/storeitems/ToggleButtons.svelte
cr = e("<svelte-css-wrapper style=\"display: contents\"><!></svelte-css-wrapper>", 1), lr = e("<svelte-css-wrapper style=\"display: contents\"><!></svelte-css-wrapper>&nbsp; <svelte-css-wrapper style=\"display: contents\"><!></svelte-css-wrapper>&nbsp; <!>", 1);
function ur(e, t) {
	_(t, !0);
	let n = (e) => e ? "Hide" : "Show", G = r(t, "showExtraLinks", 15, !1), s = r(t, "showQuickDropLinks", 15, !1);
	function L() {
		E("storeitems", "selectLocked"), t.doSelectLocked();
	}
	var S = lr(), m = b(S);
	N(m, () => ({ "--button-width": "11.8em" })), u(m.lastChild, {
		onclick: function() {
			E("storeitems", "toggleShowExtraLinks"), G(!G()), C("showExtraLinks", G()), t.doExtraLinks(G());
		},
		children: (e, t) => {
			f();
			var i = U();
			v((e) => R(i, `${e ?? ""} AH and UFSG Links`), [() => n(G())]), B(e, i);
		},
		$$slots: { default: !0 }
	}), i(m);
	var Z = x(m, 2);
	N(Z, () => ({ "--button-width": "10.6em" })), u(Z.lastChild, {
		onclick: function() {
			E("storeitems", "toggleShowQuickDropLinks"), s(!s()), C("showQuickDropLinks", s()), t.doDropLinks(s());
		},
		children: (e, t) => {
			f();
			var i = U();
			v((e) => R(i, `${e ?? ""} Quick Drop links`), [() => n(s())]), B(e, i);
		},
		$$slots: { default: !0 }
	}), i(Z);
	var g = x(Z, 2), y = (e) => {
		var t = cr(), n = b(t);
		N(n, () => ({ "--button-width": "10.8em" })), u(n.lastChild, {
			onclick: L,
			children: (e, t) => {
				f();
				var n = U("Select All Guild Locked");
				B(e, n);
			},
			$$slots: { default: !0 }
		}), i(n), B(e, t);
	};
	F(g, (e) => {
		z.subcmd2 === "storeitems" && e(y);
	}), B(e, S), T();
}
// src/modules/guild/inventory/storeitems/getItems.js
var dr = null;
async function ei(e) {
	let t = await o();
	return t?.items ? c(P(t.items).map(([t, n]) => [t, {
		...n,
		item_name: function(e, t) {
			if (t.item_id !== 13699) return t.item_name;
			let n = e.find((e) => e.value === String(t.inv_id));
			return n ? st(n.parentNode.parentNode.children[2]) : t.item_name;
		}(e, n)
	}])) : {};
}
async function ti() {
	let e = p();
	if (!e.length) return [];
	let t = await function(e) {
		return dr ||= ei(e);
	}(e);
	return e.map((e) => [O(e).cells[2], t[e.value]]).filter(([, e]) => e);
}
// src/modules/guild/inventory/storeitems/updateDomItems.js
function ni(e, t) {
	return e[t] = (e[t] || 0) + 1, e;
}
var J = (e, t, n) => ` [<button class="fshStoreItemsButton ${e}"${t}>${n}</button>]`, Y = (e, t, n) => J(`${e} actionButton tooltip-multiline fshNoWrap`, ((e) => ` data-tooltip="INSTANTLY ${e} THE ITEM. NO REFUNDS OR DO-OVERS! Use at own risk."`)(t), `Quick ${n}`), X = (e, t, n) => `[<a href="${e}"${t}>${n}</a>]`, ri = (e) => X(`${nt}items${rt}view&item_id=${e.item_id}`, " target=\"_blank\"", "UFSG"), ii = (e, t, n) => e[2] && t[n.item_id] > 1, ai = (e, t) => e[3] && (!t.bound || t.guild_tag !== -1), oi = (e, t) => e[4] && t.guild_tag === -1;
function h(e, t) {
	return t[0]() ? e + t[1]() : e;
}
function si(e, t, [n, B]) {
	e[1] && (n.className = at[B.rarity].clas);
	let i = function(e, t, n) {
		return [
			[() => e[0], () => {
				var e;
				return `${(e = n).bound ? "<span class=\"aHSpacer\"></span>" : X(`${it}${encodeURIComponent(e.item_name)}`, "", "AH")} ${ri(n)}`;
			}],
			[() => !0, () => `&nbsp;${n.item_name}`],
			[() => ii(e, t, n), () => J("fshBlack", "", "Check All")],
			[() => ai(e, n), () => Y("fshBlue", "SENDS", "Send")],
			[() => oi(e, n), () => Y("fshRed", "DROP", "Drop")]
		];
	}(e, t, B).reduce(h, "");
	n.innerHTML !== i && (n.innerHTML = i);
}
async function Q(e) {
	let t = await ti(), n = e[2] ? function(e) {
		return {
			...e.map(([, e]) => e.item_id).reduce(ni, {}),
			13699: 1
		};
	}(t) : [];
	ot(3, D, [[
		3,
		t,
		0,
		k(si, e, n)
	]]);
}
// src/modules/guild/inventory/storeitems/doToggleButtons.js
async function ci() {
	let e = W();
	if (!e.length) return;
	let t = await o();
	t.items && e.map((e) => [e, t.items[e.value]]).filter(([, e]) => e).forEach(([e, t]) => {
		e.checked = !e.disabled && t.guild_tag !== -1;
	});
}
// src/modules/guild/inventory/storeitems/storeitems.js
async function li(e) {
	if (!$("enableFolderFilter")) return;
	let t = await o();
	t?.folders && (L(dt, {
		anchor: e,
		props: {
			doFilter: k(nn, t),
			inv: t
		},
		target: e.parentNode
	}), function(e, t) {
		let n = [{
			id: "-1",
			name: "Main"
		}, ...P(e.folders).map(([e, t]) => ({
			id: e,
			name: t
		}))];
		L(cn, {
			anchor: t,
			props: {
				folders: n,
				moveItemsToFolder: k(dn, e)
			},
			target: t.parentNode
		});
	}(t, e));
}
function ui() {
	W().forEach((e) => {
		e.checked = !e.disabled && !e.checked;
	});
}
function n() {
	if (m()) return;
	let [e] = document.forms;
	e && (li(e), function(e) {
		let { elements: t } = e;
		if (!t?.length) return;
		let [n] = s(t).filter((e) => e.type === "submit");
		n && L(lt, {
			anchor: n,
			props: { dispatchCheckAll: ui },
			target: n.parentNode
		});
	}(e), (
	// src/modules/guild/inventory/storeitems/injectStoreItems.js
	function() {
		if (m() || !H()) return;
		let e = sr.map((e) => $(e));
		ue(), function(e) {
			let [t] = document.forms;
			L(ur, {
				props: {
					doDropLinks: function(e) {
						return function(t) {
							e[4] = t, Q(e);
						};
					}(e),
					doExtraLinks: function(e) {
						return function(t) {
							e[0] = t, Q(e);
						};
					}(e),
					doSelectLocked: ci,
					showExtraLinks: e[0],
					showQuickDropLinks: e[4]
				},
				target: t.parentNode.children[5].children[0]
			});
		}(e), e.some((e) => e) && Q(e), le(de(), or);
	})());
}
export { n as default };

//# sourceMappingURL=storeitems-BxwqKIPs.js.map