import { t } from "./createAnchor-A2Tml6Cp.js";
import { t as e } from "./clickThis-RF-LbiGh.js";
import { t as n } from "./insertElement-DgjegxFX.js";
// src/modules/common/download.js
function r(r, i) {
	let a = URL.createObjectURL(r), o = t({
		download: i,
		href: a,
		style: { display: "none" }
	});
	n(document.body, o), e(o), document.body.removeChild(o), setTimeout(() => {
		URL.revokeObjectURL(a);
	}, 0);
}
export { r as t };

//# sourceMappingURL=download-CoXRCY74.js.map