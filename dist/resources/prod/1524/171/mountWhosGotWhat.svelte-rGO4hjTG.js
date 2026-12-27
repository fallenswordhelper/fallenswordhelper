import { A as a, B as F, Ct as s, F as r, G as i, H as e, I, K, L, M, O, Ot as d, P, R, S, St as h, T, U, V, W as t, _, at as x, bt as m, et as C, ft as w, i as ee, it as g, j, k, mt as u, ot as D, q as A, r as E, rt as l, st as N, tt, v as ne, vt as f, x as re, y, yt as ie } from "./disclose-version-DPjHecZT.js";
import { t as o } from "./daGuildReport-D84uIuah.js";
import { t as c } from "./ranksView-B-p6dSUE.js";
import { t as p } from "./sendEvent-BICvaXZw.js";
import { t as z } from "./all-C4W50BcX.js";
import { t as B } from "./fromEntries-PBgnAI6i.js";
import { t as ae } from "./lastActivityToDays-sy3Y8xon.js";
import { t as v } from "./numberIsNaN-CUzBEpyj.js";
import { t as oe } from "./playerLink-BBLl5W47.js";
import { t as se } from "./uniq-CsJ5tKin.js";
import { t as ce } from "./ModalTitled-GKK7R9wh.js";
import { t as H } from "./addCommas-BmLUa77J.js";
// src/modules/common/SvelteTable.svelte
var le = e("<input/>"), ue = e("<option> </option>"), de = e("<select><option> </option><!></select>"), et = e("<th><!></th>"), te = e("<th></th>"), nt = e("<tr class=\"svelte-18zqsmu\"><!><!></tr>"), rt = e("<th tabindex=\"0\"> <!></th>"), it = e("<tr><!><!></tr>"), at = e("<td><!></td>"), ot = e("<td><span class=\"isClickable svelte-18zqsmu\" tabindex=\"0\" role=\"button\"></span></td>"), st = e("<tr><td><!></td></tr>"), ct = e("<tr><!><!></tr> <!>", 1), lt = e("<table><thead><!><!></thead><tbody></tbody></table>");
t(["click"]);
// src/modules/notepad/whosGotWhat/WhosGotWhat.svelte
var ut = e("<div class=\"content svelte-1u8rhii\"><!></div>");
function b(e, t) {
	m(t, !0);
	let n = E(t, "visible", 15, !0), L = [
		{
			key: "slot",
			title: "Slot",
			value: (e) => e.slot,
			sortable: !0
		},
		{
			key: "name",
			title: "Name",
			value: (e) => e.name,
			sortable: !0,
			renderValue: (e) => oe(e.id, e.name),
			parseHTML: !0
		},
		{
			key: "level",
			title: "Level",
			value: (e) => e.level,
			sortable: !0
		},
		{
			key: "rank",
			title: "Rank",
			value: (e) => e.rank,
			sortable: !0
		},
		{
			key: "guild_xp",
			title: "GXP",
			value: (e) => e.guild_xp,
			sortable: !0,
			renderValue: (e) => H(e.guild_xp)
		},
		{
			key: "activity",
			title: "Activity",
			value: (e) => e.activity,
			sortable: !0
		},
		{
			key: "pack",
			title: "Pack",
			value: (e) => e.pack,
			sortable: !0
		},
		{
			key: "max_stamina",
			title: "Stam",
			value: (e) => e.max_stamina,
			sortable: !0,
			renderValue: (e) => v(e.max_stamina) ? "" : H(e.max_stamina)
		}
	], b = u(N([])), W = ({ equipped: e }) => !e, G = ({ player: { id: e } }) => e, dt = (e) => e.members;
	function en([e, t]) {
		let n = e.r.filter(W).map(G), r = B(se(n).map((e) => [e, n.filter((t) => t === e).length]));
		return t.r.flatMap(dt).map(((e) => (t, n) => ({
			...t,
			slot: n + 1,
			activity: ae(t.last_activity),
			pack: e[t.id] ?? 0
		}))(r));
	}
	async function tn() {
		let [e, t] = await z([o(), c()]);
		if (e?.s && t?.s) {
			let n = en([e, t]);
			w(b, n, !0);
		}
	}
	let q = f(() => {
		if (n()) return tn();
	});
	ce(e, {
		close: function() {
			p("Whos Got What", "close"), n(!1);
		},
		get visible() {
			return n();
		},
		title: (e) => {
			h();
			var t = U("Who's Got What");
			F(e, t);
		},
		children: (e, t) => {
			var n = ut(), h = l(n);
			I(h, () => A(q), (e) => {
				var t = U("Loading...");
				F(e, t);
			}, (e) => {
				(function(e, t) {
					m(t, !0);
					let n = E(t, "sortOrders", 19, () => [1, -1]), I = E(t, "sortBy", 15, ""), L = E(t, "sortOrder", 31, () => N(n()?.[0] || 1)), h = E(t, "filterSelections", 31, () => N({})), o = E(t, "expanded", 31, () => N([])), c = E(t, "selected", 31, () => N([])), p = E(t, "expandRowKey", 3, null), z = E(t, "rowKey", 19, p), B = E(t, "expandSingle", 3, !1), ae = E(t, "selectSingle", 3, !1), v = E(t, "selectOnClick", 3, !1), oe = E(t, "iconAsc", 3, "▲"), se = E(t, "iconDesc", 3, "▼"), ce = E(t, "iconSortable", 3, ""), H = E(t, "iconExpand", 3, "▼"), ut = E(t, "iconExpanded", 3, "▲"), b = E(t, "showExpandIcon", 3, !1), W = E(t, "classNameTable", 3, ""), G = E(t, "classNameThead", 3, ""), dt = E(t, "classNameTbody", 3, ""), en = E(t, "classNameSelect", 3, ""), tn = E(t, "classNameInput", 3, ""), q = E(t, "classNameRow", 3, null), nn = E(t, "classNameCell", 3, ""), rn = E(t, "classNameRowSelected", 3, null), an = E(t, "classNameRowExpanded", 3, null), on = E(t, "classNameExpandedContent", 3, ""), sn = E(t, "classNameCellExpand", 3, ""), cn = E(t, "clickCol", 3, () => {}), ln = E(t, "clickRow", 3, () => {}), un = E(t, "clickExpand", 3, () => {}), dn = E(t, "clickCell", 3, () => {}), er = u(() => "");
					if (!Array.isArray(o())) throw "'expanded' needs to be an array";
					if (!Array.isArray(c())) throw "'selection' needs to be an array";
					p() !== null && console.warn("'expandRowKey' is deprecated in favour of 'rowKey'"), rn() && !z() && console.error("'rowKey' is needed to use 'classNameRowSelected'");
					let tr = t.columns.some((e) => !e.hideFilterHeader && (e.filterOptions !== void 0 || e.searchValue !== void 0)), J = u(N({})), Y = f(() => Object.fromEntries(t.columns.map((e) => [e.key, e]))), nr = f(() => +!!b() + t.columns.length), rr = f(() => t.rows.filter((e) => Object.keys(h()).every((t) => {
						let n = null;
						if (A(Y)[t] === void 0) return !0;
						if (!A(Y)[t]?.searchValue) n = !1;
						else if (h()[t] === "") return !0;
						else A(Y)[t].searchValue.length === 1 ? n = (A(Y)[t].searchValue(e) + "").toLocaleLowerCase().indexOf((h()[t] + "").toLocaleLowerCase()) >= 0 : A(Y)[t].searchValue.length === 2 && (n = !!A(Y)[t].searchValue(e, h()[t] + ""));
						return n || h()[t] === void 0 || h()[t] === (typeof A(Y)[t].filterValue == "function" ? A(Y)[t].filterValue(e) : A(Y)[t].value(e));
					})).map((e) => Object.assign({}, e, {
						$sortOn: A(er)(e),
						$expanded: z() !== null && o().indexOf(e[z()]) >= 0,
						$selected: z() !== null && c().indexOf(e[z()]) >= 0
					})).sort((e, t) => I() ? e.$sortOn > t.$sortOn ? L() : e.$sortOn < t.$sortOn ? -L() : 0 : 0)), X = (e) => [].concat(e).filter((e) => e !== null && typeof e == "string" && e !== "").join(" "), ir = () => {
						w(J, {}, !0), t.columns.forEach((e) => {
							typeof e.filterOptions == "function" ? A(J)[e.key] = e.filterOptions(t.rows) : Array.isArray(e.filterOptions) && (A(J)[e.key] = e.filterOptions.map((e) => ({
								name: e,
								value: e
							})));
						});
					};
					tt(() => {
						let e = A(Y)[I()];
						e !== void 0 && e.sortable === !0 && typeof e.value == "function" && w(er, (t) => e.value(t));
					}), tt(() => {
						tr && t.columns && t.rows && ir();
					});
					let ar = (e, t) => {
						t.sortable && (L(t.key === I() ? n()[(n().findIndex((e) => e === L()) + 1) % n().length] : n()[0]), I(L() ? t.key : void 0)), cn()({
							event: e,
							col: t,
							key: t.key
						});
					}, or = (e, t) => {
						v() && (ae() ? c().includes(t[z()]) ? c([]) : c([t[z()]]) : c().includes(t[z()]) ? c(c().filter((e) => e != t[z()])) : c([...c(), t[z()]].sort())), ln()({
							event: e,
							row: t
						});
					}, sr = (e, t) => {
						t.$expanded = !t.$expanded;
						let n = t[z()];
						B() && t.$expanded ? o([n]) : B() ? o([]) : t.$expanded ? o([...o(), n]) : o(o().filter((e) => e != n)), un()({
							event: e,
							row: t
						});
					}, cr = (e, t, n) => {
						dn()({
							event: e,
							row: t,
							key: n
						});
					};
					var Z = lt(), Q = l(Z), lr = l(Q), ur = (e) => {
						var n = nt(), i = l(n);
						j(i, 17, () => t.columns, M, (e, t) => {
							var n = et(), i = l(n), a = (e) => {
								var n = le();
								ne(n), C((e) => {
									T(n, 1, e, "svelte-18zqsmu"), y(n, "placeholder", A(t).filterPlaceholder);
								}, [() => P(X(tn()))]), _(n, () => h()[A(t).key], (e) => h(h()[A(t).key] = e, !0)), F(e, n);
							}, I = (e) => {
								var n = de(), r = l(n), i = x(r, !0);
								r.value = (r.__value = void 0, "");
								var a = D(r);
								j(a, 17, () => A(J)[A(t).key], M, (e, t) => {
									var n = ue(), r = x(n, !0), i = {};
									C(() => {
										R(r, A(t).name), i !== (i = A(t).value) && (n.value = (n.__value = i) ?? "");
									}), F(e, n);
								}), s(n), S(n), C((e) => {
									T(n, 1, e, "svelte-18zqsmu"), R(i, A(t).filterPlaceholder || "");
								}, [() => P(X(en()))]), re(n, () => h()[A(t).key], (e) => h(h()[A(t).key] = e, !0)), F(e, n);
							};
							r(i, (e) => {
								!A(t).hideFilterHeader && A(t).searchValue !== void 0 ? e(a) : !A(t).hideFilterHeader && A(J)[A(t).key] !== void 0 && e(I, 1);
							}), s(n), C((e) => T(n, 1, e, "svelte-18zqsmu"), [() => P(X([A(t).headerFilterClass]))]), F(e, n);
						});
						var a = D(i), I = (e) => {
							var t = te();
							F(e, t);
						};
						r(a, (e) => {
							b() && e(I);
						}), s(n), F(e, n);
					};
					r(lr, (e) => {
						tr && e(ur);
					});
					var dr = D(lr), ei = (e) => {
						var n = V(), r = g(n);
						k(r, () => t.svelteTableHeader, () => ({
							sortOrder: L(),
							sortBy: I()
						})), F(e, n);
					}, ti = (e) => {
						var n = it(), O = l(n);
						j(O, 17, () => t.columns, M, (e, t) => {
							var n = rt(), M = l(n), O = D(M), d = (e) => {
								var t = V(), n = g(t);
								a(n, () => L() === 1 ? oe() : se()), F(e, t);
							}, S = (e) => {
								var t = V(), n = g(t);
								a(n, ce), F(e, t);
							};
							r(O, (e) => {
								I() === A(t).key ? e(d) : A(t).sortable && e(S, 1);
							}), s(n), C((e) => {
								T(n, 1, e, "svelte-18zqsmu"), R(M, `${A(t).title ?? ""} `);
							}, [() => P(X([A(t).sortable ? "isSortable" : "", A(t).headerClass]))]), i("click", n, (e) => ar(e, A(t))), K("keypress", n, (e) => e.key === "Enter" && ar(e, A(t))), F(e, n);
						});
						var d = D(O), S = (e) => {
							var t = te();
							F(e, t);
						};
						r(d, (e) => {
							b() && e(S);
						}), s(n), F(e, n);
					};
					r(dr, (e) => {
						t.svelteTableHeader ? e(ei) : e(ti, -1);
					}), s(Q);
					var $ = D(Q);
					j($, 21, () => A(rr), M, (e, n, I) => {
						var L = V(), S = g(L), h = (e) => {
							var r = V(), i = g(r);
							k(i, () => t.svelteTableRow, () => ({
								row: A(n),
								n: I
							})), F(e, r);
						}, _ = (e) => {
							var L = ct(), S = g(L), h = l(S);
							j(h, 17, () => t.columns, M, (e, t, L) => {
								var M = at(), d = l(M), S = (e) => {
									let r = f(() => A(t).renderComponent.component || A(t).renderComponent);
									var i = V(), a = g(i);
									O(a, () => A(r), (e, r) => {
										r(e, ee(() => A(t).renderComponent.props || {}, {
											get row() {
												return A(n);
											},
											get col() {
												return A(t);
											}
										}));
									}), F(e, i);
								}, h = (e) => {
									var r = V(), i = g(r);
									a(i, () => A(t).renderValue ? A(t).renderValue(A(n), I, L) : A(t).value(A(n), I, L)), F(e, r);
								}, _ = (e) => {
									var r = U();
									C((e) => R(r, e), [() => A(t).renderValue ? A(t).renderValue(A(n), I, L) : A(t).value(A(n), I, L)]), F(e, r);
								};
								r(d, (e) => {
									A(t).renderComponent ? e(S) : A(t).parseHTML ? e(h, 1) : e(_, -1);
								}), s(M), C((e) => T(M, 1, e, "svelte-18zqsmu"), [() => P(X([
									typeof A(t).class == "string" ? A(t).class : null,
									typeof A(t).class == "function" ? A(t).class(A(n), I, L) : null,
									nn()
								]))]), i("click", M, (e) => cr(e, A(n), A(t).key)), K("keypress", M, (e) => e.key === "Enter" && cr(e, A(n), A(t).key)), F(e, M);
							});
							var _ = D(h), x = (e) => {
								var t = ot(), r = l(t);
								a(r, () => A(n).$expanded ? H() : ut(), !0), s(r), s(t), C((e) => T(t, 1, e, "svelte-18zqsmu"), [() => P(X(sn()))]), i("click", r, (e) => sr(e, A(n))), K("keypress", r, (e) => e.key === "Enter" && sr(e, A(n))), F(e, t);
							};
							r(_, (e) => {
								b() && e(x);
							}), s(S);
							var m = D(S, 2), w = (e) => {
								var r = st(), i = l(r), a = l(i);
								k(a, () => t.svelteTableExpanded ?? d, () => ({
									row: A(n),
									n: I
								})), s(i), s(r), C((e) => {
									T(r, 1, e, "svelte-18zqsmu"), y(i, "colspan", A(nr));
								}, [() => P(X(on()))]), F(e, r);
							};
							r(m, (e) => {
								A(n).$expanded && e(w);
							}), C((e) => {
								T(S, 1, e, "svelte-18zqsmu"), y(S, "tabindex", v() ? "0" : null);
							}, [() => P(X([
								typeof q() == "string" ? q() : null,
								typeof q() == "function" ? q()(A(n), I) : null,
								A(n).$expanded && an(),
								A(n).$selected && rn()
							]))]), i("click", S, (e) => or(e, A(n))), K("keypress", S, (e) => e.key === "Enter" && or(e, A(n))), F(e, L);
						};
						r(S, (e) => {
							t.svelteTableRow ? e(h) : e(_, -1);
						}), F(e, L);
					}), s($), s(Z), C((e, t, n) => {
						T(Z, 1, e, "svelte-18zqsmu"), T(Q, 1, t, "svelte-18zqsmu"), T($, 1, n, "svelte-18zqsmu");
					}, [
						() => P(X(W())),
						() => P(X(G())),
						() => P(X(dt()))
					]), F(e, Z), ie();
				})(e, {
					classNameTable: "whos-got-what",
					get columns() {
						return L;
					},
					get rows() {
						return A(b);
					}
				});
			}, (e, t) => {
				var n = U();
				C(() => R(n, A(t))), F(e, n);
			}), s(n), F(e, n);
		},
		$$slots: {
			title: !0,
			default: !0
		}
	}), ie();
}
// src/modules/notepad/whosGotWhat/mountWhosGotWhat.svelte.js
var W = N({ visible: !0 }), G = 0;
function n() {
	G ? W.visible = !0 : G = L(b, {
		props: W,
		target: document.body
	});
}
export { n as default };

//# sourceMappingURL=mountWhosGotWhat.svelte-rGO4hjTG.js.map