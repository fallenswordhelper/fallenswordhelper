import { t as te } from "./getMembrList-BZiMSu9z.js";
import { t } from "./sendEvent-BICvaXZw.js";
import { t as n } from "./createAnchor-A2Tml6Cp.js";
import { t as r } from "./createSpan-BUrD96vK.js";
import { t as i } from "./currentGuildId-Dez36reP.js";
import { t as a } from "./getElementsByTagName-BF7GXjp1.js";
import { t as o } from "./interceptSubmit-D2k79xmv.js";
import { t as s } from "./jQueryNotPresent-BYxVr5cR.js";
import { t as c } from "./onclick-CPLOaS-S.js";
import { t as l } from "./querySelector-BqTxtTyp.js";
import { t as u } from "./calf-CFMXEH_H.js";
import { p, xt as f } from "./constants-DcTCECZz.js";
import { t as d } from "./layout-B0yvanw7.js";
import { t as m } from "./alpha-BBbaDYOy.js";
import { t as h } from "./createButton-CABWawdZ.js";
import { t as g } from "./createDiv-BVWB432F.js";
import { t as _ } from "./cElement-C1nJaCWq.js";
import { t as v } from "./getTextTrim-CdcfNgkx.js";
import { t as y } from "./sortHeader-pECHkAaS.js";
import { n as b, r as x } from "./idb-CURuRLpJ.js";
import { t as S } from "./intValue-BdBzlTCl.js";
import { t as C } from "./indexAjaxDoc-NX5PympK.js";
import { t as w } from "./guild-xgIbQHNI.js";
import { t as T } from "./arrayFrom-BvkfFEPq.js";
import { t as E } from "./_dataAccess-B1JXdQ9J.js";
import { t as D } from "./all-C4W50BcX.js";
import { t as O } from "./isArray-PYVr_yCW.js";
import { t as k } from "./addCommas-BmLUa77J.js";
// src/modules/guild/advisor/advisorTable.js
var A = "fsh_advisor", j = {
	col: 0,
	desc: !1
}, M = 1, N = 2, P = /* @__PURE__ */ new Set([0, N]);
function F(e, t, n, r) {
	let i = e.tHead.rows[0].insertCell(t);
	i.className = "header", i.align = "center", i.innerHTML = `<font size="1"><b>${n}</b></font>`, [...e.tBodies[0].rows].forEach((e) => {
		let n = e.insertCell(t);
		n.align = "center", n.className = "fshXSmall", n.append(g({ className: r }));
	});
}
function I(e) {
	let t = e.lastElementChild, n = h();
	t.replaceWith(n), n.append(t);
}
var L = (e) => v(e.cells[0]);
async function R(e) {
	(function(e) {
		let { rows: t } = e, n = t[t.length - 1];
		e.createTHead().append(t[0]);
		let r = (
		// src/modules/common/cElement/createTFoot.js
		function(e) {
			return _("tfoot", e);
		})();
		r.append(n), e.append(r), n.cells[0].colSpan = 3;
	})(e), F(e, M, "Lvl", "fshAdvLvl"), F(e, N, "Rank", "fshAdvRank"), e.classList.add("fshAdvisor");
	let [n] = e.tHead.rows;
	[...n.cells].forEach(I);
	let [r] = e.tBodies, i = await b(A) ?? j;
	return y({
		draw: function({ col: e, desc: t }) {
			let n = t ? -1 : 1;
			r.append(...[...r.rows].sort((t, r) => n * function(e, t, n) {
				let [r, i] = [t, n].map((t) => v(t.cells[e]));
				return P.has(e) ? m(r, i) : S(r) - S(i);
			}(e, t, r)));
		},
		header: n,
		save: function(e) {
			t("advisor", "sort"), x(A, e);
		},
		sort: i,
		textCols: P
	});
}
// src/modules/app/guild/advisorView.js
function z(e) {
	return w({
		subcmd: "advisor",
		subcmd2: "view",
		period: e
	});
}
// src/modules/_dataAccess/daAdvisor.js
var B = (e) => S(v(e));
function V(e) {
	return {
		player: {
			level: 0,
			name: v(e.cells[0])
		},
		stats: [
			3,
			4,
			5,
			6,
			7,
			9,
			1,
			2,
			8
		].map((t) => B(e.cells[t]))
	};
}
async function H(e) {
	return function(e) {
		if (!e) return { s: !1 };
		let t = l("#pCC table table", e);
		return {
			r: T(t.rows).slice(1, -1).map(V),
			s: !0
		};
	}(await C({
		cmd: "guild",
		subcmd: "advisor",
		subcmd2: "view",
		period: e
	}));
}
// src/modules/guild/advisor/lastEightDays.js
var U = [
	1,
	2,
	3,
	4,
	5,
	6,
	7,
	8
], W = 3, G = "fshAdvLoading", K = (e, t) => e.map((e, n) => e + t[n]), q = (e) => [
	e[6],
	e[7],
	e[6] + e[7],
	e[1],
	e[2],
	e[3],
	e[4],
	e[8],
	e[5]
];
function J(e) {
	let t = 0;
	return e(t), D(U.map(async (n) => {
		let { r } = await function(e) {
			return E(z, H, e);
		}(n);
		if (!O(r)) throw Error(`No advisor data for day ${n}`);
		return t += 1, e(t), r;
	}));
}
function Y(e) {
	let t = /* @__PURE__ */ new Map();
	return e.flat().forEach(({ player: { name: e }, stats: n }) => {
		let r = t.get(e);
		t.set(e, r ? K(r, n) : n);
	}), t;
}
function X(e, t, n) {
	n.forEach((n, r) => {
		let i = e.cells[r + t];
		(i.querySelector("font") ?? i).textContent = k(n);
	});
}
function Z(e, t) {
	let n = U.map(() => 0).concat(0), r = [...e.tBodies[0].rows], i = r.map((e) => q(t.get(L(e)) ?? n));
	(function(e) {
		let t = [...e.tHead.rows[0].cells], n = t.map((e) => getComputedStyle(e).width);
		t.forEach((e, t) => {
			e.style.width = n[t];
		});
	})(e), r.forEach((e, t) => X(e, W, i[t])), X(e.tFoot.rows[0], 1, i.reduce((e, t) => K(e, t), n));
}
async function Q(e, t) {
	e.classList.add(G);
	try {
		Z(e, Y(await J((n) => {
			e.classList.contains(G) && (t.textContent = `Loading last ${U.length} days: ${n} of ${U.length}`);
		}))), t.textContent = "Last 8 Days", t.title = "Today and the 7 days before it";
	} catch {
		t.textContent = "Couldn't load the last 8 days", t.title = "This is the Summary. Reload the page to try again.";
	}
	e.classList.remove(G);
}
// src/modules/guild/advisor/guildAdvisor.js
function $(e) {
	let t = r({ className: "fshAdvNote" });
	t.append(e), l(".custombutton", d())?.after(t);
}
async function ee(e) {
	let t = await te(!1);
	t && function(e, t) {
		[...e.tBodies[0].rows].forEach((e) => (
		// src/modules/guild/advisor/addMembers.js
		function(e, t) {
			let r = L(t), i = e[r];
			if (!i) return;
			let [a, o, s] = t.cells, c = n({
				href: `${f}${i.id}`,
				textContent: r
			});
			(a.querySelector("font") ?? a).replaceChildren("\xA0", c), o.firstElementChild.textContent = i.level;
			let l = i.rank_name.trim();
			s.firstElementChild.textContent = l, s.title = l;
		})(t, e));
	}(e, t);
}
async function e() {
	if (s() || !i()) return;
	let e = a("table", d())[1];
	if (!e) return;
	o();
	let l = u.subcmd2 === "weekly";
	l || function() {
		let e = n({
			href: `${p}guild&subcmd=advisor&subcmd2=weekly`,
			textContent: "Last 8 Days"
		});
		c(e, () => t("advisor", "summary")), $(e);
	}();
	let f = await R(e);
	await Promise.all([ee(e).then(f), l && function(e) {
		let t = r({ className: "fshBold" });
		return $(t), Q(e, t);
	}(e).then(f)]);
}
export { e as default };

//# sourceMappingURL=guildAdvisor-CURX4MJR.js.map