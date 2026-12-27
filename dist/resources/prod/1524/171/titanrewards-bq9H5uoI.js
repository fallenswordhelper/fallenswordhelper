import { t } from "./getTextTrim-CdcfNgkx.js";
import { t as e } from "./querySelector-BqTxtTyp.js";
import { t as n } from "./querySelectorArray-DJXTmWUP.js";
import { t as r } from "./layout-B0yvanw7.js";
// src/modules/guild/titanrewards/titanrewards.js
var i = (e) => Number(t(e).replace(",", "").replace("\xA0TKP", "")), a = (t) => i(t.parentElement.nextElementSibling.nextElementSibling), o = (t) => i(t.parentElement.nextElementSibling.nextElementSibling.nextElementSibling), s = (t) => e("input[type=\"submit\"]", t.parentElement.nextElementSibling.nextElementSibling.nextElementSibling.nextElementSibling);
function c() {
	if (!r()) return;
	let t = n("img[src*=\"/items/\"]", r()).map((t) => [
		t,
		a(t),
		o(t),
		s(t)
	]);
	t.filter(([, t, e]) => e >= t).forEach(([, , , t]) => {
		t.classList.add("green", "awesome");
	}), t.filter(([, t, e]) => e < t).forEach(([, , , t]) => {
		t.disabled = !0;
	});
}
export { c as default };

//# sourceMappingURL=titanrewards-bq9H5uoI.js.map