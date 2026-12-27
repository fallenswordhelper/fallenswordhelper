import { B as e, Ct as t, F as n, G as _, H as i, I, L, St as s, U as c, V, W as u, bt as d, ft as f, it as p, mt as m, ot as h, q as g, r, rt as v, st as y, vt as b, yt as x } from "./disclose-version-DPjHecZT.js";
import { t as S } from "./sendEvent-BICvaXZw.js";
import { t as C } from "./ModalTitled-GKK7R9wh.js";
import "./legacy-BdRjAOoW.js";
import { t as w } from "./getApp-PgRPnm4m.js";
import { t as T } from "./currentGuildId-Dez36reP.js";
import { t as E } from "./download-CoXRCY74.js";
import { t as D } from "./guildStore-CdB9vITT.js";
// src/modules/notepad/gsExport/MoldDownload.svelte
var O = i("<button type=\"button\" class=\"mold-btn svelte-1hsd3o\">Download Item Groups JSON</button>"), k = i("<span class=\"error svelte-1hsd3o\">Error loading mold data</span>"), A = i("<span>Loading mold data...</span>"), j = i("<div class=\"mold-link svelte-1hsd3o\"><!></div>");
u(["click"]);
// src/modules/notepad/gsExport/CsvExport.svelte
var M = i("<p class=\"error svelte-d95mlu\">You must be in a guild to use this feature.</p>"), N = i("<div class=\"export-ready svelte-d95mlu\"><p class=\"success svelte-d95mlu\">Export ready! Click the button below to download your file.</p> <button type=\"button\" class=\"svelte-d95mlu\">Download CSV</button> <button type=\"button\" class=\"svelte-d95mlu\">Download JSON</button></div>"), P = i("<button type=\"button\" class=\"svelte-d95mlu\">Generate Export</button>"), F = i("<p class=\"error svelte-d95mlu\">Failed to generate export.</p>"), a = i("<button type=\"button\" disabled=\"\" class=\"svelte-d95mlu\">Generating Export...</button> <div class=\"progress svelte-d95mlu\"><p class=\"svelte-d95mlu\">Loading guild store inventory...</p> <div class=\"spinner svelte-d95mlu\"></div></div>", 1);
u(["click"]);
// src/modules/notepad/gsExport/GsExport.svelte
var o = i("<div class=\"gs-export svelte-6n2izk\"><p class=\"svelte-6n2izk\">Export your Guild Store inventory data to a CSV file for analysis.</p> <!> <!></div>");
// src/modules/notepad/gsExport/GsExportModal.svelte
function R(i, L) {
	d(L, !0);
	let u = r(L, "visible", 15, !0);
	C(i, {
		close: function() {
			S("GS Export", "close"), u(!1);
		},
		get visible() {
			return u();
		},
		title: (t) => {
			s();
			var n = c("Guild Store Export");
			e(t, n);
		},
		children: (i, L) => {
			(function(i) {
				var L = o(), c = h(v(L), 2);
				(function(n, i) {
					d(i, !0);
					let L = m(y(Promise.resolve(null)));
					async function s() {
						let e = await w({ cmd: "molds" });
						if (e?.s && e.r?.molds && e.r?.cdns?.length) return function(e) {
							let t = e.r.molds?.find((e) => e.filename === "item_groups.json");
							if (!t) throw Error("Failed to load mold data");
							let n = `${e.r.cdns[0]}${t.filename}`;
							return window.open(n, "_blank"), null;
						}(e);
						throw Error("Failed to load mold data");
					}
					function c() {
						S("GS Export", "Items Mold"), f(L, s(), !0);
					}
					var V = j(), u = v(V);
					I(u, () => g(L), (t) => {
						var n = A();
						e(t, n);
					}, (t) => {
						var n = O();
						_("click", n, c), e(t, n);
					}, (t) => {
						var n = k();
						e(t, n);
					}), t(V), e(n, V), x();
				})(c, {}), function(i, L) {
					d(L, !0);
					let c = m(y(Promise.resolve(null))), u = m(null), r = m(null), C = (e) => [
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
						e.forge,
						...((e) => [
							e?.attack ?? "",
							e?.defense ?? "",
							e?.armor ?? "",
							e?.hp ?? "",
							e?.damage ?? "",
							e?.stamina ?? "",
							e?.min_level ?? "",
							e?.set_name ?? ""
						])(e.stats)
					].join(",");
					async function w() {
						let e = await D();
						if (!e?.items?.length) throw Error("Invalid export data");
						let t = e.items;
						return f(r, e, !0), f(u, `item_id,inv_id,item_name,rarity,type,durability,max_durability,guild_tag,in_guide,player_id,equipped,craft,forge,attack,defense,armor,hp,damage,stamina,min_level,set_name
${t.map(C).join("\n")}
`), null;
					}
					function O() {
						T() && (S("GS Export", "Generate"), f(c, w(), !0));
					}
					function k() {
						if (!g(u)) return;
						S("GS Export", "Download");
						let e = `gs_export_${(/* @__PURE__ */ new Date()).toISOString().slice(0, 19).replace(/[:.]/g, "-")}.csv`;
						E(((e) => new Blob([e], { type: "text/csv" }))(g(u)), e);
					}
					function A() {
						if (!g(r)) return;
						S("GS Export", "Download JSON");
						let e = `gs_export_${(/* @__PURE__ */ new Date()).toISOString().slice(0, 19).replace(/[:.]/g, "-")}.json`, t = new Blob([JSON.stringify(g(r), null, 2)], { type: "application/json" });
						E(t, e);
					}
					var j = V(), o = p(j), R = (t) => {
						var n = M();
						e(t, n);
					}, z = b(() => !T()), B = (i) => {
						var L = V(), d = p(L);
						I(d, () => g(c), (t) => {
							var n = a();
							s(2), e(t, n);
						}, (i) => {
							var I = V(), L = p(I), s = (n) => {
								var i = N(), I = h(v(i), 2), L = h(I, 2);
								t(i), _("click", I, k), _("click", L, A), e(n, i);
							}, c = (t) => {
								var n = P();
								_("click", n, O), e(t, n);
							};
							n(L, (e) => {
								g(u) ? e(s) : e(c, -1);
							}), e(i, I);
						}, (t) => {
							var n = F();
							e(t, n);
						}), e(i, L);
					};
					n(o, (e) => {
						g(z) ? e(R) : e(B, -1);
					}), e(i, j), x();
				}(h(c, 2), {}), t(L), e(i, L);
			})(i, {});
		},
		$$slots: {
			title: !0,
			default: !0
		}
	}), x();
}
// src/modules/notepad/gsExport/mountGsExport.svelte.js
var z = y({ visible: !0 }), B = 0;
function l() {
	B ? z.visible = !0 : B = L(R, {
		props: z,
		target: document.body
	});
}
export { l as default };

//# sourceMappingURL=mountGsExport.svelte-BJuAKYLb.js.map