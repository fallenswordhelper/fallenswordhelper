import { t } from "./devStdOut-DnXVAaPJ.js";
import { t as e } from "./getCustomUrlParameter-BIwBWCXj.js";
// src/modules/system/getUrlParameter.js
function n(n) {
	try {
		let t = decodeURIComponent(window.location.search);
		return e(t, n);
	} catch (e) {
		return t(e), "";
	}
}
export { n as t };

//# sourceMappingURL=getUrlParameter-C7ZlvKsp.js.map