import { n as ee, t as ie } from "./backpackOk-F7bAQ7qw.js";
import { t as Q } from "./sendEvent-BICvaXZw.js";
import { t as r } from "./createDiv-BVWB432F.js";
import { n as i, t as a } from "./selfIdIs-DX9CIOJs.js";
import { t as o } from "./insertElement-DgjegxFX.js";
import { t as s } from "./insertHtmlBeforeEnd-gTIzfWJW.js";
import { t as c } from "./jQueryPresent-DfPgNw1j.js";
import { t as l } from "./onclick-CPLOaS-S.js";
import { r as u } from "./simpleCheckbox-OGt5tOYl.js";
import { t as d } from "./calf-CFMXEH_H.js";
import { t as f } from "./layout-B0yvanw7.js";
import { r as p, t as m } from "./pubsub-Cec23IzM.js";
import { t as h } from "./getValue-CioxCfDY.js";
import { t as g } from "./setValue-DbzygwI5.js";
import { B, Ct as v, F, G, H as e, J, K as te, L, M, O as ne, R, St as E, T, U, V as re, W as t, at as O, bt as k, et as A, f as ae, ft as N, it as C, j, k as oe, mt as P, n as se, ot as _, p as ce, q, r as S, rt as w, st, tt, vt as z, w as de, y, yt as V } from "./disclose-version-DPjHecZT.js";
import { t as H } from "./alpha-BBbaDYOy.js";
import { t as D } from "./uniq-CsJ5tKin.js";
import { t as et } from "./getValueJSON-Dna-KEdg.js";
import { c as ue } from "./constants-DcTCECZz.js";
import "./legacy-BdRjAOoW.js";
import { t as nt } from "./indexAjaxJson-DyeplZiI.js";
import { t as rt } from "./profile-DJG4qtVZ.js";
import { t as it } from "./_dataAccess-B1JXdQ9J.js";
import { t as at } from "./daUseItem-Bxgie9MX.js";
import { t as ot } from "./FolderButtons-fWZQ1kqY.js";
import { t as le } from "./fromEntries-PBgnAI6i.js";
import { t as ct } from "./ItemImg-BE7Oin1p.js";
import { t as W } from "./LinkBtn-BiGJjT3_.js";
import { t as lt } from "./confirm.svelte-CdygMCK8.js";
import { t as ut } from "./createInput-jIufy6rq.js";
import { t as dt } from "./createLabel-GCZlUVvr.js";
import { t as en } from "./createLi-B1OVaBcc.js";
import { t as tn } from "./createUl-Bip229jJ.js";
import { t as nn } from "./once-CAhwqq6o.js";
import { t as b } from "./partial-Dx0l5SL8.js";
import { t as rn } from "./setInnerHtml-0rYBKvhK.js";
// src/modules/common/VirtualList.svelte
var an = e("<svelte-virtual-list-row><!></svelte-virtual-list-row>"), on = e("<svelte-virtual-list-viewport><svelte-virtual-list-contents></svelte-virtual-list-contents></svelte-virtual-list-viewport>");
function K(e, t) {
	k(t, !0);
	let n = S(t, "height", 3, "100%"), r = S(t, "itemHeight", 3, void 0), i = S(t, "start", 15, 0), a = S(t, "end", 15, 0), o = [], s, c = P(void 0), l = P(void 0), u = P(0), d = z(() => t.items.slice(i(), a()).map((e, t) => ({
		index: t + i(),
		data: e
	}))), f = P(void 0), p = P(0), m = P(0), h, g = 0;
	async function G(e, t, n) {
		if (g) return;
		g = !0, e.length < i() && await ee(e.length - 1, { behavior: "auto" });
		let { scrollTop: r } = q(c);
		await J();
		let l = q(p) - r, u = i();
		for (; l < t && u < e.length;) {
			let e = s[u - i()];
			if (e ||= (a(u + 1), await J(), s[u - i()])) {
				let t = o[u] = n || e.offsetHeight;
				l += t;
			}
			u += 1;
		}
		a(u);
		let d = e.length - a();
		h = (q(p) + l) / a(), N(m, d * h), o.length = e.length, g = !1;
	}
	async function ee(e, t) {
		let { scrollTop: n } = q(c);
		t = {
			left: 0,
			top: n + (e - i()) * (r() || h),
			behavior: "smooth",
			...t
		}, q(c).scrollTo(t);
	}
	se(() => {
		s = q(l).getElementsByTagName("svelte-virtual-list-row"), N(f, !0);
	}), tt(() => {
		q(f) && G(t.items, q(u), r());
	});
	var L = on();
	T(L, 1, "svelte-wx5j6o");
	var M = w(L);
	T(M, 1, "svelte-wx5j6o"), j(M, 21, () => q(d), (e) => e.index, (e, n) => {
		var r = an();
		T(r, 1, "svelte-wx5j6o");
		var i = w(r), a = (e) => {
			var r = re(), i = C(r);
			oe(i, () => t.children, () => ({ item: q(n).data })), B(e, r);
		}, o = (e) => {
			var t = U("Missing template");
			B(e, t);
		};
		F(i, (e) => {
			t.children ? e(a) : e(o, -1);
		}), v(r), B(e, r);
	}), v(M), ae(M, (e) => N(l, e), () => q(l)), v(L), ae(L, (e) => N(c, e), () => q(c)), A(() => {
		de(L, `height: ${n() ?? ""};`), de(M, `padding-top: ${q(p) ?? ""}px; padding-bottom: ${q(m) ?? ""}px;`);
	}), te("scroll", L, async function() {
		let { scrollTop: e } = q(c);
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
		for (; n < t.items.length && (l += o[n] || h, n += 1, !(l > e + q(u))););
		a(n);
		let d = t.items.length - a();
		for (h = l / a(); n < t.items.length;) o[n++] = h;
		N(m, d * h);
	}), ce(L, "offsetHeight", (e) => N(u, e)), B(e, L), V();
}
// src/modules/notepad/quickWear/AHInvManager/Caption.svelte
var sn = e("<div class=\"svelte-1lmgu38\"> <a>AH Quick Search</a> found in your inventory</div>");
function I(e, t) {
	k(t, !0);
	let n = S(t, "data", 3, "");
	var r = sn(), i = w(r), a = _(i);
	E(), v(r), A(() => {
		R(i, `Items ${n() ?? ""} from `), y(a, "href", ue);
	}), G("click", a, () => Q("QuickWear", "AH Quick Search", n())), B(e, r), V();
}
t(["click"]);
// src/modules/notepad/quickWear/AHInvManager/Header.svelte
var cn = e("<div class=\"th svelte-wltbzh\"><div>Name</div> <div>Nick Name</div> <div>Inv Count</div></div>");
function ln(e) {
	var t = cn();
	B(e, t);
}
// src/modules/notepad/quickWear/AHInvManager/Hr.svelte
var un = e("<hr/>");
function x(e) {
	var t = un();
	B(e, t);
}
// src/modules/notepad/quickWear/AHInvManager/ListItem.svelte
var dn = e("<a> </a>"), er = e("<div><div> </div> <div><!></div> <div> </div></div>");
function Y(e, t) {
	k(t, !0);
	let n = S(t, "data", 19, () => ({}));
	var r = er();
	let i;
	var a = w(r), o = O(a, !0), s = _(a, 2), c = w(s), l = (e) => {
		var t = dn(), r = O(t, !0);
		A(() => {
			y(t, "href", `index.php?cmd=auctionhouse&search=${n().searchname ?? ""}`), R(r, n().nickname);
		}), G("click", t, () => Q("QuickWear", "Nick Name", n().searchname)), B(e, t);
	};
	F(c, (e) => {
		n().nickname && e(l);
	}), v(s);
	var u = _(s, 2), d = O(u, !0);
	v(r), A(() => {
		i = T(r, 1, "tr svelte-1p3cb9v", null, i, { odd: n().odd }), R(o, n().searchname), R(d, n().count);
	}), B(e, r), V();
}
t(["click"]);
// src/modules/notepad/quickWear/AHInvManager/NotFound.svelte
var tr = e("<!> <a> </a>", 1), nr = e("<div>Did not find: <!></div>");
function rr(e, t) {
	k(t, !0);
	let n = S(t, "data", 19, () => []);
	var r = nr(), i = _(w(r));
	j(i, 17, n, M, (e, t, n) => {
		let r = () => q(t).searchname;
		var i = tr(), a = C(i), o = (e) => {
			var t = U(",");
			B(e, t);
		};
		F(a, (e) => {
			n > 0 && e(o);
		});
		var s = _(a, 2), c = O(s, !0);
		A(() => {
			y(s, "href", `index.php?cmd=auctionhouse&search=${r() ?? ""}`), R(c, q(t).nickname);
		}), G("click", s, () => Q("QuickWear", "Not Found", r())), B(e, i);
	}), v(r), B(e, r), V();
}
t(["click"]);
// src/modules/notepad/quickWear/AHInvManager/AHInvManager.svelte
var ir = e("<div class=\"vs svelte-10dd8v\"><!></div>");
function ar(e, t) {
	k(t, !0);
	let n = S(t, "itemList", 3, 0), r = D(n().items, "n").map(({ n: e }) => ({
		n: e,
		count: n().items.filter(({ n: t }) => t === e).length
	})), i = et("quickSearchList") || [], a = D(i, "searchname").sort((e, t) => H(e.searchname, t.searchname)), o = a.filter(({ searchname: e }) => r.some(({ n: t }) => t === e)).map(({ nickname: e, searchname: t }, n) => ({
		component: Y,
		data: {
			count: r.find(({ n: e }) => e === t).count,
			nickname: e,
			odd: n % 2,
			searchname: t
		},
		id: n + 3
	})), s = ({ searchname: e }) => !r.some(({ n: t }) => t === e), c = r.filter(({ n: e }) => !o.some(({ data: { searchname: t } }) => t === e)).map(({ n: e, count: t }, n) => ({
		component: Y,
		data: {
			count: t,
			odd: n % 2,
			searchname: e
		},
		id: n + o.length + 7
	})), l = [
		{
			component: I,
			id: 1
		},
		{
			component: ln,
			id: 2
		},
		...o,
		{
			component: x,
			id: o.length + 3
		},
		{
			component: rr,
			data: a.filter(s),
			id: o.length + 4
		},
		{
			component: x,
			id: o.length + 5
		},
		{
			component: I,
			data: "NOT",
			id: o.length + 6
		},
		...c
	];
	var u = ir();
	K(w(u), {
		get items() {
			return l;
		},
		children: (e, t) => {
			let n = () => (t?.()).item;
			var r = re(), i = C(r);
			ne(i, () => n().component, (e, t) => {
				t(e, { get data() {
					return n().data;
				} });
			}), B(e, r);
		},
		$$slots: { default: !0 }
	}), v(u), B(e, u), V();
}
// src/modules/app/profile/equipitem.js
function or(e) {
	return rt({
		subcmd: "equipitem",
		inventory_id: e
	});
}
// src/modules/_dataAccess/daEquipItem.js
async function sr(e) {
	return { s: (await nt({
		cmd: "profile",
		subcmd: "equipitem",
		inventory_id: e,
		ajax: 1
	})).r === 0 };
}
function cr(e) {
	return it(or, sr, e);
}
// src/modules/notepad/quickWear/QuickWear.svelte
var lr = e("<span class=\"itemUsed svelte-1kshqzm\"> </span>"), ur = e("<span class=\"fshSpinner fshSpin12\"></span>"), dr = e("<span class=\"equippable svelte-1kshqzm\"><!></span> | <span class=\"usable svelte-1kshqzm\"><!></span>", 1), ei = e("<div class=\"grid svelte-1kshqzm\"><div class=\"actionButtons svelte-1kshqzm\"><!></div> <div><!></div> <div> </div></div>"), ti = e("<div class=\"folderButtons svelte-1kshqzm\"><!></div> <div class=\"vs svelte-1kshqzm\"><div class=\"headGrid svelte-1kshqzm\"><div class=\"headOne svelte-1kshqzm\">Actions</div> <div>Items</div></div> <!></div>", 1);
function ni(e, t) {
	k(t, !0);
	let n = S(t, "appInv", 3, 0), r = le(n().folders.filter(({ a: e }) => e !== -1).map(({ a: e, n: t }) => [e, t])), i = (e, t) => H(e.n, t.n), a = P(st(n().items.sort(i)));
	async function o(e, t, n, r) {
		Q("QuickWear", `doAction - ${r}`);
		let i = q(a).findIndex((t) => t.a === e);
		q(a)[i][t] = 1, (await n(e)).s && (q(a)[i].used = r);
	}
	async function s(e) {
		(d.disableQuickWearPrompts || await lt("Are you sure you want to use/extract the item?")) && o(e, "use", at, "Used");
	}
	var c = ti(), l = C(c), u = w(l);
	ot(u, {
		doFilter: function(e) {
			Q("QuickWear", "doFilter");
			let t = Number(e);
			N(a, n().items.filter(((e) => (t) => e === -2 || t.f === e)(t)).sort(i), !0);
		},
		get folders() {
			return r;
		}
	}), v(l);
	var f = _(l, 2);
	K(_(w(f), 2), {
		get items() {
			return q(a);
		},
		children: (e, t) => {
			let n = () => (t?.()).item;
			var r = ei(), i = w(r), a = w(i), c = (e) => {
				var t = lr(), r = O(t, !0);
				A(() => R(r, n().used)), B(e, t);
			}, l = (e) => {
				var t = dr(), r = C(t), i = w(r), a = (e) => {
					var t = ur();
					B(e, t);
				}, c = (e) => {
					{
						let t = z(() => !n().eq);
						W(e, {
							get disabled() {
								return q(t);
							},
							onclick: () => function(e) {
								o(e, "equip", cr, "Worn");
							}(n().a),
							children: (e, t) => {
								E();
								var n = U("Wear");
								B(e, n);
							},
							$$slots: { default: !0 }
						});
					}
				};
				F(i, (e) => {
					n().equip ? e(a) : e(c, -1);
				}), v(r);
				var l = _(r, 2), u = w(l), d = (e) => {
					var t = ur();
					B(e, t);
				}, f = (e) => {
					{
						let t = z(() => n().eq || !(n().u && !n().c));
						W(e, {
							get disabled() {
								return q(t);
							},
							onclick: () => s(n().a),
							children: (e, t) => {
								E();
								var n = U("Use/Ext");
								B(e, n);
							},
							$$slots: { default: !0 }
						});
					}
				};
				F(u, (e) => {
					n().use ? e(d) : e(f, -1);
				}), v(l), B(e, t);
			};
			F(a, (e) => {
				n().used ? e(c) : e(l, -1);
			}), v(i);
			var u = _(i, 2), d = w(u);
			ct(d, {
				get item() {
					return n();
				},
				small: "1",
				t: "0"
			}), v(u);
			var f = _(u, 2), p = O(f, !0);
			v(r), A(() => R(p, n().n)), B(e, r);
		},
		$$slots: { default: !0 }
	}), v(f), B(e, c), V();
}
// src/modules/notepad/quickWear/fshTabSet.js
var X = (e, t) => e + String(t);
function ri(e, t, n) {
	return ut({
		checked: n === 0,
		id: X(e, n),
		name: e,
		type: "radio"
	});
}
function ii(e, t, n, r) {
	let i = en({ className: "ui-state-default ui-corner-top" });
	return o(i, dt({
		htmlFor: X(e, r),
		innerHTML: n
	})), r !== 0 && nn(i, "click", () => m(X(e, r), t[r])), l(i, () => Q("QuickWear", X(e, r))), i;
}
var ai = () => r({ className: "ui-tabs-panel ui-corner-bottom" }), 
// src/modules/notepad/quickWear/quickWear.js
Z = "disableQuickWearPrompts";
function oi() {
	Q("QuickWear", "Toggle Prompts"), d.disableQuickWearPrompts = !d.disableQuickWearPrompts, g(Z, d.disableQuickWearPrompts);
}
function si(e) {
	o(e, r({
		className: "qwPref",
		innerHTML: u(Z)
	}));
}
async function ci(e) {
	e && $(e).on("dialogclose", () => Q("QuickWear", "Close"));
	let t = e || f();
	t && (s(t, "Getting item list from backpack..."), d.disableQuickWearPrompts = h(Z), function(e, t) {
		ie(t) && function(e, t) {
			p("qwtab-header", si), p("qwtab0", (e) => function(e, t) {
				L(ni, {
					props: { appInv: e },
					target: t
				});
			}(t, e)), p("qwtab1", (e) => function(e, t) {
				L(ar, {
					props: { itemList: e },
					target: t
				});
			}(t, e)), function(e, t, n) {
				rn("", e), o(e, function(e, t) {
					let n = r({ className: "fshTabSet ui-tabs ui-widget-content ui-corner-all" }), i = b(o, n);
					e.map(b(ri, t)).forEach(i);
					let a = e.map(ai);
					return m(X(t, 0), a[0]), function(e, t, n, r) {
						let i = function(e, t, n) {
							let r = tn({ className: "ui-tabs-nav ui-helper-reset ui-helper-clearfix ui-widget-header ui-corner-all" });
							return e.map(b(ii, t, n)).forEach(b(o, r)), r;
						}(e, t, r);
						m(`${t}-header`, i), o(n, i);
					}(e, t, n, a), a.forEach(i), n;
				}(t, n));
			}(e, ["Quick Wear / Use / Extract<br>Manager", "Inventory Manager Counter<br>filtered by AH Quick Search"], "qwtab"), l(e, i([[a(Z), oi]]));
		}(e, t);
	}(t, await ee()));
}
function n(e) {
	c() && ci(e);
}
export { n as default };

//# sourceMappingURL=quickWear-DzDiwJHe.js.map