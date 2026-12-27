import { t } from "./getElementById-Cbk_S2nL.js";
import { t as e } from "./insertElement-DgjegxFX.js";
import { t as n } from "./createDiv-BVWB432F.js";
import { t as r } from "./getArrayByClassName-Y30SIi-F.js";
import { t as i } from "./setInnerHtml-0rYBKvhK.js";
// src/modules/chrome/jQueryDialog/jQueryDialog.js
var a = {
	id: "content",
	style: { display: "none" }
}, o = {
	width: 640,
	modal: !0,
	position: {
		my: "top",
		at: "top",
		offset: "0 60",
		collision: "none"
	},
	resizable: !1
};
function s(s) {
	let c = t("content");
	c ? i("", c) : (c = n(a), e(document.body, c)), $(c).dialog(o), r("ui-dialog-titlebar-close").forEach((t) => t.blur()), s(c);
}
// src/modules/chrome/pageSwitcher/loader/quickwear.js
async function c(t) {
	(await import("./quickWear-DzDiwJHe.js")).default(t);
}
export { s as n, c as t };

//# sourceMappingURL=quickwear-O3vg31IV.js.map