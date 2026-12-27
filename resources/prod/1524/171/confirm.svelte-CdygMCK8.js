import { L as e, st as n } from "./disclose-version-DPjHecZT.js";
import { t } from "./ModalConfirm-ByObVwRP.js";
// src/modules/modal/confirm.svelte.js
var r = n({ visible: !0 }), i = null;
function a(n) {
	r.resolve = n, i ? r.visible = !0 : i = e(t, {
		props: r,
		target: document.body
	});
}
function o(e) {
	return r.msg = e, new Promise(a);
}
export { o as t };

//# sourceMappingURL=confirm.svelte-CdygMCK8.js.map