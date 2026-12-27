import { t } from "./toLowerCase-CGmpTCTz.js";
// src/modules/common/awaitWidget.js
var e = (t, e, n) => $(t).data(`${n}${e}`);
function n(n, r, i) {
	return new Promise((a) => {
		let o = e(n, r, i);
		o ? a(o) : function(n, r, i, a) {
			$(n).on(`${t(r)}create`, () => {
				a(e(n, r, i));
			});
		}(n, r, i, a);
	});
}
export { n as t };

//# sourceMappingURL=awaitWidget-B2G12kLJ.js.map