import { B as e, F as t, G as n, H as r, I as i, L as a, St as o, U as s, V as c, W as l, _t as u, at as d, dt as f, gt as p, nt as m, ot as h, pt as g, q as _, r as v, rt as y, vt as b, xt as x } from "./disclose-version-VpsR00ry.js";
import { t as S } from "./sendEvent-DH5ZvYwi.js";
import { t as C } from "./ModalTitled-Cp8iG1H6.js";
import "./legacy-BfNyd5X_.js";
import { t as w } from "./getApp-DxlUV0qI.js";
import { t as T } from "./currentGuildId-DtMabCH6.js";
import { t as E } from "./download-UsX0Y3qy.js";
import { t as D } from "./guildStore-CQH3-CV4.js";
// src/modules/notepad/gsExport/MoldDownload.svelte
var O = r("<button type=\"button\" class=\"mold-btn svelte-1hsd3o\">Download Item Groups JSON</button>"), k = r("<span class=\"error svelte-1hsd3o\">Error loading mold data</span>"), A = r("<span>Loading mold data...</span>"), j = r("<div class=\"mold-link svelte-1hsd3o\"><!></div>");
function M(t, r) {
	b(r, !0);
	let a = g(h(Promise.resolve(null)));
	function s(e) {
		let t = e.r.molds?.find((e) => e.filename === "item_groups.json");
		if (!t) throw Error("Failed to load mold data");
		let n = `${e.r.cdns[0]}${t.filename}`;
		return window.open(n, "_blank"), null;
	}
	async function c() {
		let e = await w({ cmd: "molds" });
		if (e?.s && e.r?.molds && e.r?.cdns?.length) return s(e);
		throw Error("Failed to load mold data");
	}
	function l() {
		S("GS Export", "Items Mold"), f(a, c(), !0);
	}
	var d = j(), p = m(d);
	i(p, () => _(a), (t) => {
		var n = A();
		e(t, n);
	}, (t) => {
		var r = O();
		n("click", r, l), e(t, r);
	}, (t) => {
		var n = k();
		e(t, n);
	}), o(d), e(t, d), u();
}
l(["click"]);
// src/modules/notepad/gsExport/CsvExport.svelte
var N = r("<p class=\"error svelte-d95mlu\">You must be in a guild to use this feature.</p>"), P = r("<div class=\"export-ready svelte-d95mlu\"><p class=\"success svelte-d95mlu\">Export ready! Click the button below to download your file.</p> <button type=\"button\" class=\"svelte-d95mlu\">Download CSV</button> <button type=\"button\" class=\"svelte-d95mlu\">Download JSON</button></div>"), F = r("<button type=\"button\" class=\"svelte-d95mlu\">Generate Export</button>"), I = r("<p class=\"error svelte-d95mlu\">Failed to generate export.</p>"), L = r("<button type=\"button\" disabled=\"\" class=\"svelte-d95mlu\">Generating Export...</button> <div class=\"progress svelte-d95mlu\"><p class=\"svelte-d95mlu\">Loading guild store inventory...</p> <div class=\"spinner svelte-d95mlu\"></div></div>", 1);
function R(r, a) {
	b(a, !0);
	let s = g(h(Promise.resolve(null))), l = g(null), v = g(null), C = (e) => [
		e.item_id,
		e.inv_id,
		e.item_name,
		e.rarity,
		e.type,
		e.durability,
		e.max_durability,
		e.guild_tag,
		String(!!e.in_guide),
		e.player_id,
		e.equipped,
		e.craft,
		e.forge
	], w = (e) => [
		e?.attack ?? "",
		e?.defense ?? "",
		e?.armor ?? "",
		e?.hp ?? "",
		e?.damage ?? "",
		e?.stamina ?? "",
		e?.min_level ?? "",
		e?.set_name ?? ""
	], O = (e) => [...C(e), ...w(e.stats)].join(","), k = (e) => e.map(O).join("\n"), A = (e) => new Blob([e], { type: "text/csv" });
	async function j() {
		let e = await D();
		if (!e?.items?.length) throw Error("Invalid export data");
		let t = e.items;
		return f(v, e, !0), f(l, `item_id,inv_id,item_name,rarity,type,durability,max_durability,guild_tag,in_guide,player_id,equipped,craft,forge,attack,defense,armor,hp,damage,stamina,min_level,set_name
${k(t)}\n`), null;
	}
	function M() {
		T() && (S("GS Export", "Generate"), f(s, j(), !0));
	}
	function R() {
		if (!_(l)) return;
		S("GS Export", "Download");
		let e = `gs_export_${(/* @__PURE__ */ new Date()).toISOString().slice(0, 19).replace(/[:.]/g, "-")}.csv`;
		E(A(_(l)), e);
	}
	function z() {
		if (!_(v)) return;
		S("GS Export", "Download JSON");
		let e = `gs_export_${(/* @__PURE__ */ new Date()).toISOString().slice(0, 19).replace(/[:.]/g, "-")}.json`, t = new Blob([JSON.stringify(_(v), null, 2)], { type: "application/json" });
		E(t, e);
	}
	var B = c(), V = y(B), H = (t) => {
		var n = N();
		e(t, n);
	}, U = p(() => !T()), W = (r) => {
		var a = c(), u = y(a);
		i(u, () => _(s), (t) => {
			var n = L();
			x(2), e(t, n);
		}, (r) => {
			var i = c(), a = y(i), s = (t) => {
				var r = P(), i = d(m(r), 2), a = d(i, 2);
				o(r), n("click", i, R), n("click", a, z), e(t, r);
			}, u = (t) => {
				var r = F();
				n("click", r, M), e(t, r);
			};
			t(a, (e) => {
				_(l) ? e(s) : e(u, -1);
			}), e(r, i);
		}, (t) => {
			var n = I();
			e(t, n);
		}), e(r, a);
	};
	t(V, (e) => {
		_(U) ? e(H) : e(W, -1);
	}), e(r, B), u();
}
l(["click"]);
// src/modules/notepad/gsExport/GsExport.svelte
var z = r("<div class=\"gs-export svelte-6n2izk\"><p class=\"svelte-6n2izk\">Export your Guild Store inventory data to a CSV file for analysis.</p> <!> <!></div>");
function B(t) {
	var n = z(), r = d(m(n), 2);
	M(r, {}), R(d(r, 2), {}), o(n), e(t, n);
}
// src/modules/notepad/gsExport/GsExportModal.svelte
function V(t, n) {
	b(n, !0);
	let r = v(n, "visible", 15, !0);
	function i() {
		S("GS Export", "close"), r(!1);
	}
	C(t, {
		close: i,
		get visible() {
			return r();
		},
		title: (t) => {
			x();
			var n = s("Guild Store Export");
			e(t, n);
		},
		children: (e, t) => {
			B(e, {});
		},
		$$slots: {
			title: !0,
			default: !0
		}
	}), u();
}
// src/modules/notepad/gsExport/mountGsExport.svelte.js
var H = h({ visible: !0 }), U = 0;
function W() {
	U ? H.visible = !0 : U = a(V, {
		props: H,
		target: document.body
	});
}
export { W as default };

//# sourceMappingURL=mountGsExport.svelte-BO3geswl.js.map