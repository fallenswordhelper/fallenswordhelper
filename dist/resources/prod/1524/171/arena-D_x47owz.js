import { n as e } from "./rolldown-runtime-DKYsOz5J.js";
import { t as Z } from "./sendEvent-BICvaXZw.js";
import { t as n } from "./arena-Dg5UMxYQ.js";
import { t as r } from "./all-C4W50BcX.js";
import { t as f } from "./getElementById-Cbk_S2nL.js";
import { t as a } from "./interceptSubmit-D2k79xmv.js";
import { t as ee } from "./jQueryNotPresent-BYxVr5cR.js";
import { t as o } from "./querySelectorArray-DJXTmWUP.js";
import { n as s, r as c } from "./idb-CURuRLpJ.js";
import { t as te } from "./closestTr-D0WlXh9x.js";
import { t as l } from "./entries-CziJT7Xb.js";
import { t as u } from "./isObject-CDmaKmfU.js";
import { t as d } from "./partial-Dx0l5SL8.js";
import { i, n as p, r as m, t as h } from "./assets-CwkqtpEy.js";
import { t as g } from "./dataObj-DSim5D6J.js";
import { t as _ } from "./createButton-CABWawdZ.js";
import { t as ne } from "./createSpan-BUrD96vK.js";
import { t as v } from "./onclick-CPLOaS-S.js";
import { n as re, r as ie, t as y } from "./lvlTests-BWedZ9F_.js";
import { t as b } from "./getText-BSwwOoYz.js";
import { t as ae } from "./intValue-BdBzlTCl.js";
import { t as x } from "./regExpFirstCapture-CngW5js5.js";
import "./constants-DcTCECZz.js";
import { t as oe } from "./currentGuildId-Dez36reP.js";
import { t as S } from "./isArray-PYVr_yCW.js";
import { t as C } from "./setTipped-Drht0BSC.js";
import { t as w } from "./numberIsNaN-CUzBEpyj.js";
import { t as T } from "./sortHeader-pECHkAaS.js";
// src/modules/app/arena/view.js
function E() {
	return n({ subcmd: "view" });
}
// src/modules/arena/arenaFull.js
function se(e, t, [n, r]) {
	let f = e.find(([, e]) => e === n);
	return f && (te(f[0]).style.backgroundColor = "#ff0000", t[n] = r), t;
}
// src/modules/arena/arenaRows.js
function D(e) {
	return [...e.tBodies[0].rows].slice(1);
}
// src/modules/arena/filterRows.js
var ce = 7, le = (e, t) => l(t).every(([t, n]) => !n || e.cells[t].dataset.order === n);
function ue(e, { flags: t = {}, hideMoves: n, maxLvl: r, minLvl: f }) {
	if (n && e.classList.contains("moveMax") || !le(e, t)) return !1;
	let a = ae(b(e.cells[ce]));
	return y(re, a, f, r);
}
function O(e) {
	o(i).forEach((t) => {
		{
			let n = e, r = D(t);
			r.forEach((e) => {
				e.hidden = !ue(e, n);
			}), function(e) {
				return e.tFoot || e.createTFoot().insertRow().append(function() {
					let e = document.createElement("td");
					return e.className = "fshCenter", e.colSpan = 10, e.textContent = "No matching tournaments", e;
				}()), e.tFoot;
			}(t).hidden = r.some((e) => !e.hidden);
		}
	});
}
// src/modules/arena/setOpts.js
var k = 0, A = 0, j = () => k, M = () => A;
function N() {
	c(p, k);
}
function P(e, t) {
	k ||= {}, k.minLvl = e, k.maxLvl = t, N();
}
function F() {
	O(k);
}
function I(e) {
	k = {
		...k,
		...e
	}, N(), F();
}
function L() {
	Z("arena", "changeLvls"), ie(P, F);
}
function R() {
	Z("arena", "resetLvls"), P(g.arenaMinLvl, g.arenaMaxLvl), $("#fshMinLvl").val(k.minLvl), $("#fshMaxLvl").val(k.maxLvl), F();
}
function z(e) {
	Z("arena", "hideMoves"), k ||= {}, k.hideMoves = e.target.checked, N(), F();
}
// src/modules/arena/flagFilters.js
var B = [
	[4, "Specials"],
	[5, "Hell Forge"],
	[6, "Epic"]
], V = [
	{ text: "any" },
	{
		text: "only with",
		want: "1"
	},
	{
		text: "only without",
		want: "0"
	}
], H = (e) => V.findIndex(({ want: t }) => t === j().flags?.[e]);
function U(e, [t, n]) {
	let { text: r, want: f = "" } = V[H(t)], a = `${n}: ${r}`;
	e.dataset.want = f, e.dataset.tooltip = a, e.setAttribute("aria-label", a);
}
function de(e) {
	let t = _({
		className: "fshFlagFilter",
		textContent: e[1]
	});
	return t.append(ne()), U(t, e), v(t, () => {
		Z("arena", "flagFilter", e[1]), function(e) {
			let { want: t } = V[(H(e) + 1) % V.length];
			I({ flags: {
				...j().flags,
				[e]: t
			} });
		}(e[0]), U(t, e);
	}), t;
}
function W(e, t, n, r) {
	$(`#${e}`, t).val(j()?.[n] ?? g[r]);
}
function G(e, t) {
	let n = x(/(?<move>\d)\.png/, $("img", t).attr("src"));
	n && $(t).attr("data-order", n);
}
function et(e, t) {
	let n = $(t), r = n.children();
	(function(e, t) {
		let n = x(/#\s(?<id>\d+)/, t.eq(0).text());
		n && u(j()?.id) && (j().id[n] = n, M()?.[n] || (e.css("background-color", "#F5F298"), e.find("tr").css("background-color", "#F5F298")));
	})(n, r), function(e) {
		let t = e.eq(1), n = t.text().split(/\s\/\s/);
		n && t.attr("data-order", (Number(n[0]) - Number(n[1])) * 100 + Number(n[1]));
	}(r), function(e) {
		let t = e.eq(2);
		t.attr("data-order", $("td", t).first().text().replace(/[,\s]/g, ""));
	}(r), r.slice(4, 7).each(G), function(e, t) {
		let n = e.eq(8);
		j()?.moves && function(e, t) {
			let n = x(m, $("img", e).attr("src"));
			n && (j()?.moves?.[n] === 3 && t.addClass("moveMax"), e.attr("data-order", n));
		}(n, t);
	}(r, n), function(e) {
		let t = e.eq(8);
		t.children("table").length === 1 && t.attr("data-order", t.find("td").first().text().replace(/[,\s]/g, ""));
	}(r);
}
// src/modules/arena/participants.js
var tt = (e) => [e, Number(e.previousElementSibling.value)];
function nt(e, t) {
	return e.r.arenas ? t.concat(e.r.arenas.find((e) => e.id === t[1])) : t;
}
function rt(e, t) {
	return t.guild_id === e ? `<span class="fshRed">${t.name}</span>` : t.name;
}
function K(e) {
	e?.classList && e.classList.add("fshGray");
}
var it = (e, t) => t.reward_type === 1 && e.r.moves && ((e) => e && e.max === 3)(((e, t) => e.r.moves.find((e) => e.id === t.reward))(e, t));
function at(e, [t, , n]) {
	n && it(e, n) && K(t);
}
var ot = [
	u,
	(e) => S(e.players),
	(e) => e.players.length > 0
];
function st(e, [t, , n]) {
	ot.every((e) => e(n)) && (C(n.players.map(d(rt, e)).join("<br>"), t), t.classList.add("tip-static"), e && t.value === "Join" && function(e, t, n) {
		n.players.filter((t) => t.guild_id === e).length === n.max_players / 4 && K(t);
	}(e, t, n));
}
// src/modules/arena/sortTables.js
var q = 3, ct = 8, lt = {
	col: 0,
	desc: !1
};
function J(e, t) {
	let n = e.cells[t], r = n.dataset.order ?? b(n).replace(/[#,\s]/g, ""), f = Number(r);
	return w(f) ? r : f;
}
function Y(e, t, n) {
	let [r, f] = [J(t, e), J(n, e)];
	return Number(r > f) - Number(r < f);
}
var X = (e, t) => Y(q, e, t);
function ut({ col: e, desc: t }) {
	let n = t ? -1 : 1;
	return e === q ? (e, t) => n * X(e, t) : (t, r) => X(t, r) || n * Y(e, t, r);
}
function dt(e, t) {
	let [n] = e.tBodies, [r] = n.rows;
	e.classList.add("fshArenaTable"), function(e) {
		let t = e.cells[ct], n = _({ textContent: b(t).trim() });
		t.replaceChildren(n);
	}(r);
	let f = j().sort?.[t] ?? lt;
	T({
		draw: function(t) {
			n.append(...D(e).sort(ut(t)));
		},
		header: r,
		save: function(e) {
			Z("arena", "sortHandler"), j().sort = {
				...j().sort,
				[t]: e
			}, N();
		},
		sort: f
	});
}
// src/modules/arena/arena.js
var t = /* @__PURE__ */ e({ default: () => Q });
async function en() {
	let e = E().catch(() => ({}));
	(function(e, t) {
		o("#arenaTypeTabs tr[style=\"display: none;\"]").forEach((e) => e.remove());
		let n = o(i);
		(function(e) {
			k = e || {}, A = k.id || {}, k.id = {};
		})(e), function(e) {
			$(e.flatMap(D)).each(et);
		}(n), function(e) {
			if (!u(e)) return;
			let t = o("#arenaTypeTabs tr:not([style=\"display: none;\"]) input[type=\"submit\"]").map((e) => [e, e.previousElementSibling.value]), n = l(e).reduce(d(se, t), {});
			c("fsh_arenaFull", n);
		}(t), function() {
			let e = $("#pCC > table > tbody > tr:nth-child(4)"), t = $(h);
			(
			// src/modules/arena/filterHeader.js
			function(e) {
				let t = $("#fshHideMoves", e);
				j()?.hideMoves != null && t.prop("checked", j().hideMoves), t.on("click", z);
			})(t), function(e) {
				W("fshMinLvl", e, "minLvl", "arenaMinLvl");
			}(t), function(e) {
				W("fshMaxLvl", e, "maxLvl", "arenaMaxLvl");
			}(t), function(e) {
				$("#fshMinLvl, #fshMaxLvl", e).on("input", L), $("#fshReset", e).on("click", R);
			}(t), function(e, t) {
				let n = B.map(de);
				e.append(...n), v(t, () => {
					I({ flags: {} }), n.forEach((e, t) => U(e, B[t]));
				});
			}($("#fshFlagFilters", t)[0], $("#fshReset", t)[0]), $("td", e).append(t);
		}(), N(), n.forEach(dt), O(j());
	})(...await r([s(p), s("fsh_arenaFull")])), function(e) {
		if (!e?.s || !u(e.r)) return;
		let t = function(e) {
			return o("#arenaTypeTabs tr:not([style=\"display: none;\"]) input[type=\"submit\"]").map(tt).map(d(nt, e));
		}(e);
		t.forEach(d(st, oe())), t.forEach(d(at, e));
	}(await e);
}
function Q() {
	ee() || (f("arenaTypeTabs") ? (a(), en()) : Z("arena", "Join error screen ?"));
}
export { Q as default, E as n, t };

//# sourceMappingURL=arena-D_x47owz.js.map