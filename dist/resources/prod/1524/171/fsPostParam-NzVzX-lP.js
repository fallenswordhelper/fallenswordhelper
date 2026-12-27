import { t } from "./regExpFirstCapture-CngW5js5.js";
// src/modules/common/fsPostParam.js
function e(e, n) {
	let r = e.dataset.fsPost;
	if (r) {
		let t = new URL(r, window.location.href).searchParams.get(n);
		if (/^\d+$/.test(t ?? "")) return t;
	}
	return t(RegExp(`${n}=(?<value>\\d+)`), e.getAttribute("onclick"));
}
export { e as t };

//# sourceMappingURL=fsPostParam-NzVzX-lP.js.map