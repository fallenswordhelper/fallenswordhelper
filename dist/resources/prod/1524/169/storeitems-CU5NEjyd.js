import { t as e } from "./arrayFrom-BvkfFEPq.js";
import { t } from "./jQueryNotPresent-BrToAlml.js";
import { t as n } from "./getValue-BptaB3YA.js";
import { $ as r, B as i, F as a, G as o, H as s, L as c, N as l, R as u, S as d, St as f, U as p, W as m, _t as h, at as g, dt as _, it as v, j as y, nt as b, pt as x, q as S, r as C, rt as w, vt as T, x as ee, xt as E } from "./disclose-version-VpsR00ry.js";
import { t as D } from "./sendEvent-PavwS0SR.js";
import { t as O } from "./batch-By-78nLR.js";
import { t as k } from "./closestTr-BzmKQbTr.js";
import { t as A } from "./partial-Dx0l5SL8.js";
import { t as j } from "./toggleForce-B7-BCbhX.js";
import { t as M } from "./FolderButtons-CJYr63Av.js";
import { t as te } from "./arrayFromRadioNodeList-B-fj5kch.js";
import { n as ne, r as re, t as ie } from "./dropItem-C8eFmBb5.js";
import { t as N } from "./profile-C13tzY3D.js";
import { t as P } from "./_dataAccess-B1JXdQ9J.js";
import { t as ae } from "./chunk-hylqcXCU.js";
import { t as F } from "./entries-CziJT7Xb.js";
import { t as I } from "./querySelectorArray-DpCExRwK.js";
import { t as L } from "./hasClass-BvYrBVp7.js";
import { t as oe } from "./inventory-C3dTNSdC.js";
import { t as R } from "./fromEntries-COvL1suy.js";
import { t as se } from "./onclick-DS2SxB93.js";
import { t as ce } from "./doStatTotal-B28toskG.js";
import { t as le } from "./layout-DMxM2dzA.js";
import { t as ue } from "./errorDialog-mB7P2KP2.js";
import { t as de } from "./getText-BSwwOoYz.js";
import { t as z } from "./LinkBtnBracketed-maQKcmxO.js";
import { t as fe } from "./calf-CFMXEH_H.js";
import { t as B } from "./setValue-CM63wyqh.js";
import { Et as V, G as pe, i as me, nt as he } from "./constants-U9rLdBPe.js";
import { t as ge } from "./task-CmjY4tHC.js";
import { t as _e } from "./getTextTrim-HQSCI6A3.js";
// src/modules/guild/inventory/storeitems/CheckAll.svelte
var ve = s("<button class=\"custombutton svelte-wn7xht\" type=\"button\">Check All</button>&nbsp;", 1);
function ye(e, t) {
	T(t, !0);
	function n() {
		D("storeitems", "Check All"), t.dispatchCheckAll();
	}
	var r = ve(), a = w(r);
	E(), o("click", a, n), i(e, r), h();
}
m(["click"]);
// src/modules/guild/inventory/storeitems/FolderFilter.svelte
var be = s("<tr class=\"fshCenter\"><td colspan=\"3\" class=\"svelte-105bt0i\"><!></td></tr>");
function xe(e, t) {
	T(t, !0);
	let n = C(t, "inv", 19, () => ({ folders: {} }));
	var r = be(), a = b(r), o = b(a);
	M(o, {
		get doFilter() {
			return t.doFilter;
		},
		get folders() {
			return n().folders;
		}
	}), f(a), f(r), i(e, r), h();
}
// src/modules/guild/inventory/storeitems/getCheckboxes.js
var H = 0, Se = 0;
function U() {
	return Se ||= (H = document.forms[0]?.elements["storeIndex[]"], !0), H;
}
// src/modules/guild/inventory/storeitems/getCheckboxesArray.js
function W() {
	let e = U();
	return e ? te(e) : [];
}
// src/modules/guild/inventory/storeitems/doFolderFilter.js
function Ce(e, t, n) {
	n.checked = !1;
	let r = k(n), i = e.items[n.value]?.folder_id, a = t !== -2 && t !== i;
	j(r, a), j(r.nextElementSibling, a);
}
function we(e, t) {
	D("storeitems", "Filter Folder"), O([
		3,
		W(),
		0,
		A(Ce, e, Number(t))
	]);
}
function Te(e, t) {
	c(xe, {
		anchor: t,
		props: {
			doFilter: A(we, e),
			inv: e
		},
		target: t.parentNode
	});
}
// src/modules/app/profile/sendtofolder.js
function Ee(e, t) {
	return N({
		subcmd: "sendtofolder",
		folder_id: e,
		folderItem: t
	});
}
// src/modules/_dataAccess/daSendToFolder.js
async function De(e, t) {
	return await re(t, e), { r: t };
}
function Oe(e, t) {
	return P(Ee, De, e, t);
}
// src/modules/guild/inventory/storeitems/MoveItems.svelte
var ke = s("<option> </option>"), Ae = s("<tr><td class=\"fshCenter\"><span>Move selected items to:</span> <select class=\"customselect\"></select> <span>&nbsp;</span> <button class=\"custombutton svelte-1qoifp3\" type=\"button\">Move</button></td></tr>");
function je(e, t) {
	T(t, !0);
	let n = x(void 0);
	function a() {
		t.moveItemsToFolder(S(n));
	}
	var s = Ae(), c = b(s), l = g(b(c), 2);
	y(l, 21, () => t.folders, (e) => e.id, (e, t) => {
		var n = ke(), a = v(n, !0), o = {};
		r(() => {
			u(a, S(t).name), o !== (o = S(t).id) && (n.value = (n.__value = o) ?? "");
		}), i(e, n);
	}), f(l), d(l);
	var p = g(l, 4);
	f(c), f(s), ee(l, () => S(n), (e) => _(n, e)), o("click", p, a), i(e, s), h();
}
m(["click"]);
// src/modules/guild/inventory/storeitems/doMoveItems.js
function Me(e, t, n) {
	e.items[n].folder_id = Number(t);
}
function Ne(e, t, n) {
	n.checked = !1, Me(e, t, n.value);
	let r = k(n);
	j(r, !0), j(r.nextElementSibling, !0);
}
async function Pe(e, t, n) {
	(await Oe(t, n.map((e) => e.value))).s && n.forEach(A(Ne, e, t));
}
function Fe(e, t) {
	D("storeitems", "Move to Folder");
	let n = I("[name=\"storeIndex[]\"]:checked");
	ae(30, n).forEach(A(Pe, e, t));
}
function Ie(e, t) {
	let n = [{
		id: "-1",
		name: "Main"
	}, ...F(e.folders).map(([e, t]) => ({
		id: e,
		name: t
	}))];
	c(je, {
		anchor: t,
		props: {
			folders: n,
			moveItemsToFolder: A(Fe, e)
		},
		target: t.parentNode
	});
}
// src/modules/guild/inventory/storeitems/getCheckboxesVisible.js
function G() {
	return W().filter((e) => !L("fshHide", k(e)));
}
// src/modules/guild/inventory/storeitems/getInv.js
var Le = null;
async function Re() {
	let e = await oe();
	if (e?.items) return {
		folders: e.folders,
		items: R(e.items.map((e) => [e.inv_id, e]))
	};
}
function K() {
	return Le ||= Re();
}
// src/modules/app/profile/dodropitems.js
function ze(e) {
	return N({
		subcmd: "dodropitems",
		items: e
	});
}
// src/modules/_dataAccess/daDropItems.js
async function Be(e) {
	let t = await ie(e), n = { s: t.r === 0 };
	return n.s ? n.r = {
		items: [],
		deleted_items: e
	} : n.e = { message: t.m }, n;
}
function Ve(e) {
	return P(ze, Be, e);
}
// src/modules/guild/inventory/storeitems/buttonPress.js
function q(e) {
	return k(e.target).cells[0].children[0].value;
}
async function He(e) {
	let { items: t } = await K();
	D("storeitems", "Check All of Type"), G().filter((n) => t[n.value] && t[n.value].item_id === t[q(e)].item_id).forEach((e) => {
		e.checked = !e.disabled && !e.checked;
	});
}
function Ue(e) {
	let t = k(e);
	t.cells[0].children[0].disabled = !0, I(".actionButton", t).forEach((e) => {
		e.disabled = !0, e.textContent = "", e.removeAttribute("data-tooltip"), e.classList.add("inProgress");
	}), e.blur(), e.classList.add("fshSpinner", "fshSpinner12");
}
function We(e, t) {
	e.target.classList.remove("fshSpinner", "fshSpinner12"), e.target.classList.add("fshGreen"), e.target.textContent = t;
}
async function J(e, t, n) {
	Ue(e.target);
	let r = await t([q(e)]);
	r?.s ? We(e, n) : ue(r);
}
var Ge = [
	["Check All", He],
	["Quick Send", (e) => {
		D("storeitems", "Quick Send"), J(e, ne, "Sent");
	}],
	["Quick Drop", (e) => {
		D("storeitems", "Quick Drop"), J(e, Ve, "Dropped");
	}]
];
function Ke(e) {
	if (e.target.tagName === "A" && ["AH", "UFSG"].includes(e.target.textContent) && D("storeitems", e.target.textContent), e.target.tagName !== "BUTTON" || L("custombutton", e.target)) return;
	let t = Ge.find(([t]) => t === de(e.target));
	t && t[1](e);
}
// src/modules/guild/inventory/storeitems/constants.js
var qe = [
	"showExtraLinks",
	"enableItemColoring",
	"checkAllOfType",
	"showQuickSendLinks",
	"showQuickDropLinks"
], Je = s("<svelte-css-wrapper style=\"display: contents\"><!></svelte-css-wrapper>", 1), Ye = s("<svelte-css-wrapper style=\"display: contents\"><!></svelte-css-wrapper>&nbsp; <svelte-css-wrapper style=\"display: contents\"><!></svelte-css-wrapper>&nbsp; <!>", 1);
function Xe(e, t) {
	T(t, !0);
	let n = (e) => e ? "Hide" : "Show", o = C(t, "showExtraLinks", 15, !1), s = C(t, "showQuickDropLinks", 15, !1);
	function c() {
		D("storeitems", "toggleShowExtraLinks"), o(!o()), B("showExtraLinks", o()), t.doExtraLinks(o());
	}
	function d() {
		D("storeitems", "toggleShowQuickDropLinks"), s(!s()), B("showQuickDropLinks", s()), t.doDropLinks(s());
	}
	function m() {
		D("storeitems", "selectLocked"), t.doSelectLocked();
	}
	var _ = Ye(), v = w(_);
	l(v, () => ({ "--button-width": "11.8em" })), z(v.lastChild, {
		onclick: c,
		children: (e, t) => {
			E();
			var a = p();
			r((e) => u(a, `${e ?? ""} AH and UFSG Links`), [() => n(o())]), i(e, a);
		},
		$$slots: { default: !0 }
	}), f(v);
	var y = g(v, 2);
	l(y, () => ({ "--button-width": "10.6em" })), z(y.lastChild, {
		onclick: d,
		children: (e, t) => {
			E();
			var a = p();
			r((e) => u(a, `${e ?? ""} Quick Drop links`), [() => n(s())]), i(e, a);
		},
		$$slots: { default: !0 }
	}), f(y);
	var b = g(y, 2), x = (e) => {
		var t = Je(), n = w(t);
		l(n, () => ({ "--button-width": "10.8em" })), z(n.lastChild, {
			onclick: m,
			children: (e, t) => {
				E();
				var n = p("Select All Guild Locked");
				i(e, n);
			},
			$$slots: { default: !0 }
		}), f(n), i(e, t);
	};
	a(b, (e) => {
		fe.subcmd2 === "storeitems" && e(x);
	}), i(e, _), h();
}
// src/modules/guild/inventory/storeitems/getItems.js
var Ze = null;
function Qe(e, t) {
	if (t.item_id !== 13699) return t.item_name;
	let n = e.find((e) => e.value === String(t.inv_id));
	return n ? _e(n.parentNode.parentNode.children[2]) : t.item_name;
}
async function $e(e) {
	let t = await K();
	return t?.items ? R(F(t.items).map(([t, n]) => [t, {
		...n,
		item_name: Qe(e, n)
	}])) : {};
}
function et(e) {
	return Ze ||= $e(e);
}
async function tt() {
	let e = W();
	if (!e.length) return [];
	let t = await et(e);
	return e.map((e) => [k(e).cells[2], t[e.value]]).filter(([, e]) => e);
}
// src/modules/guild/inventory/storeitems/updateDomItems.js
function nt(e, t) {
	return e[t] = (e[t] || 0) + 1, e;
}
function rt(e) {
	return {
		...e.map(([, e]) => e.item_id).reduce(nt, {}),
		13699: 1
	};
}
var it = (e) => ` data-tooltip="INSTANTLY ${e} THE ITEM. NO REFUNDS OR DO-OVERS! Use at own risk."`, Y = (e, t, n) => ` [<button class="fshStoreItemsButton ${e}"${t}>${n}</button>]`, X = (e, t, n) => Y(`${e} actionButton tooltip-multiline fshNoWrap`, it(t), `Quick ${n}`), Z = (e, t, n) => `[<a href="${e}"${t}>${n}</a>]`;
function at(e) {
	return e.bound ? "<span class=\"aHSpacer\"></span>" : Z(`${me}${encodeURIComponent(e.item_name)}`, "", "AH");
}
var ot = (e) => Z(`${he}items${pe}view&item_id=${e.item_id}`, " target=\"_blank\"", "UFSG"), st = (e, t, n) => e[2] && t[n.item_id] > 1, ct = (e, t) => e[3] && (!t.bound || t.guild_tag !== -1), lt = (e, t) => e[4] && t.guild_tag === -1;
function ut(e, t) {
	return t[0]() ? e + t[1]() : e;
}
function dt(e, t, n) {
	return [
		[() => e[0], () => `${at(n)} ${ot(n)}`],
		[() => !0, () => `&nbsp;${n.item_name}`],
		[() => st(e, t, n), () => Y("fshBlack", "", "Check All")],
		[() => ct(e, n), () => X("fshBlue", "SENDS", "Send")],
		[() => lt(e, n), () => X("fshRed", "DROP", "Drop")]
	];
}
function ft(e, t, [n, r]) {
	let i = n;
	e[1] && (i.className = V[r.rarity].clas);
	let a = dt(e, t, r).reduce(ut, "");
	i.innerHTML !== a && (i.innerHTML = a);
}
async function Q(e) {
	let t = await tt(), n = e[2] ? rt(t) : [];
	ge(3, O, [[
		3,
		t,
		0,
		A(ft, e, n)
	]]);
}
// src/modules/guild/inventory/storeitems/doToggleButtons.js
async function $() {
	let e = G();
	if (!e.length) return;
	let t = await K();
	t.items && e.map((e) => [e, t.items[e.value]]).filter(([, e]) => e).forEach(([e, t]) => {
		e.checked = !e.disabled && t.guild_tag !== -1;
	});
}
function pt(e) {
	return function(t) {
		e[0] = t, Q(e);
	};
}
function mt(e) {
	return function(t) {
		e[4] = t, Q(e);
	};
}
function ht(e) {
	let [t] = document.forms;
	c(Xe, {
		props: {
			doDropLinks: mt(e),
			doExtraLinks: pt(e),
			doSelectLocked: $,
			showExtraLinks: e[0],
			showQuickDropLinks: e[4]
		},
		target: t.parentNode.children[5].children[0]
	});
}
// src/modules/guild/inventory/storeitems/injectStoreItems.js
function gt() {
	if (t() || !U()) return;
	let e = qe.map((e) => n(e));
	ce(), ht(e), e.some((e) => e) && Q(e), se(le(), Ke);
}
// src/modules/guild/inventory/storeitems/storeitems.js
async function _t(e) {
	if (!n("enableFolderFilter")) return;
	let t = await K();
	t?.folders && (Te(t, e), Ie(t, e));
}
function vt() {
	G().forEach((e) => {
		e.checked = !e.disabled && !e.checked;
	});
}
function yt(t) {
	let { elements: n } = t;
	if (!n?.length) return;
	let [r] = e(n).filter((e) => e.type === "submit");
	r && c(ye, {
		anchor: r,
		props: { dispatchCheckAll: vt },
		target: r.parentNode
	});
}
function bt() {
	if (t()) return;
	let [e] = document.forms;
	e && (_t(e), yt(e), gt());
}
export { bt as default };

//# sourceMappingURL=storeitems-CU5NEjyd.js.map