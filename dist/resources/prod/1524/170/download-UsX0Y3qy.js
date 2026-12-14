import { t as e } from "./createAnchor-B7axP26k.js";
import { t } from "./clickThis-RF-LbiGh.js";
import { t as n } from "./insertElement-DgjegxFX.js";
// src/modules/common/download.js
function r(r, i) {
	let a = URL.createObjectURL(r), o = e({
		download: i,
		href: a,
		style: { display: "none" }
	});
	n(document.body, o), t(o), document.body.removeChild(o), setTimeout(() => {
		URL.revokeObjectURL(a);
	}, 0);
}
export { r as t };

//# sourceMappingURL=download-UsX0Y3qy.js.map