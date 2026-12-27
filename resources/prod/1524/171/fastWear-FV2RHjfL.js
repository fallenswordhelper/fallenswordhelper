import { t as e } from "./awaitWidget-B2G12kLJ.js";
import { t } from "./getElementById-Cbk_S2nL.js";
import { t as n } from "./getText-BSwwOoYz.js";
import { t as o } from "./onclick-CPLOaS-S.js";
import { t as i } from "./partial-Dx0l5SL8.js";
import { t as a } from "./task-D1aNfmzc.js";
import { r, t as s } from "./useItem-VnoICoql.js";
import { t as c } from "./sendEvent-BICvaXZw.js";
import { t as l } from "./hasClass-BvYrBVp7.js";
import { t as u } from "./setInnerHtml-0rYBKvhK.js";
import { t as d } from "./setText-BSCZj5zO.js";
import { t as f } from "./createDiv-BVWB432F.js";
import { t as p } from "./insertElement-DgjegxFX.js";
import { t as m } from "./insertElementBefore-CZYHIBiS.js";
import { t as h } from "./querySelector-BqTxtTyp.js";
import { t as g } from "./querySelectorArray-DJXTmWUP.js";
import { t as _ } from "./isFunction-C6B_K1sl.js";
function v([e, t, n, o, i]) {
	i.r === 0 ? ((
	// src/modules/profile/backpack/fastEvent.js
	function(e, t) {
		let n = e.srcData.findIndex((e) => String(e.a) === t);
		n !== -1 && e.srcData.splice(n, 1);
	})(e, o), function(e, t) {
		let n = t.closest(".backpackSlot");
		if (!n) return;
		n.classList.add("fastDone"), n.querySelector(".backpackCheckbox")?.remove();
		let o = n.querySelector(".backpack-selected");
		o && (o.classList.remove("backpack-selected"), --e.selectedCount, e._updateMultiOptions());
	}(e, n), n.classList.remove("fshSpinner"), u(`<span class="fastWorn">${t}</span>`, n.parentNode)) : n.remove();
}
async function y(e, t, n, o) {
	c("profile", `fastAction - ${o}`);
	let { target: i } = t, a = i.parentNode.parentNode.children[0].dataset.inv;
	d("", i), i.blur(), i.className = "fastAction fshBl fshSpinner fshSpinner12";
	let r = await n(a);
	r && v([
		e,
		o,
		i,
		a,
		r
	]);
}
function b(e, t) {
	l("fastWear", t.target) && y(e, t, r, "Worn"), l("fastUse", t.target) && y(e, t, s, "Used");
}
function x(e, t) {
	let n = l("backpackContextMenuUsable", t), o = f({
		className: "fastDiv",
		innerHTML: `<button class="fshBl fastAction ${n ? "fastUse" : "fastWear"}">${n ? "Use" : "Wear"}</button>`
	}), i = t.closest("div"), a = h(".backpackCheckbox", i);
	e.options.checkboxesEnabled && a ? m(o, a) : p(i, o);
}
function S(e) {
	g(`#backpackTab_${e.type.toString()} .backpackContextMenuEquippable, #backpackTab_${e.type.toString()} .backpackContextMenuUsable`).forEach(i(x, e));
}
// src/modules/profile/backpack/monkeyBp.js
var C = [], w = 0;
async function T() {
	let r = await e(t("backpackContainer"), "Backpack", "hcs");
	r && (
	// src/modules/profile/backpack/fastWear.js
	function(e) {
		(
		// src/modules/profile/backpack/restyleBackpack.js
		function() {
			let e = t("backpack");
			e && (e.classList.add("fshBackpack"), e.removeAttribute("style"));
		})(), function(e, t) {
			C.includes(t) || (w || function(e) {
				let t = e._showPage;
				e._showPage = function(n, o) {
					e.tabData && (t.call(e, n, o), function(e) {
						C.length > 0 && C.forEach((t) => t(e));
					}(e));
				}, w = !0;
			}(e), _(t) && C.push(t));
		}(e, S), n(t("backpack_current")).length !== 0 && a(3, S, [e]), o(t("backpackContainer"), i(b, e));
	})(r);
}
export { T as default };

//# sourceMappingURL=fastWear-FV2RHjfL.js.map