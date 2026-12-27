import { t } from "./querySelector-BqTxtTyp.js";
// src/modules/common/loadScript.js
function e(t) {
	return new Promise((e) => {
		let n = document.createElement("script");
		n.async = !0, n.onload = e, n.src = t, document.body.appendChild(n);
	});
}
function n(e) {
	if (!e) return (
	// src/modules/common/loadCss.js
	function() {
		let t = document.createElement("link");
		t.href = "https://github.com/fallenswordhelper/fallenswordhelper", document.body.append(t);
	})(), Promise.resolve();
	let n = t("link", document.body);
	return new Promise((t) => {
		let r = document.createElement("link");
		r.type = "text/css", r.rel = "stylesheet", r.onload = () => {
			t();
		}, r.href = e, n ? n.before(r) : document.body.append(r);
	});
}
export { e as n, n as t };

//# sourceMappingURL=loadCss-D_3GO9wC.js.map