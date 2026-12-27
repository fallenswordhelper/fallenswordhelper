import { t } from "./fallback-BQWg1ttC.js";
// src/modules/common/xPath.js
function e(e, n, r) {
	return function(e, n, r, i) {
		let a = r instanceof Document ? r : i ? i.ownerDocument : document, o = t(i, a);
		return a.evaluate(n, o, null, e, null);
	}(XPathResult.ANY_UNORDERED_NODE_TYPE, e, n, r).singleNodeValue;
}
export { e as t };

//# sourceMappingURL=xPath-CTSbxW8P.js.map