import { $ as e, A as t, B as n, F as r, G as i, H as a, I as o, K as s, L as c, M as l, O as u, P as d, R as f, S as p, St as m, T as h, U as g, V as _, W as v, _ as y, _t as b, at as x, dt as S, et as C, gt as w, i as ee, it as T, j as E, k as D, nt as O, ot as k, pt as A, q as j, r as M, rt as N, v as te, vt as ne, wt as re, x as ie, xt as P, y as F } from "./disclose-version-VpsR00ry.js";
import { t as I } from "./daGuildReport-BGfQKiAx.js";
import { t as L } from "./ranksView-BIOYfJ_X.js";
import { t as R } from "./sendEvent-DH5ZvYwi.js";
import { t as z } from "./all-C4W50BcX.js";
import { t as B } from "./fromEntries-COvL1suy.js";
import { t as V } from "./lastActivityToDays-sy3Y8xon.js";
import { t as ae } from "./numberIsNaN-CUzBEpyj.js";
import { t as H } from "./playerLink-CxDgdVgd.js";
import { t as oe } from "./uniq-Si6ZvuQD.js";
import { t as se } from "./ModalTitled-Cp8iG1H6.js";
import { t as U } from "./addCommas-BmLUa77J.js";
// src/modules/common/SvelteTable.svelte
var ce = a("<input/>"), le = a("<option> </option>"), ue = a("<select><option> </option><!></select>"), de = a("<th><!></th>"), fe = a("<th></th>"), pe = a("<tr class=\"svelte-18zqsmu\"><!><!></tr>"), me = a("<th tabindex=\"0\"> <!></th>"), he = a("<tr><!><!></tr>"), ge = a("<td><!></td>"), _e = a("<td><span class=\"isClickable svelte-18zqsmu\" tabindex=\"0\" role=\"button\"></span></td>"), ve = a("<tr><td><!></td></tr>"), ye = a("<tr><!><!></tr> <!>", 1), be = a("<table><thead><!><!></thead><tbody></tbody></table>");
function xe(a, o) {
	ne(o, !0);
	let c = M(o, "sortOrders", 19, () => [1, -1]), v = M(o, "sortBy", 15, ""), P = M(o, "sortOrder", 31, () => k(c()?.[0] || 1)), I = M(o, "filterSelections", 31, () => k({})), L = M(o, "expanded", 31, () => k([])), R = M(o, "selected", 31, () => k([])), z = M(o, "expandRowKey", 3, null), B = M(o, "rowKey", 19, z), V = M(o, "expandSingle", 3, !1), ae = M(o, "selectSingle", 3, !1), H = M(o, "selectOnClick", 3, !1), oe = M(o, "iconAsc", 3, "▲"), se = M(o, "iconDesc", 3, "▼"), U = M(o, "iconSortable", 3, ""), xe = M(o, "iconExpand", 3, "▼"), Se = M(o, "iconExpanded", 3, "▲"), W = M(o, "showExpandIcon", 3, !1), G = M(o, "classNameTable", 3, ""), K = M(o, "classNameThead", 3, ""), Ce = M(o, "classNameTbody", 3, ""), we = M(o, "classNameSelect", 3, ""), Te = M(o, "classNameInput", 3, ""), q = M(o, "classNameRow", 3, null), Ee = M(o, "classNameCell", 3, ""), De = M(o, "classNameRowSelected", 3, null), Oe = M(o, "classNameRowExpanded", 3, null), ke = M(o, "classNameExpandedContent", 3, ""), Ae = M(o, "classNameCellExpand", 3, ""), je = M(o, "clickCol", 3, () => {}), Me = M(o, "clickRow", 3, () => {}), Ne = M(o, "clickExpand", 3, () => {}), Pe = M(o, "clickCell", 3, () => {}), Fe = A(() => "");
	if (!Array.isArray(L())) throw "'expanded' needs to be an array";
	if (!Array.isArray(R())) throw "'selection' needs to be an array";
	z() !== null && console.warn("'expandRowKey' is deprecated in favour of 'rowKey'"), De() && !B() && console.error("'rowKey' is needed to use 'classNameRowSelected'");
	let Ie = o.columns.some((e) => !e.hideFilterHeader && (e.filterOptions !== void 0 || e.searchValue !== void 0)), J = A(k({})), Y = w(() => Object.fromEntries(o.columns.map((e) => [e.key, e]))), Le = w(() => +!!W() + o.columns.length), Re = w(() => o.rows.filter((e) => Object.keys(I()).every((t) => {
		let n = null;
		if (j(Y)[t] === void 0) return !0;
		if (!j(Y)[t]?.searchValue) n = !1;
		else if (I()[t] === "") return !0;
		else j(Y)[t].searchValue.length === 1 ? n = (j(Y)[t].searchValue(e) + "").toLocaleLowerCase().indexOf((I()[t] + "").toLocaleLowerCase()) >= 0 : j(Y)[t].searchValue.length === 2 && (n = !!j(Y)[t].searchValue(e, I()[t] + ""));
		return n || I()[t] === void 0 || I()[t] === (typeof j(Y)[t].filterValue == "function" ? j(Y)[t].filterValue(e) : j(Y)[t].value(e));
	})).map((e) => Object.assign({}, e, {
		$sortOn: j(Fe)(e),
		$expanded: B() !== null && L().indexOf(e[B()]) >= 0,
		$selected: B() !== null && R().indexOf(e[B()]) >= 0
	})).sort((e, t) => v() ? e.$sortOn > t.$sortOn ? P() : e.$sortOn < t.$sortOn ? -P() : 0 : 0)), X = (e) => [].concat(e).filter((e) => e !== null && typeof e == "string" && e !== "").join(" "), ze = () => {
		S(J, {}, !0), o.columns.forEach((e) => {
			typeof e.filterOptions == "function" ? j(J)[e.key] = e.filterOptions(o.rows) : Array.isArray(e.filterOptions) && (j(J)[e.key] = e.filterOptions.map((e) => ({
				name: e,
				value: e
			})));
		});
	};
	C(() => {
		let e = j(Y)[v()];
		e !== void 0 && e.sortable === !0 && typeof e.value == "function" && S(Fe, (t) => e.value(t));
	}), C(() => {
		Ie && o.columns && o.rows && ze();
	});
	let Be = (e) => e === v() ? c()[(c().findIndex((e) => e === P()) + 1) % c().length] : c()[0], Ve = (e, t) => {
		t.sortable && (P(Be(t.key)), v(P() ? t.key : void 0)), je()({
			event: e,
			col: t,
			key: t.key
		});
	}, He = (e, t) => {
		H() && (ae() ? R().includes(t[B()]) ? R([]) : R([t[B()]]) : R().includes(t[B()]) ? R(R().filter((e) => e != t[B()])) : R([...R(), t[B()]].sort())), Me()({
			event: e,
			row: t
		});
	}, Ue = (e, t) => {
		t.$expanded = !t.$expanded;
		let n = t[B()];
		V() && t.$expanded ? L([n]) : V() ? L([]) : t.$expanded ? L([...L(), n]) : L(L().filter((e) => e != n)), Ne()({
			event: e,
			row: t
		});
	}, We = (e, t, n) => {
		Pe()({
			event: e,
			row: t,
			key: n
		});
	};
	var Z = be(), Q = O(Z), Ge = O(Q), Ke = (t) => {
		var i = pe(), a = O(i);
		E(a, 17, () => o.columns, l, (t, i) => {
			var a = de(), o = O(a), s = (t) => {
				var r = ce();
				te(r), e((e) => {
					h(r, 1, e, "svelte-18zqsmu"), F(r, "placeholder", j(i).filterPlaceholder);
				}, [() => d(X(Te()))]), y(r, () => I()[j(i).key], (e) => I(I()[j(i).key] = e, !0)), n(t, r);
			}, c = (t) => {
				var r = ue(), a = O(r), o = T(a, !0);
				a.value = (a.__value = void 0, "");
				var s = x(a);
				E(s, 17, () => j(J)[j(i).key], l, (t, r) => {
					var i = le(), a = T(i, !0), o = {};
					e(() => {
						f(a, j(r).name), o !== (o = j(r).value) && (i.value = (i.__value = o) ?? "");
					}), n(t, i);
				}), m(r), p(r), e((e) => {
					h(r, 1, e, "svelte-18zqsmu"), f(o, j(i).filterPlaceholder || "");
				}, [() => d(X(we()))]), ie(r, () => I()[j(i).key], (e) => I(I()[j(i).key] = e, !0)), n(t, r);
			};
			r(o, (e) => {
				!j(i).hideFilterHeader && j(i).searchValue !== void 0 ? e(s) : !j(i).hideFilterHeader && j(J)[j(i).key] !== void 0 && e(c, 1);
			}), m(a), e((e) => h(a, 1, e, "svelte-18zqsmu"), [() => d(X([j(i).headerFilterClass]))]), n(t, a);
		});
		var s = x(a), c = (e) => {
			var t = fe();
			n(e, t);
		};
		r(s, (e) => {
			W() && e(c);
		}), m(i), n(t, i);
	};
	r(Ge, (e) => {
		Ie && e(Ke);
	});
	var qe = x(Ge), Je = (e) => {
		var t = _(), r = N(t);
		D(r, () => o.svelteTableHeader, () => ({
			sortOrder: P(),
			sortBy: v()
		})), n(e, t);
	}, Ye = (a) => {
		var c = he(), u = O(c);
		E(u, 17, () => o.columns, l, (a, o) => {
			var c = me(), l = O(c), u = x(l), p = (e) => {
				var r = _(), i = N(r);
				t(i, () => P() === 1 ? oe() : se()), n(e, r);
			}, g = (e) => {
				var r = _(), i = N(r);
				t(i, U), n(e, r);
			};
			r(u, (e) => {
				v() === j(o).key ? e(p) : j(o).sortable && e(g, 1);
			}), m(c), e((e) => {
				h(c, 1, e, "svelte-18zqsmu"), f(l, `${j(o).title ?? ""} `);
			}, [() => d(X([j(o).sortable ? "isSortable" : "", j(o).headerClass]))]), i("click", c, (e) => Ve(e, j(o))), s("keypress", c, (e) => e.key === "Enter" && Ve(e, j(o))), n(a, c);
		});
		var p = x(u), g = (e) => {
			var t = fe();
			n(e, t);
		};
		r(p, (e) => {
			W() && e(g);
		}), m(c), n(a, c);
	};
	r(qe, (e) => {
		o.svelteTableHeader ? e(Je) : e(Ye, -1);
	}), m(Q);
	var $ = x(Q);
	E($, 21, () => j(Re), l, (a, c, p) => {
		var v = _(), y = N(v), b = (e) => {
			var t = _(), r = N(t);
			D(r, () => o.svelteTableRow, () => ({
				row: j(c),
				n: p
			})), n(e, t);
		}, S = (a) => {
			var v = ye(), y = N(v), b = O(y);
			E(b, 17, () => o.columns, l, (a, o, l) => {
				var v = ge(), y = O(v), b = (e) => {
					let t = w(() => j(o).renderComponent.component || j(o).renderComponent);
					var r = _(), i = N(r);
					u(i, () => j(t), (e, t) => {
						t(e, ee(() => j(o).renderComponent.props || {}, {
							get row() {
								return j(c);
							},
							get col() {
								return j(o);
							}
						}));
					}), n(e, r);
				}, x = (e) => {
					var r = _(), i = N(r);
					t(i, () => j(o).renderValue ? j(o).renderValue(j(c), p, l) : j(o).value(j(c), p, l)), n(e, r);
				}, S = (t) => {
					var r = g();
					e((e) => f(r, e), [() => j(o).renderValue ? j(o).renderValue(j(c), p, l) : j(o).value(j(c), p, l)]), n(t, r);
				};
				r(y, (e) => {
					j(o).renderComponent ? e(b) : j(o).parseHTML ? e(x, 1) : e(S, -1);
				}), m(v), e((e) => h(v, 1, e, "svelte-18zqsmu"), [() => d(X([
					typeof j(o).class == "string" ? j(o).class : null,
					typeof j(o).class == "function" ? j(o).class(j(c), p, l) : null,
					Ee()
				]))]), i("click", v, (e) => We(e, j(c), j(o).key)), s("keypress", v, (e) => e.key === "Enter" && We(e, j(c), j(o).key)), n(a, v);
			});
			var S = x(b), C = (r) => {
				var a = _e(), o = O(a);
				t(o, () => j(c).$expanded ? xe() : Se(), !0), m(o), m(a), e((e) => h(a, 1, e, "svelte-18zqsmu"), [() => d(X(Ae()))]), i("click", o, (e) => Ue(e, j(c))), s("keypress", o, (e) => e.key === "Enter" && Ue(e, j(c))), n(r, a);
			};
			r(S, (e) => {
				W() && e(C);
			}), m(y);
			var T = x(y, 2), k = (t) => {
				var r = ve(), i = O(r), a = O(i);
				D(a, () => o.svelteTableExpanded ?? re, () => ({
					row: j(c),
					n: p
				})), m(i), m(r), e((e) => {
					h(r, 1, e, "svelte-18zqsmu"), F(i, "colspan", j(Le));
				}, [() => d(X(ke()))]), n(t, r);
			};
			r(T, (e) => {
				j(c).$expanded && e(k);
			}), e((e) => {
				h(y, 1, e, "svelte-18zqsmu"), F(y, "tabindex", H() ? "0" : null);
			}, [() => d(X([
				typeof q() == "string" ? q() : null,
				typeof q() == "function" ? q()(j(c), p) : null,
				j(c).$expanded && Oe(),
				j(c).$selected && De()
			]))]), i("click", y, (e) => He(e, j(c))), s("keypress", y, (e) => e.key === "Enter" && He(e, j(c))), n(a, v);
		};
		r(y, (e) => {
			o.svelteTableRow ? e(b) : e(S, -1);
		}), n(a, v);
	}), m($), m(Z), e((e, t, n) => {
		h(Z, 1, e, "svelte-18zqsmu"), h(Q, 1, t, "svelte-18zqsmu"), h($, 1, n, "svelte-18zqsmu");
	}, [
		() => d(X(G())),
		() => d(X(K())),
		() => d(X(Ce()))
	]), n(a, Z), b();
}
v(["click"]);
// src/modules/notepad/whosGotWhat/WhosGotWhat.svelte
var Se = a("<div class=\"content svelte-1u8rhii\"><!></div>");
function W(t, r) {
	ne(r, !0);
	let i = M(r, "visible", 15, !0), a = [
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
			renderValue: (e) => H(e.id, e.name),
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
			renderValue: (e) => U(e.guild_xp)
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
			renderValue: (e) => ae(e.max_stamina) ? "" : U(e.max_stamina)
		}
	], s = A(k([])), c = ({ equipped: e }) => !e, l = ({ player: { id: e } }) => e, u = (e) => e.members, d = (e) => e.r.flatMap(u), p = (e) => (t, n) => ({
		...t,
		slot: n + 1,
		activity: V(t.last_activity),
		pack: e[t.id] ?? 0
	});
	function h(e) {
		R("Whos Got What", e);
	}
	function _() {
		h("close"), i(!1);
	}
	function v([e, t]) {
		let n = e.r.filter(c).map(l), r = B(oe(n).map((e) => [e, n.filter((t) => t === e).length]));
		return d(t).map(p(r));
	}
	async function y() {
		let [e, t] = await z([I(), L()]);
		if (e?.s && t?.s) {
			let n = v([e, t]);
			S(s, n, !0);
		}
	}
	let x = w(() => {
		if (i()) return y();
	});
	se(t, {
		close: _,
		get visible() {
			return i();
		},
		title: (e) => {
			P();
			var t = g("Who's Got What");
			n(e, t);
		},
		children: (t, r) => {
			var i = Se(), c = O(i);
			o(c, () => j(x), (e) => {
				var t = g("Loading...");
				n(e, t);
			}, (e) => {
				xe(e, {
					classNameTable: "whos-got-what",
					get columns() {
						return a;
					},
					get rows() {
						return j(s);
					}
				});
			}, (t, r) => {
				var i = g();
				e(() => f(i, j(r))), n(t, i);
			}), m(i), n(t, i);
		},
		$$slots: {
			title: !0,
			default: !0
		}
	}), b();
}
// src/modules/notepad/whosGotWhat/mountWhosGotWhat.svelte.js
var G = k({ visible: !0 }), K = 0;
function Ce() {
	K ? G.visible = !0 : K = c(W, {
		props: G,
		target: document.body
	});
}
export { Ce as default };

//# sourceMappingURL=mountWhosGotWhat.svelte-C0qtP0-A.js.map