import { t } from "./sendEvent-BICvaXZw.js";
import { t as e } from "./getElementById-Cbk_S2nL.js";
import { t as n } from "./on-NnM1NZeI.js";
import { t as r } from "./partial-Dx0l5SL8.js";
import { t as i } from "./setInnerHtml-0rYBKvhK.js";
// src/modules/news/injectShoutboxWidgets.js
var a = 0, o = 0;
function s(e) {
	t("Shoutbox Preview", e === 150 ? "shoutbox" : "fsbox");
	let n = a.value, r = n.length;
	r > e && (n = n.substring(0, e), a.value = n, r = e), o ||= a.parentNode.parentNode.parentNode.parentNode.insertRow().insertCell(), i(`<table class="sbpTbl"><tbody><tr><td class="header sbpHdr">Preview (${r}/${e} characters)</td></tr><tr><td class="sbpMsg"><span>${n}</span></td></tr></tbody></table>`, o);
}
function c(t) {
	a = e("textInputBox"), n(a, "keyup", r(s, t));
}
export { c as t };

//# sourceMappingURL=injectShoutboxWidgets-BomyBCcd.js.map