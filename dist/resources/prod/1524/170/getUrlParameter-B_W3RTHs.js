import { t as e } from "./devStdOut-DnXVAaPJ.js";
import { t } from "./getCustomUrlParameter-BIwBWCXj.js";
// src/modules/system/getUrlParameter.js
function n(n) {
	try {
		let e = decodeURIComponent(window.location.search);
		return t(e, n);
	} catch (t) {
		return e(t), "";
	}
}
export { n as t };

//# sourceMappingURL=getUrlParameter-B_W3RTHs.js.map