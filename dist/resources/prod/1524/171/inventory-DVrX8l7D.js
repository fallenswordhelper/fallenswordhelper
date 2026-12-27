import { t as ar } from "./getMembrList-BZiMSu9z.js";
import { t as D } from "./all-C4W50BcX.js";
import { t as no } from "./currentGuildId-Dez36reP.js";
import { t as E } from "./entries-CziJT7Xb.js";
import { t as i } from "./executeAll-B-EIvYhg.js";
import { t as a } from "./fromEntries-PBgnAI6i.js";
import { t as o } from "./jQueryNotPresent-BYxVr5cR.js";
import { n as s, t as ee } from "./loadCss-D_3GO9wC.js";
import { t as c } from "./setInnerHtml-0rYBKvhK.js";
import { t as l } from "./calf-CFMXEH_H.js";
import { Et as te, ct as ne, i as re, vt as ie, xt as u } from "./constants-DcTCECZz.js";
import { t as d } from "./layout-B0yvanw7.js";
import { t as ae } from "./task-D1aNfmzc.js";
import { n as oe, t as se } from "./deepClone-BZs9GbVx.js";
import { t as ce } from "./daGuildReport-D84uIuah.js";
import { t as le } from "./daLoadInventory-LYwftLn5.js";
import { t as f } from "./isArray-PYVr_yCW.js";
import { t as ue } from "./flattenItems-eJ9j2wob.js";
import { t as de } from "./guildStore-CdB9vITT.js";
import { t as ei } from "./inventory-CaPIQoA5.js";
import { t as p } from "./playerId-Dvy5QRm5.js";
import { t as tt } from "./cElement-C1nJaCWq.js";
import { t as m } from "./insertElement-DgjegxFX.js";
import { t as h } from "./partial-Dx0l5SL8.js";
import { t as g } from "./sendEvent-BICvaXZw.js";
import { t as nt } from "./createTable-j7uQL3Rb.js";
import { i as rt, n as _, r as ni, t as v } from "./assets-CcUK9wOl.js";
import { t as y } from "./fallback-BQWg1ttC.js";
import { t as b } from "./getValue-CioxCfDY.js";
import { n as ur, r as ot } from "./idb-CURuRLpJ.js";
import { t as st } from "./isSelected-DJ2NGqcG.js";
import { n as ct, r as lt, t as ut } from "./dropItem-BYwip_ce.js";
import { t as x } from "./querySelectorArray-DJXTmWUP.js";
import { n as dt, r as en, t as tn } from "./lvlTests-BWedZ9F_.js";
import { t as S } from "./getElementById-Cbk_S2nL.js";
import { t as nn } from "./onclick-CPLOaS-S.js";
import { n as C, r as rn, t as an } from "./useItem-VnoICoql.js";
import { t as on } from "./indexAjaxData-_I1Qu9UV.js";
import { t as sn } from "./guildInventory-CYr-_tz-.js";
import { t as cn } from "./_dataAccess-B1JXdQ9J.js";
import { t as ln } from "./htmlResult-Te0y0Y6F.js";
import { t as un } from "./errorDialog-S9tHdfiC.js";
import { n as dn, t as er } from "./queue-CqM8Dpx8.js";
import { t as tr } from "./hideQTip-DFnp4Eit.js";
import { t as nr } from "./system-BuxcID9h.js";
import { t as rr } from "./intValue-BdBzlTCl.js";
import { B, Ct as T, F as ir, G, H as e, I as or, L as sr, R as cr, V as lr, W as t, at, bt as O, d as dr, et, ft as ti, it, mt as ri, ot as k, q, r as ii, rt as j, yt as M } from "./disclose-version-DPjHecZT.js";
import "./legacy-BdRjAOoW.js";
import { t as N } from "./clickThis-RF-LbiGh.js";
import { t as ai } from "./daGsTake-CK4X3NLv.js";
import { t as oi } from "./arrayFrom-BvkfFEPq.js";
import { t as si } from "./createDiv-BVWB432F.js";
import { t as ci } from "./insertHtmlBeforeEnd-gTIzfWJW.js";
// src/modules/common/loadDataTables.js
var li = "https://cdn.datatables.net/1.13.6/js/jquery.dataTables.min.js";
// src/modules/common/notLastUpdate.js
function ui([e]) {
	return e !== "lastUpdate";
}
// src/modules/_dataAccess/export/enumFolders.js
var di = ({ id: e, name: t }) => [e, t], 
// src/modules/notepad/inventory/injectError.js
P = "", ea = () => P;
function F(e, t) {
	(P ||= t.message) && m(e, tt("p", {
		className: "fshRed",
		textContent: P
	}));
}
// src/modules/notepad/inventory/buildInv.js
var I = {}, L = () => I;
async function R(e) {
	try {
		return await e();
	} catch (e) {
		if (e.jqXhr.status !== 500) throw e;
		F(d(), e);
	}
}
var z = (e) => (t) => {
	let n = e.find((e) => e.a === t.inv_id);
	return {
		...t,
		...n?.n && { item_name: n.n }
	};
}, ta = (e) => ({
	...e,
	equipped: !0,
	folder_id: -2
}), na = (e, t, n) => ({
	folders: f(e?.inventories) ? a(e.inventories.filter(({ id: e }) => e !== -1).map(di)) : [],
	items: t.map(z(n)),
	player_id: p()
});
async function ra() {
	let [e, t] = await D([R(ei), le()]), n = e?.items ?? [], r = t?.r ?? {};
	return na(r, n, (r.equipment?.map(ta) ?? []).concat(ue(r)));
}
var ia = (e) => ({
	...e,
	player: { id: -1 }
}), aa = (e, t) => ({
	current_player_id: p(),
	items: e.map(z(t)),
	guild_id: no()
});
async function oa() {
	let [e, t, n] = await D([
		R(de),
		ce(),
		oe()
	]), r = e?.items ?? [], i = t?.r ?? [], a = n?.r ?? [];
	return aa(r, i.concat(a.map(ia)));
}
async function sa() {
	l.subcmd === "invmanagernew" ? I = await ra() : l.subcmd === "guildinvmgr" && (I = await oa());
}
// src/modules/notepad/inventory/eventHandlers/telemetry.js
var w = (e) => {
	g("Inventory", "Header", e);
}, V = (e) => {
	g("Inventory", "Datatable", e);
};
// src/modules/notepad/inventory/clearButton.js
function ca(e, t) {
	V("clearSearch"), t.val(""), $(e).DataTable().search("").draw();
}
// src/modules/notepad/inventory/decorate.js
function la() {
	L().folders && (L().folders[-1] = "Main");
}
// src/modules/notepad/inventory/options.js
var H = {}, U = 0, ua = 0, W = () => H, da = () => U, eo = () => ua;
async function to() {
	let e = await ur(`fsh_${l.subcmd}`);
	H = {
		...se(_),
		...y(e, {})
	}, U = b("showQuickDropLinks"), ua = b("showQuickSendLinks");
}
// src/modules/notepad/inventory/render/craftRender.js
function n(e) {
	return v[e] ? v[e].abbr : "";
}
function ro(e, t) {
	let n = t.folder_id ? t.equipped ? "fshGreen" : "fshNavy" : t.player_id === -1 ? "fshNavy" : "fshMaroon";
	e.classList.add(n), t.equipped && e.classList.add("fshBold");
}
function io(e) {
	return e.player_id && e.player_id !== -1 || e.folder_id && e.guild_tag !== -1;
}
// src/modules/notepad/inventory/render/gsRender.js
function ao(e) {
	return `<span class="fshLink recallItem" invid="${e.inv_id}" playerid="${y(e.player_id, L().player_id)}" mode="1" action="recall">GS</span>`;
}
function oo(e) {
	return `<span class="fshLink storeItem" invid="${e.inv_id}">GS</span>`;
}
function so(e, t, n) {
	return e === "display" ? n(t) : "GS";
}
var co = [
	[(e) => e.player_id && e.player_id === -1, (e, t) => `takeItem" action="${t.a}`],
	[(e) => e.player_id && e.player_id !== L().current_player_id, (e, t) => `recallItem" playerid="${e.player_id}" mode="0" action="${t.a}`],
	[(e) => e.folder_id && !e.equipped || e.player_id && !e.equipped && e.player_id === L().current_player_id, (e, t) => t.c]
];
function lo(e, t) {
	let n = co.find(([t]) => t(e));
	return n ? `<span class="fshLink ${n[1](e, t)}" invid="${e.inv_id}">${t.b}</span>` : "";
}
// src/modules/notepad/inventory/render/whereData.js
function r(e) {
	return y(e.folder_id, e.player_id);
}
// src/modules/notepad/inventory/render/playerName.js
function K(e) {
	return l.membrList[e] ? l.membrList[e].username : "???";
}
function uo(e, t) {
	return e[0] - t[0];
}
function es(e, t) {
	return `<option value="${t[0]}"${st(Number(t[0]), e)}>${t[1]}</option>`;
}
// src/modules/notepad/inventory/doTable.js
var ts = [
	{
		title: "Name",
		data: "item_name",
		render: function(e, t, n) {
			return t === "display" ? function(e, t) {
				let n = t.player_id === -1 ? 4 : io(t) ? 7 : 1, r = function(e, t, n) {
					return e || (t === -1 ? n : t);
				}(L().player_id, t.player_id, L().guild_id), i = "";
				return t.stats && t.stats.set_name !== "" && (i = ` (<span class="fshLink setName" set="${t.stats.set_name}">set</span>)`), `<a href="${re}${e}" class="fshInvItem tip-dynamic ${te[t.rarity].clas}" data-tipped="fetchitem.php?item_id=${t.item_id}&inv_id=${t.inv_id}&t=${n}&p=${r}">${e}</a>${i}`;
			}(e, n) : e;
		}
	},
	{
		title: "Level",
		data: "stats.min_level"
	},
	{
		title: "Where",
		data: r,
		render: {
			_: function(e, t, n) {
				return n.folder_id ? n.equipped ? -2 : n.folder_id : n.player_id === -1 ? "~" : K(n.player_id);
			},
			display: function(e, t, n) {
				return n.player_id ? n.player_id === -1 ? "Guild Store" : `<a class="fshMaroon" href="${u}${n.player_id}">${K(n.player_id)}</a>` : n.equipped ? "Worn" : `<select class="fshMoveItem" data-inv="${n.inv_id}">${function(e, t) {
					return E(t).sort(uo).map(h(es, e)).join("");
				}(n.folder_id, L().folders)}</select>`;
			},
			filter: function(e, t, n) {
				return n.player_id ? n.player_id === -1 ? "Guild Store" : K(n.player_id) : n.equipped ? "Worn" : L().folders[n.folder_id];
			}
		}
	},
	{
		title: "Type",
		data: "type",
		render(e) {
			return ne[e];
		}
	},
	{
		title: "Att",
		data: "stats.attack"
	},
	{
		title: "Def",
		data: "stats.defense"
	},
	{
		title: "Arm",
		data: "stats.armor"
	},
	{
		title: "Dam",
		data: "stats.damage"
	},
	{
		title: "HP",
		data: "stats.hp"
	},
	{
		title: "Frg",
		data: "forge",
		render: 
		// src/modules/notepad/inventory/render/forgeRender.js
		function(e, t, n) {
			if (n.type < 9) return n.forge;
		}
	},
	{
		title: "Craft",
		data: "craft",
		render: {
			_(e) {
				return v[e] ? v[e].index : 0;
			},
			display: n,
			filter: n
		}
	},
	{
		title: "Du%",
		data: "durability",
		render: 
		// src/modules/notepad/inventory/render/durabilityRender.js
		function(e, t, n) {
			if (n.type < 9 && n.max_durability > 0) return Math.floor(n.durability / n.max_durability * 100);
		}
	},
	{
		title: "BP",
		data: r,
		render: function(e, t, n) {
			if (!(n.folder_id || n.player_id === L().current_player_id)) return t === "display" ? n.player_id === -1 ? `<span class="fshLink takeItem" invid="${n.inv_id}" action="take">BP</span>` : `<span class="fshLink recallItem" invid="${n.inv_id}" playerid="${n.player_id}" mode="0" action="recall">BP</span>` : "BP";
		}
	},
	{
		title: "GS",
		data: r,
		render: function(e, t, n) {
			if (io(n)) return so(t, n, ao);
			if (n.folder_id && !n.bound) return so(t, n, oo);
		}
	},
	{
		title: "W/U",
		data: "type",
		render: function(e, t, n) {
			let r = [
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				null,
				2,
				2,
				null,
				null,
				null,
				2
			][e];
			if (r === 1) return lo(n, {
				a: "wear",
				b: "Wear",
				c: "wearItem"
			});
			if (r === 2) return lo(n, {
				a: "use",
				b: "Use",
				c: "useItem"
			});
		}
	},
	{
		title: "setName",
		data: "stats.set_name",
		orderable: !1,
		visible: !1
	},
	{
		title: "Tag",
		data: "guild_tag",
		render(e) {
			return e === -1 ? "No" : "Yes";
		}
	},
	{
		title: "Drop",
		data: "type",
		render: function(e, t, n) {
			if (!(n.guild_tag !== -1 || n.equipped)) return t === "display" ? `<span class="dropItem dropLink" data-tooltip="INSTANTLY DESTROY THE ITEM. NO REFUNDS OR DO-OVERS! Use at own risk." data-inv="${n.inv_id}">Drop</span>` : "Drop";
		}
	},
	{
		title: "Send",
		data: "type",
		render: function(e, t, n) {
			if (!(n.equipped || n.guild_tag === -1 && n.bound)) return t === "display" ? `<span class="sendItem sendLink" data-tooltip="INSTANTLY SEND THE ITEM. NO REFUNDS OR DO-OVERS! Use at own risk." data-inv="${n.inv_id}">Send</span>` : "Send";
		}
	}
];
function A() {
	return "player_id" in L();
}
// src/modules/notepad/inventory/saveOptions.js
function J(e) {
	ot(`fsh_${l.subcmd}`, e);
}
// src/modules/notepad/inventory/setChecks.js
function Y() {
	x("table.fshInvFilter input[type=\"checkbox\"]").forEach((e) => {
		e.checked = W().checkedElements[e.getAttribute("item")] === 1;
	}), J(W());
}
// src/modules/notepad/inventory/eventHandlers/allChecks.js
function ns(e) {
	w("Select All"), W().checkedElements = rt, Y(), $(e).DataTable().draw(!1);
}
// src/modules/notepad/inventory/eventHandlers/changeLvls.js
function rs(e, t) {
	W().fshMinLvl = e, W().fshMaxLvl = t, J(W());
}
function is(e) {
	$(e).DataTable().draw(!1);
}
function as(e) {
	w("changeLvls"), en(rs, h(is, e));
}
// src/modules/notepad/inventory/eventHandlers/clearChecks.js
function os(e) {
	return Number(e[0]) >= 100;
}
function ss(e, t) {
	return e[t[0]] = t[1], e;
}
function cs(e) {
	w("Select None"), W().checkedElements = function(e) {
		return E(e).filter(os).reduce(ss, {});
	}(W().checkedElements), Y(), $(e).DataTable().draw();
}
// src/modules/notepad/inventory/eventHandlers/getChecks.js
function ls(e) {
	w("Checkbox"), W().checkedElements = {}, x("table.fshInvFilter input[type=\"checkbox\"][item]:checked").forEach((e) => {
		W().checkedElements[e.getAttribute("item")] = 1;
	}), J(W()), $(e).DataTable().draw(!1);
}
// src/modules/notepad/inventory/eventHandlers/resetChecks.js
function us(e) {
	w("Defaults"), W().checkedElements = _.checkedElements, Y(), $(e).DataTable().draw(!1);
}
function ds(e) {
	w("Reset levels"), W().fshMinLvl = _.fshMinLvl, W().fshMaxLvl = _.fshMaxLvl, J(W()), (
	// src/modules/notepad/inventory/eventHandlers/resetLvls.js
	function(e) {
		$("#fshMinLvl").val(W().fshMinLvl), $("#fshMaxLvl").val(W().fshMaxLvl), $(e).DataTable().draw(!1);
	})(e);
}
// src/modules/ajax/ajaxSendItems.js
async function ec(e) {
	let t = await ct(e);
	return C(t);
}
// src/modules/app/guild/inventory/dostoreitems.js
function tc(e) {
	return sn({
		subcmd2: "dostoreitems",
		items: e
	});
}
// src/modules/_dataAccess/daStoreItems.js
async function nc(e) {
	let t = await on({
		cmd: "guild",
		subcmd: "inventory",
		subcmd2: "dostoreitems",
		storeIndex: e
	});
	return ln(t);
}
// src/modules/ajax/storeItems.js
async function rc(e) {
	let t = await function(e) {
		return cn(tc, nc, e);
	}(e);
	return un(t), C(t);
}
function ic(e, t) {
	e.eq(t).empty();
}
async function X(e, t) {
	tr(t), t.closest("tr").find(".takeItem, .recallItem, .wearItem, .dropItem, .sendItem, .storeItem").removeClass(), t.empty().append(`<img src="${nr}ui/misc/spinner.gif" width="11" height="11">`);
	let n = await e();
	n && function(e, t) {
		if (t.r === 1) return;
		let n = e.closest("tr");
		(function(e) {
			[
				2,
				12,
				13,
				14,
				15,
				16
			].forEach(h(ic, e));
		})($("td", n)), n.css("text-decoration", "line-through");
	}(t, n);
}
// src/modules/notepad/inventory/eventHandlers/spanClickHandlers.js
function ac(e, t) {
	V("setName"), $(e).DataTable().search(t.attr("set")).draw(), $(`#${e.id}_filter input`).trigger("focus");
}
function oc(e) {
	V("takeItem"), X(h(dn, e.attr("invid"), e.attr("action")), e);
}
function sc(e) {
	V("recallItem"), X(h(er, e.attr("invid"), e.attr("playerid"), e.attr("mode"), e.attr("action")), e);
}
function Z(e, t, n, r) {
	V(n), X(h(e, t), r);
}
function cc(e) {
	Z(rc, [e.attr("invid")], "doStoreItem", e);
}
function lc(e, t, n) {
	Z(e, n.attr("invid"), t, n);
}
var uc = (e) => lc(an, "doUseItem", e), dc = (e) => lc(rn, "doWearItem", e);
function el(e, t, n) {
	Z(e, [n.data("inv")], t, n);
}
var tl = (e) => el(ut, "doDropItem", e), nl = (e) => el(ec, "doSendItem", e), rl = (e) => (t) => e($(t.target));
function il(e, [t, n]) {
	$(e).on("click", `span.${t}`, rl(n));
}
// src/modules/notepad/inventory/eventHandlers/eventHandlers.js
function al(e) {
	V("doMoveItem");
	let t = $(e.target);
	lt([t.data("inv")], t.val());
}
function ol(e, t) {
	$(t[0]).on("click", h(t[1], e));
}
var sl = (e) => () => {
	V(e);
}, 
// src/modules/notepad/inventory/filters.js
Q = 0;
function cl(e, t) {
	return tn(Q, rr(t[1]), W().fshMinLvl, W().fshMaxLvl);
}
function ll() {
	Q = [(e, t, n) => n === 0, ...dt], $.fn.dataTable.ext.search.push(cl);
}
function ul() {
	$.fn.dataTable.ext.search.push((e, t, n, r) => !W().checkedElements || W().checkedElements[r.type]);
}
function dl() {
	$.fn.dataTable.ext.search.push((e, t, n, r) => !W().checkedElements?.["-1"] || W().checkedElements[-1] && r.stats && r.stats.set_name !== "");
}
function eu() {
	$.fn.dataTable.ext.search.push((e, t, n, r) => {
		let i = (parseInt(r.rarity, 10) + 100).toString();
		return !W().checkedElements || W().checkedElements[i];
	});
}
// src/modules/notepad/inventory/footer/RecallAll.svelte
var tu = e("<div class=\"main svelte-17l9o62\"><div class=\"head svelte-17l9o62\">Recall all visible to</div> <div class=\"btnbox svelte-17l9o62\"><button class=\"custombutton svelte-17l9o62\" type=\"button\">BP</button> <button class=\"custombutton svelte-17l9o62\" type=\"button\">GS</button></div></div>");
t(["click"]);
// src/modules/notepad/inventory/footer/Repair.svelte
var nu = e("<span class=\"fshGreen\">Recalled</span>"), ru = e("<span class=\"fshSpinner\"></span>"), iu = e("<button class=\"custombutton svelte-nq9151\" type=\"button\">BP</button>"), au = e("<div class=\"main svelte-nq9151\"><div class=\"head svelte-nq9151\">Recall repairable to</div> <div class=\"btnbox svelte-nq9151\"><!></div> <div class=\"btnbox svelte-nq9151\"> </div></div>");
t(["click"]);
// src/modules/notepad/inventory/footer/Footer.svelte
var ou = e("<!> <!>", 1), su = e("<div></div>"), cu = e("<div class=\"container svelte-lahil7\"><!></div>");
function lu(e, t) {
	O(t, !0);
	let n = ii(t, "fshInv", 3, 0);
	var r = cu(), i = j(r), a = (e) => {
		var t = ou(), r = it(t);
		(function(e, t) {
			O(t, !1);
			let n = (e) => {
				g("Inventory", "Recall All", e);
			};
			dr();
			var r = tu(), i = k(j(r), 2), a = j(i), o = k(a, 2);
			T(i), T(r), G("click", a, function() {
				n("toBp"), [...x("span[action=\"take\"]"), ...x("span[mode=\"0\"][action=\"recall\"]")].forEach(N);
			}), G("click", o, function() {
				n("toGs"), x("span[mode=\"1\"][action=\"recall\"]").forEach(N);
			}), B(e, r), M();
		})(r, {}), function(e, t) {
			O(t, !0);
			let n = ii(t, "fshInv", 3, 0), r = ri(1), i = ri(0), a = new DataTable(n()).rows((e, { durability: t, max_durability: n, player_id: r, rarity: i, type: a }) => t < n && r === -1 && i !== 5 && a < 9), o = oi(a.data());
			o.length && ti(r, 0);
			function s() {
				return ai(o.map(({ inv_id: e }) => e));
			}
			function ee() {
				q(i) || ti(i, 1);
			}
			var c = au(), l = k(j(c), 2), te = j(l), ne = (e) => {
				var t = lr(), n = it(t);
				or(n, s, (e) => {
					var t = ru();
					B(e, t);
				}, (e) => {
					var t = nu();
					B(e, t);
				}), B(e, t);
			}, re = (e) => {
				var t = iu();
				et(() => t.disabled = q(r)), G("click", t, ee), B(e, t);
			};
			ir(te, (e) => {
				q(i) ? e(ne) : e(re, -1);
			}), T(l);
			var ie = k(l, 2), u = at(ie);
			T(c), et(() => cr(u, `${o.length ?? ""} items to repair`)), B(e, c), M();
		}(k(r, 2), { get fshInv() {
			return n();
		} }), B(e, t);
	}, o = (e) => {
		var t = su();
		B(e, t);
	};
	ir(i, (e) => {
		l.subcmd === "guildinvmgr" ? e(a) : e(o, -1);
	}), T(r), B(e, r), M();
}
// src/modules/notepad/inventory/headers.js
var uu = () => L().player_id ? `<b>&nbsp;Inventory Manager</b> ${L().items.length} items (green = worn, blue = backpack)` : `<b>&nbsp;Guild Inventory Manager</b> ${L().items.length} items (maroon = in BP, blue=guild store)`;
function du() {
	f(L().items) && function() {
		let e = uu();
		c("", d()), ea() && F(m(S("pF"), si({ style: { textAlign: "center" } }))), ci(d(), ni.replace("@@reportTitle@@", e));
	}();
}
// src/modules/notepad/inventory/setLvls.js
function ed() {
	$("#fshMinLvl").val(W().fshMinLvl), $("#fshMaxLvl").val(W().fshMaxLvl);
}
// src/modules/notepad/inventory/inventory.js
var td = ([, e]) => [e.id, e];
async function nd() {
	await ar(!1), l.membrList && (l.membrList = a(E(l.membrList).filter(ui).map(td)));
}
function rd(e) {
	{
		i([
			la,
			ll,
			ul,
			dl,
			eu,
			du,
			Y,
			ed
		]);
		let t = function() {
			let e = function() {
				let e = nt({
					className: "hover fshXSmall",
					id: A() ? "fshUserInv" : "fshGuildInv"
				});
				return m(d(), e), e;
			}();
			return function(e) {
				[
					[12, "current_player_id" in L()],
					[17, A() && da()],
					[18, A() && eo()]
				].forEach(([t, n]) => e.column(t).visible(n));
			}(function(e) {
				return $(e).DataTable({
					autoWidth: !1,
					columnDefs: [{
						targets: "_all",
						defaultContent: ""
					}, {
						targets: [
							1,
							4,
							5,
							6,
							7,
							8,
							9,
							10,
							12,
							13
						],
						orderSequence: ["desc", "asc"]
					}],
					columns: ts,
					createdRow: ro,
					data: L().items,
					deferRender: !0,
					lengthMenu: [[
						50,
						100,
						150,
						200,
						-1
					], [
						50,
						100,
						150,
						200,
						"All"
					]],
					pageLength: 50,
					stateDuration: 0,
					stateSave: !0
				});
			}(e)), e;
		}();
		(function(e) {
			$("#fshMinLvl, #fshMaxLvl").on("keyup", h(as, e)), $(e).on("change", "select.fshMoveItem", al), function(e) {
				(function(e) {
					[
						["#fshReset", ds],
						["#fshAll", ns],
						["#fshNone", cs],
						["#fshDefault", us]
					].forEach(h(ol, e));
				})(e), $("table.fshInvFilter").on("click", "input[type=\"checkbox\"]", h(ls, e)), function(e) {
					[
						["dropItem", tl],
						["recallItem", sc],
						["sendItem", nl],
						["setName", h(ac, e)],
						["storeItem", cc],
						["takeItem", oc],
						["useItem", uc],
						["wearItem", dc]
					].forEach(h(il, e));
				}(e), function(e) {
					[
						"fshInvItem",
						"fshMaroon",
						"sorting"
					].forEach((t) => {
						$(e).on("click", `.${t}`, sl(t));
					});
				}(e);
			}(e), (
			// src/modules/notepad/inventory/eventHandlers/chromeHandlers.js
			function(e, t, n) {
				$(`#${e.id}_length select`).on("change", t("dataTables_length")), $(`#${e.id}_filter input`).on("keyup", t("dataTables_filter")), nn(S(`${e.id}_paginate`), (e) => {
					e.target.classList.contains("paginate_button") && n("paginate_button");
				});
			})(e, sl, V);
		})(t), $("#fshRefresh").on("click", e), function(e) {
			let t = $(`#${e.id}_filter input`);
			t.prop("type", "text");
			let n = $("<span>&times;</span>");
			t.wrap($("<span class=\"text-input-wrapper\"/>")), t.after(n), n.on("click", h(ca, e, t));
		}(t), (
		// src/modules/notepad/inventory/footer/footer.js
		function(e) {
			sr(lu, {
				props: { fshInv: e },
				target: d()
			});
		})(t);
	}
}
var id = () => Object.getOwnPropertyNames(L()).length;
async function ad(e) {
	let t = [D([s(li), ee("https://fallenswordhelper.github.io/fallenswordhelper/resources/prod/1524/dataTables.css")]), sa()];
	l.subcmd === "guildinvmgr" && t.push(nd()), t.push(to()), await D(t), id() && function(e) {
		ae(3, rd, [e]);
	}(e);
}
function od() {
	!o() && d() && (l.subcmd !== "guildinvmgr" || no()) && (c(`<span id="fshInvMan"><img src = "${ie}">&nbsp;Getting inventory data...</span>`, d()), ad(od));
}
export { od as default };

//# sourceMappingURL=inventory-DVrX8l7D.js.map