import { n } from "./rolldown-runtime-DKYsOz5J.js";
import { t } from "./sendEvent-BICvaXZw.js";
import { t as e } from "./createInput-jIufy6rq.js";
import { t as r } from "./createLabel-GCZlUVvr.js";
import { t as i } from "./getElementById-Cbk_S2nL.js";
import { t as a } from "./insertElementBefore-CZYHIBiS.js";
import { t as o } from "./on-NnM1NZeI.js";
import { t as s } from "./calf-CFMXEH_H.js";
// src/modules/profile/bio/compressBio.js
var c = /* @__PURE__ */ n({ default: () => l });
function l() {
	let n = i("profile-bio");
	if (!n) return;
	let c = n.parentNode, { style: { display: l } } = c;
	c.style.display = "block", n.clientHeight / function(n) {
		let t = getComputedStyle(n);
		return parseInt(t.getPropertyValue("font-size"), 10);
	}(n) > 10 && function(n) {
		n.parentNode.classList.add("fshCompressor"), function(n) {
			let r = a(e({
				id: "fshCompressToggle",
				type: "checkbox"
			}), n);
			o(r, "change", () => t("bio", "toggle", s.cmd));
		}(n), a(r({
			className: "sendLink",
			htmlFor: "fshCompressToggle"
		}), n);
	}(n), c.style.display = l;
}
export { c as n, l as t };

//# sourceMappingURL=compressBio-BvqOItdq.js.map