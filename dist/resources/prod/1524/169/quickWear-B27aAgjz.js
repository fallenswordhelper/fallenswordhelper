import { n as e, t } from "./backpackOk-D79EbHW3.js";
import { t as n } from "./sendEvent-PavwS0SR.js";
import { t as r } from "./createDiv-DF8LCUw0.js";
import { n as i, t as a } from "./selfIdIs-y_FV4-qV.js";
import { t as o } from "./insertElement-DgjegxFX.js";
import { t as s } from "./insertHtmlBeforeEnd-Dmkf6cti.js";
import { t as c } from "./jQueryPresent-DbEnGPBl.js";
import { t as l } from "./onclick-DS2SxB93.js";
import { r as u } from "./simpleCheckbox-Bz6SUFKE.js";
import { t as d } from "./calf-CFMXEH_H.js";
import { t as f } from "./layout-DMxM2dzA.js";
import { r as p, t as m } from "./pubsub-DwKLLX6a.js";
import { t as h } from "./getValue-BptaB3YA.js";
import { t as g } from "./setValue-CM63wyqh.js";
import { $ as _, B as v, F as y, G as b, H as x, J as ee, K as te, L as S, M as C, O as w, R as T, St as E, T as D, U as O, V as k, W as A, _t as j, at as M, dt as N, et as ne, f as P, gt as F, it as I, j as L, k as re, n as ie, nt as R, ot as ae, p as oe, pt as z, q as B, r as V, rt as H, vt as U, w as W, xt as G, y as K } from "./disclose-version-VpsR00ry.js";
import { t as q } from "./alpha-ObMb3P1S.js";
import { t as J } from "./uniq-Si6ZvuQD.js";
import { t as se } from "./getValueJSON-C_86xhcR.js";
import { c as ce } from "./constants-U9rLdBPe.js";
import "./calfSystem-D7CokTde.js";
import { t as le } from "./indexAjaxJson-DG7gB9Fn.js";
import { t as ue } from "./profile-C13tzY3D.js";
import { t as de } from "./_dataAccess-B1JXdQ9J.js";
import { t as fe } from "./daUseItem-B6P65uF0.js";
import { t as pe } from "./FolderButtons-CJYr63Av.js";
import { t as me } from "./fromEntries-COvL1suy.js";
import { t as he } from "./ItemImg-Cn8NfadB.js";
import { t as Y } from "./LinkBtn-D6jijlSz.js";
import { t as ge } from "./confirm.svelte-DIvsIYos.js";
import { t as _e } from "./createInput-Bkake827.js";
import { t as ve } from "./createLabel-BLGE7Tto.js";
import { t as ye } from "./createLi-CHxeySvZ.js";
import { t as be } from "./createUl-C1vMd2ZS.js";
import { t as xe } from "./once-oapbT-BJ.js";
import { t as X } from "./partial-Dx0l5SL8.js";
import { t as Se } from "./setInnerHtml-0rYBKvhK.js";
// src/modules/common/VirtualList.svelte
var Ce = x("<svelte-virtual-list-row><!></svelte-virtual-list-row>"), we = x("<svelte-virtual-list-viewport><svelte-virtual-list-contents></svelte-virtual-list-contents></svelte-virtual-list-viewport>");
function Te(e, t) {
	U(t, !0);
	let n = V(t, "height", 3, "100%"), r = V(t, "itemHeight", 3, void 0), i = V(t, "start", 15, 0), a = V(t, "end", 15, 0), o = [], s, c = z(void 0), l = z(void 0), u = z(0), d = F(() => t.items.slice(i(), a()).map((e, t) => ({
		index: t + i(),
		data: e
	}))), f = z(void 0), p = z(0), m = z(0), h, g = 0;
	async function b(e, t, n) {
		if (g) return;
		g = !0, e.length < i() && await S(e.length - 1, { behavior: "auto" });
		let { scrollTop: r } = B(c);
		await ee();
		let l = B(p) - r, u = i();
		for (; l < t && u < e.length;) {
			let e = s[u - i()];
			if (e ||= (a(u + 1), await ee(), s[u - i()])) {
				let t = o[u] = n || e.offsetHeight;
				l += t;
			}
			u += 1;
		}
		a(u);
		let d = e.length - a();
		h = (B(p) + l) / a(), N(m, d * h), o.length = e.length, g = !1;
	}
	async function x() {
		let { scrollTop: e } = B(c);
		for (let e = 0; e < s.length; e += 1) o[i() + e] = r() || s[e].offsetHeight;
		let n = 0, l = 0;
		for (; n < t.items.length;) {
			let t = o[n] || h;
			if (l + t > e) {
				i(n), N(p, l, !0);
				break;
			}
			l += t, n += 1;
		}
		for (; n < t.items.length && (l += o[n] || h, n += 1, !(l > e + B(u))););
		a(n);
		let d = t.items.length - a();
		for (h = l / a(); n < t.items.length;) o[n++] = h;
		N(m, d * h);
	}
	async function S(e, t) {
		let { scrollTop: n } = B(c);
		t = {
			left: 0,
			top: n + (e - i()) * (r() || h),
			behavior: "smooth",
			...t
		}, B(c).scrollTo(t);
	}
	ie(() => {
		s = B(l).getElementsByTagName("svelte-virtual-list-row"), N(f, !0);
	}), ne(() => {
		B(f) && b(t.items, B(u), r());
	});
	var C = we();
	D(C, 1, "svelte-wx5j6o");
	var w = R(C);
	D(w, 1, "svelte-wx5j6o"), L(w, 21, () => B(d), (e) => e.index, (e, n) => {
		var r = Ce();
		D(r, 1, "svelte-wx5j6o");
		var i = R(r), a = (e) => {
			var r = k(), i = H(r);
			re(i, () => t.children, () => ({ item: B(n).data })), v(e, r);
		}, o = (e) => {
			var t = O("Missing template");
			v(e, t);
		};
		y(i, (e) => {
			t.children ? e(a) : e(o, -1);
		}), E(r), v(e, r);
	}), E(w), P(w, (e) => N(l, e), () => B(l)), E(C), P(C, (e) => N(c, e), () => B(c)), _(() => {
		W(C, `height: ${n() ?? ""};`), W(w, `padding-top: ${B(p) ?? ""}px; padding-bottom: ${B(m) ?? ""}px;`);
	}), te("scroll", C, x), oe(C, "offsetHeight", (e) => N(u, e)), v(e, C), j();
}
// src/modules/notepad/quickWear/AHInvManager/Caption.svelte
var Ee = x("<div class=\"svelte-1lmgu38\"> <a>AH Quick Search</a> found in your inventory</div>");
function De(e, t) {
	U(t, !0);
	let r = V(t, "data", 3, "");
	var i = Ee(), a = R(i), o = M(a);
	G(), E(i), _(() => {
		T(a, `Items ${r() ?? ""} from `), K(o, "href", ce);
	}), b("click", o, () => n("QuickWear", "AH Quick Search", r())), v(e, i), j();
}
A(["click"]);
// src/modules/notepad/quickWear/AHInvManager/Header.svelte
var Oe = x("<div class=\"th svelte-wltbzh\"><div>Name</div> <div>Nick Name</div> <div>Inv Count</div></div>");
function ke(e) {
	var t = Oe();
	v(e, t);
}
// src/modules/notepad/quickWear/AHInvManager/Hr.svelte
var Ae = x("<hr/>");
function je(e) {
	var t = Ae();
	v(e, t);
}
// src/modules/notepad/quickWear/AHInvManager/ListItem.svelte
var Me = x("<a> </a>"), Ne = x("<div><div> </div> <div><!></div> <div> </div></div>");
function Pe(e, t) {
	U(t, !0);
	let r = V(t, "data", 19, () => ({}));
	var i = Ne();
	let a;
	var o = R(i), s = I(o, !0), c = M(o, 2), l = R(c), u = (e) => {
		var t = Me(), i = I(t, !0);
		_(() => {
			K(t, "href", `index.php?cmd=auctionhouse&search=${r().searchname ?? ""}`), T(i, r().nickname);
		}), b("click", t, () => n("QuickWear", "Nick Name", r().searchname)), v(e, t);
	};
	y(l, (e) => {
		r().nickname && e(u);
	}), E(c);
	var d = M(c, 2), f = I(d, !0);
	E(i), _(() => {
		a = D(i, 1, "tr svelte-1p3cb9v", null, a, { odd: r().odd }), T(s, r().searchname), T(f, r().count);
	}), v(e, i), j();
}
A(["click"]);
// src/modules/notepad/quickWear/AHInvManager/NotFound.svelte
var Fe = x("<!> <a> </a>", 1), Ie = x("<div>Did not find: <!></div>");
function Le(e, t) {
	U(t, !0);
	let r = V(t, "data", 19, () => []);
	var i = Ie(), a = M(R(i));
	L(a, 17, r, C, (e, t, r) => {
		let i = () => B(t).nickname, a = () => B(t).searchname;
		var o = Fe(), s = H(o), c = (e) => {
			var t = O(",");
			v(e, t);
		};
		y(s, (e) => {
			r > 0 && e(c);
		});
		var l = M(s, 2), u = I(l, !0);
		_(() => {
			K(l, "href", `index.php?cmd=auctionhouse&search=${a() ?? ""}`), T(u, i());
		}), b("click", l, () => n("QuickWear", "Not Found", a())), v(e, o);
	}), E(i), v(e, i), j();
}
A(["click"]);
// src/modules/notepad/quickWear/AHInvManager/AHInvManager.svelte
var Re = x("<div class=\"vs svelte-10dd8v\"><!></div>");
function ze(e, t) {
	U(t, !0);
	let n = V(t, "itemList", 3, 0), r = J(n().items, "n").map(({ n: e }) => ({
		n: e,
		count: n().items.filter(({ n: t }) => t === e).length
	})), i = se("quickSearchList") || [], a = J(i, "searchname").sort((e, t) => q(e.searchname, t.searchname)), o = a.filter(({ searchname: e }) => r.some(({ n: t }) => t === e)).map(({ nickname: e, searchname: t }, n) => ({
		component: Pe,
		data: {
			count: r.find(({ n: e }) => e === t).count,
			nickname: e,
			odd: n % 2,
			searchname: t
		},
		id: n + 3
	})), s = ({ searchname: e }) => !r.some(({ n: t }) => t === e), c = r.filter(({ n: e }) => !o.some(({ data: { searchname: t } }) => t === e)).map(({ n: e, count: t }, n) => ({
		component: Pe,
		data: {
			count: t,
			odd: n % 2,
			searchname: e
		},
		id: n + o.length + 7
	})), l = [
		{
			component: De,
			id: 1
		},
		{
			component: ke,
			id: 2
		},
		...o,
		{
			component: je,
			id: o.length + 3
		},
		{
			component: Le,
			data: a.filter(s),
			id: o.length + 4
		},
		{
			component: je,
			id: o.length + 5
		},
		{
			component: De,
			data: "NOT",
			id: o.length + 6
		},
		...c
	];
	var u = Re();
	Te(R(u), {
		get items() {
			return l;
		},
		children: (e, t) => {
			let n = () => (t?.()).item;
			var r = k(), i = H(r);
			w(i, () => n().component, (e, t) => {
				t(e, { get data() {
					return n().data;
				} });
			}), v(e, r);
		},
		$$slots: { default: !0 }
	}), E(u), v(e, u), j();
}
// src/modules/notepad/quickWear/AHInvManager/showAHInvManager.js
function Be(e, t) {
	return S(ze, {
		props: { itemList: e },
		target: t
	});
}
function Ve(e, t) {
	Be(e, t);
}
// src/modules/app/profile/equipitem.js
function He(e) {
	return ue({
		subcmd: "equipitem",
		inventory_id: e
	});
}
// src/modules/_dataAccess/daEquipItem.js
async function Ue(e) {
	return { s: (await le({
		cmd: "profile",
		subcmd: "equipitem",
		inventory_id: e,
		ajax: 1
	})).r === 0 };
}
function We(e) {
	return de(He, Ue, e);
}
// src/modules/notepad/quickWear/QuickWear.svelte
var Ge = x("<span class=\"itemUsed svelte-1kshqzm\"> </span>"), Ke = x("<span class=\"fshSpinner fshSpin12\"></span>"), qe = x("<span class=\"equippable svelte-1kshqzm\"><!></span> | <span class=\"usable svelte-1kshqzm\"><!></span>", 1), Je = x("<div class=\"grid svelte-1kshqzm\"><div class=\"actionButtons svelte-1kshqzm\"><!></div> <div><!></div> <div> </div></div>"), Ye = x("<div class=\"folderButtons svelte-1kshqzm\"><!></div> <div class=\"vs svelte-1kshqzm\"><div class=\"headGrid svelte-1kshqzm\"><div class=\"headOne svelte-1kshqzm\">Actions</div> <div>Items</div></div> <!></div>", 1);
function Xe(e, t) {
	U(t, !0);
	let r = V(t, "appInv", 3, 0), i = me(r().folders.filter(({ a: e }) => e !== -1).map(({ a: e, n: t }) => [e, t])), a = (e, t) => q(e.n, t.n), o = z(ae(r().items.sort(a))), s = (e) => (t) => e === -2 || t.f === e;
	function c(e) {
		n("QuickWear", "doFilter");
		let t = Number(e);
		N(o, r().items.filter(s(t)).sort(a), !0);
	}
	async function l(e, t, r, i) {
		n("QuickWear", `doAction - ${i}`);
		let a = B(o).findIndex((t) => t.a === e);
		B(o)[a][t] = 1, (await r(e)).s && (B(o)[a].used = i);
	}
	function u(e) {
		l(e, "equip", We, "Worn");
	}
	async function f(e) {
		(d.disableQuickWearPrompts || await ge("Are you sure you want to use/extract the item?")) && l(e, "use", fe, "Used");
	}
	var p = Ye(), m = H(p), h = R(m);
	pe(h, {
		doFilter: c,
		get folders() {
			return i;
		}
	}), E(m);
	var g = M(m, 2);
	Te(M(R(g), 2), {
		get items() {
			return B(o);
		},
		children: (e, t) => {
			let n = () => (t?.()).item;
			var r = Je(), i = R(r), a = R(i), o = (e) => {
				var t = Ge(), r = I(t, !0);
				_(() => T(r, n().used)), v(e, t);
			}, s = (e) => {
				var t = qe(), r = H(t), i = R(r), a = (e) => {
					var t = Ke();
					v(e, t);
				}, o = (e) => {
					{
						let t = F(() => !n().eq);
						Y(e, {
							get disabled() {
								return B(t);
							},
							onclick: () => u(n().a),
							children: (e, t) => {
								G();
								var n = O("Wear");
								v(e, n);
							},
							$$slots: { default: !0 }
						});
					}
				};
				y(i, (e) => {
					n().equip ? e(a) : e(o, -1);
				}), E(r);
				var s = M(r, 2), c = R(s), l = (e) => {
					var t = Ke();
					v(e, t);
				}, d = (e) => {
					{
						let t = F(() => n().eq || !(n().u && !n().c));
						Y(e, {
							get disabled() {
								return B(t);
							},
							onclick: () => f(n().a),
							children: (e, t) => {
								G();
								var n = O("Use/Ext");
								v(e, n);
							},
							$$slots: { default: !0 }
						});
					}
				};
				y(c, (e) => {
					n().use ? e(l) : e(d, -1);
				}), E(s), v(e, t);
			};
			y(a, (e) => {
				n().used ? e(o) : e(s, -1);
			}), E(i);
			var c = M(i, 2), l = R(c);
			he(l, {
				get item() {
					return n();
				},
				small: "1",
				t: "0"
			}), E(c);
			var d = M(c, 2), p = I(d, !0);
			E(r), _(() => T(p, n().n)), v(e, r);
		},
		$$slots: { default: !0 }
	}), E(g), v(e, p), j();
}
// src/modules/notepad/quickWear/createQuickWear.js
function Ze(e, t) {
	return S(Xe, {
		props: { appInv: e },
		target: t
	});
}
function Qe(e, t) {
	Ze(e, t);
}
// src/modules/notepad/quickWear/fshTabSet.js
var Z = (e, t) => e + String(t);
function $e(e, t, n) {
	return _e({
		checked: n === 0,
		id: Z(e, n),
		name: e,
		type: "radio"
	});
}
function et(e, t, r, i) {
	let a = ye({ className: "ui-state-default ui-corner-top" });
	return o(a, ve({
		htmlFor: Z(e, i),
		innerHTML: r
	})), i !== 0 && xe(a, "click", () => m(Z(e, i), t[i])), l(a, () => n("QuickWear", Z(e, i))), a;
}
function tt(e, t, n) {
	let r = be({ className: "ui-tabs-nav ui-helper-reset ui-helper-clearfix ui-widget-header ui-corner-all" });
	return e.map(X(et, t, n)).forEach(X(o, r)), r;
}
var nt = () => r({ className: "ui-tabs-panel ui-corner-bottom" });
function rt(e, t, n) {
	e.map(X($e, t)).forEach(n);
}
function it(e, t, n, r) {
	let i = tt(e, t, r);
	m(`${t}-header`, i), o(n, i);
}
function at(e, t) {
	let n = r({ className: "fshTabSet ui-tabs ui-widget-content ui-corner-all" }), i = X(o, n);
	rt(e, t, i);
	let a = e.map(nt);
	return m(Z(t, 0), a[0]), it(e, t, n, a), a.forEach(i), n;
}
function ot(e, t, n) {
	Se("", e), o(e, at(t, n));
}
// src/modules/notepad/quickWear/quickWear.js
var Q = "disableQuickWearPrompts";
function st() {
	n("QuickWear", "Toggle Prompts"), d.disableQuickWearPrompts = !d.disableQuickWearPrompts, g(Q, d.disableQuickWearPrompts);
}
function ct() {
	return [[a(Q), st]];
}
function lt(e) {
	o(e, r({
		className: "qwPref",
		innerHTML: u(Q)
	}));
}
function ut(e, t) {
	p("qwtab-header", lt), p("qwtab0", (e) => Qe(t, e)), p("qwtab1", (e) => Ve(t, e)), ot(e, ["Quick Wear / Use / Extract<br>Manager", "Inventory Manager Counter<br>filtered by AH Quick Search"], "qwtab"), l(e, i(ct()));
}
function dt(e, n) {
	t(n) && ut(e, n);
}
async function ft(t) {
	t && $(t).on("dialogclose", () => n("QuickWear", "Close"));
	let r = t || f();
	r && (s(r, "Getting item list from backpack..."), d.disableQuickWearPrompts = h(Q), dt(r, await e()));
}
function pt(e) {
	c() && ft(e);
}
export { pt as default };

//# sourceMappingURL=quickWear-B27aAgjz.js.map