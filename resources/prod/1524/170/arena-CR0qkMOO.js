import { n as e } from "./rolldown-runtime-DKYsOz5J.js";
import { t } from "./sendEvent-DH5ZvYwi.js";
import { t as n } from "./arena-CDSAfVoC.js";
import { t as r } from "./all-C4W50BcX.js";
import { t as i } from "./interceptSubmit-CS7vQUOT.js";
import { t as a } from "./jQueryNotPresent-BrToAlml.js";
import { t as ee } from "./loadDataTables-D-o5SeK-.js";
import { t as o } from "./querySelectorArray-DpCExRwK.js";
import { n as s, r as c } from "./idb-CP8fwoOD.js";
import { t as l } from "./closestTr-BzmKQbTr.js";
import { t as te } from "./entries-CziJT7Xb.js";
import { t as u } from "./isObject-CDmaKmfU.js";
import { t as d } from "./partial-Dx0l5SL8.js";
import { i as f, n as p, r as m, t as h } from "./assets-CDNK_NoR.js";
import { n as g, t as _ } from "./lvlTests-cAHt7sc6.js";
import { t as v } from "./intValue-BdBzlTCl.js";
import { t as ne } from "./changeMinMax-B9uCpMxC.js";
import { t as y } from "./dataObj-DS1S2KPC.js";
import { t as b } from "./regExpFirstCapture-C6YGwScK.js";
import { K as re } from "./constants-U9rLdBPe.js";
import { t as ie } from "./currentGuildId-DtMabCH6.js";
import { t as x } from "./isArray-PYVr_yCW.js";
import { t as S } from "./setTipped-Drht0BSC.js";
// src/modules/app/arena/view.js
function C() {
	return n({ subcmd: "view" });
}
// src/modules/arena/arenaFull.js
function w(e, t, [n, r]) {
	let i = e.find(([, e]) => e === n);
	return i && (l(i[0]).style.backgroundColor = "#ff0000", t[n] = r), t;
}
function T(e) {
	if (!u(e)) return;
	let t = o("#arenaTypeTabs tr:not([style=\"display: none;\"]) input[type=\"submit\"]").map((e) => [e, e.previousElementSibling.value]), n = te(e).reduce(d(w, t), {});
	c("fsh_arenaFull", n);
}
// src/modules/arena/setOpts.js
var E = 0, D = 0, O = () => E, k = () => D;
function A() {
	c(p, E);
}
function j(e, t) {
	E ||= {}, E.minLvl = e, E.maxLvl = t, A();
}
function M() {
	$("#arenaTypeTabs table[width=\"635\"]").DataTable().draw();
}
function N() {
	t("arena", "changeLvls"), ne(j, M);
}
function P() {
	t("arena", "resetLvls"), j(y.arenaMinLvl, y.arenaMaxLvl), $("#fshMinLvl").val(E.minLvl), $("#fshMaxLvl").val(E.maxLvl), M();
}
function F(e) {
	t("arena", "hideMoves"), E ||= {}, E.hideMoves = e.target.checked, A(), $(".moveMax").toggle(!e.target.checked);
}
function I(e) {
	E = e || {}, D = E.id || {}, E.id = {};
}
// src/modules/arena/doLvlFilter.js
function L(e) {
	let t = O().minLvl, n = O().maxLvl, r = v(e[7]);
	return _(g, r, t, n);
}
function R(e, t) {
	return !O() || L(t);
}
function z(e, t, n, r) {
	return !0;
}
function B() {
	$.fn.dataTable.ext.search.push(R), $.fn.dataTable.ext.search.push(z);
}
// src/modules/arena/filterHeader.js
function V() {
	let e = $("#pCC > table > tbody > tr:nth-child(4)");
	return e.clone().insertBefore(e).find("td").attr("height", "2"), e.clone().insertAfter(e).find("td").attr("height", "1"), e;
}
function H(e) {
	let t = $("#fshHideMoves", e);
	O()?.hideMoves != null && (t.prop("checked", O().hideMoves), $(".moveMax").toggle(!O().hideMoves)), t.on("click", F);
}
function U(e, t, n, r) {
	$(`#${e}`, t).val(O()?.[n] ?? y[r]);
}
function W(e) {
	U("fshMinLvl", e, "minLvl", "arenaMinLvl");
}
function G(e) {
	U("fshMaxLvl", e, "maxLvl", "arenaMaxLvl");
}
function K(e) {
	$("#fshMinLvl, #fshMaxLvl", e).on("keyup", N), $("#fshReset", e).on("click", P);
}
function q() {
	let e = V(), t = $(h);
	H(t), W(t), G(t), K(t), $("td", e).append(t);
}
// src/modules/arena/orderData.js
function J(e, t) {
	k()?.[t] || (e.css("background-color", "#F5F298"), e.find("tr").css("background-color", "#F5F298"));
}
function ae(e, t) {
	let n = b(/#\s(?<id>\d+)/, t.eq(0).text());
	n && u(O()?.id) && (O().id[n] = n, J(e, n));
}
function oe(e) {
	let t = e.eq(1), n = t.text().split(/\s\/\s/);
	n && t.attr("data-order", (Number(n[0]) - Number(n[1])) * 100 + Number(n[1]));
}
function se(e) {
	let t = e.eq(2);
	t.attr("data-order", $("td", t).first().text().replace(/[,\s]/g, ""));
}
function ce(e, t) {
	let n = b(/(?<move>\d)\.png/, $("img", t).attr("src"));
	n && $(t).attr("data-order", n);
}
function le(e) {
	e.slice(4, 7).each(ce);
}
function ue(e, t) {
	O()?.moves?.[e] === 3 && t.addClass("moveMax");
}
function de(e, t) {
	let n = b(m, $("img", e).attr("src"));
	n && (ue(n, t), e.attr("data-order", n));
}
function fe(e, t) {
	let n = e.eq(8);
	O()?.moves && de(n, t);
}
function pe(e) {
	let t = e.eq(8);
	t.children("table").length === 1 && t.attr("data-order", t.find("td").first().text().replace(/[,\s]/g, ""));
}
function me(e, t) {
	let n = $(t), r = n.children();
	ae(n, r), oe(r), se(r), le(r), fe(r, n), pe(r);
}
function he(e) {
	e.children("tbody").children("tr").each(me);
}
// src/modules/arena/participants.js
var ge = (e) => [e, Number(e.previousElementSibling.value)];
function _e(e, t) {
	return e.r.arenas ? t.concat(e.r.arenas.find((e) => e.id === t[1])) : t;
}
function ve(e, t) {
	return t.guild_id === e ? `<span class="fshRed">${t.name}</span>` : t.name;
}
function Y(e) {
	e?.classList && e.classList.add("fshGray");
}
var ye = (e, t) => t.reward_type === 1 && e.r.moves, be = (e, t) => e.r.moves.find((e) => e.id === t.reward), xe = (e) => e && e.max === 3, Se = (e, t) => ye(e, t) && xe(be(e, t));
function Ce(e, [t, , n]) {
	n && Se(e, n) && Y(t);
}
function we(e, t, n) {
	n.players.filter((t) => t.guild_id === e).length === n.max_players / 4 && Y(t);
}
function Te(e, t, n) {
	S(n.players.map(d(ve, e)).join("<br>"), t), t.classList.add("tip-static"), e && t.value === "Join" && we(e, t, n);
}
var Ee = [
	u,
	(e) => x(e.players),
	(e) => e.players.length > 0
];
function De(e, [t, , n]) {
	Ee.every((e) => e(n)) && Te(e, t, n);
}
function Oe(e) {
	return o("#arenaTypeTabs tr:not([style=\"display: none;\"]) input[type=\"submit\"]").map(ge).map(d(_e, e));
}
function ke(e) {
	if (!e?.s || !u(e.r)) return;
	let t = Oe(e);
	t.forEach(d(De, ie())), t.forEach(d(Ce, e));
}
// src/modules/arena/redoSort.js
var X = "td.sorting, td.sorting_asc, td.sorting_desc";
function Z(e) {
	let t = e.attr("class");
	return b(/sorting(?<dir>[^\s]+)/, t) === "_desc" ? "asc" : "desc";
}
function Ae(e, t, n) {
	let r = e.closest(re).DataTable();
	t === 3 ? r.order([3, n]).draw() : r.order([3, "asc"], [t, n]).draw();
}
function je(e) {
	t("arena", "sortHandler");
	let n = $(e.target).closest("td"), r = Z(n);
	Ae(n, n.index(), r);
}
function Me(e) {
	$(X, e).off("click"), e.on("click", X, je);
}
// src/modules/arena/arena.js
var Ne = /* @__PURE__ */ e({ default: () => Q });
function Pe() {
	o("#arenaTypeTabs tr[style=\"display: none;\"]").forEach((e) => e.remove());
}
function Fe(e, t) {
	let n = $("tr", t).first();
	$("a", n).contents().unwrap(), $(t).prepend($("<thead/>").append(n));
}
function Ie() {
	q(), A(), B();
}
function Le(e, [t, n, r]) {
	let i = $("table[width=\"635\"]", e);
	i.each(Fe), I(t), he(i), T(n), ke(r), Ie(), i.DataTable(f), Me(e);
}
function Re(e, t) {
	Pe(), Le(e, t), i();
}
async function ze(e) {
	Re(e, await r([
		s(p),
		s("fsh_arenaFull"),
		C().catch(() => ({})),
		ee()
	]));
}
function Q() {
	if (a()) return;
	let e = $("#arenaTypeTabs");
	e.length === 1 ? ze(e) : t("arena", "Join error screen ?");
}
export { Q as default, C as n, Ne as t };

//# sourceMappingURL=arena-CR0qkMOO.js.map