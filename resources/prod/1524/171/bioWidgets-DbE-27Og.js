import { t } from "./createDiv-BVWB432F.js";
import { t as e } from "./createInput-jIufy6rq.js";
import { t as m } from "./getElementById-Cbk_S2nL.js";
import { t as r } from "./insertElement-DgjegxFX.js";
import { t as i } from "./insertHtmlBeforeEnd-gTIzfWJW.js";
import { t as a } from "./insertTextBeforeEnd-BRYu63Cm.js";
import { t as o } from "./on-NnM1NZeI.js";
import { t as s } from "./onclick-CPLOaS-S.js";
import { t as c } from "./setInnerHtml-0rYBKvhK.js";
import { t as l } from "./calf-CFMXEH_H.js";
import { t as u } from "./layout-B0yvanw7.js";
import { t as d } from "./getValue-CioxCfDY.js";
import { t as f } from "./setValue-DbzygwI5.js";
import { t as p } from "./testQuant-5ouNAc7f.js";
import { n, t as h } from "./render-Bgo-ifqW.js";
// src/modules/profile/bio/bioWidgets.js
var g = 0, _ = 0, v = 0, y = 0, b = [
	[/</g, "&lt"],
	[/>/g, "&gt"],
	[/\n/g, "<br>"],
	[/\[(?<type>\/?[biu])\]/g, "<$1>"],
	[/\\\\/g, "&#92"],
	[/\\/g, ""]
], x = [
	[/\[(?<type>\/?block)\]/g, "<$1quote>"],
	[/\[list\]/g, "<ul class=\"list\">"],
	[/\[\/list\]/g, "</ul>"],
	[/\[\*\](?<line>[^[]*)/g, "<li>$1</li>"]
];
function S(t, e) {
	return t.replace(e[0], e[1]);
}
function C(t, e) {
	return e.reduce(S, t);
}
function w() {
	let t = p(y.value);
	t && (g = t, f("bioEditLines", t), _.rows = g);
}
function T() {
	let t = function(t) {
		let e = C(t, b);
		return l.cmd === "guild" && (e = C(e, x)), e;
	}(_.value), e = h(t);
	c(e || t, v);
}
function E() {
	g = d("bioEditLines"), (_ = m("textInputBox")) && (function() {
		let e = "fshBioProfile";
		l.cmd === "guild" && (e = l.subcmd === "hall" ? "fshBioHall" : "fshBioGuild");
		let m = t({ className: `fshBioContainer ${e}` }), i = t({
			className: "fshBioHeader fshBioInner",
			innerHTML: "<table><tbody><tr><td class=\"header\">Preview</td></tr></tbody></table>"
		});
		r(m, i), v = t({ className: "fshBioPreview fshBioInner" }), r(m, v), r(_.parentNode, m);
	}(), l.cmd === "profile" && i(u(), "<div>`~This will allow FSH Script users to select buffs from your bio~`<br>You can use the [cmd] tag as well to determine where to put the \"Ask For Buffs\" button<br><br><blockquote><ul class=\"list\"><li>Note 1: The ` and ~ characters are on the same key on US QWERTY keyboards. ` is <b>NOT</b> an apostrophe.</li><li>Note 2: Inner text will not contain special characters (non-alphanumeric).</li><li>P.S. Be creative with these! Wrap your buff pack names in them to make buffing even easier!</li></ul></blockquote></div>"), function() {
		let m = t({ innerHTML: "<br>Display " });
		y = e({
			min: 1,
			max: 99,
			type: "number",
			value: g
		}), r(m, y), a(m, " Lines ");
		let i = e({
			className: "custombutton",
			value: "Update Rows To Show",
			type: "button"
		});
		s(i, w), r(m, i), r(u(), m);
	}(), _.rows = g, l.cmd === "profile" && s(_.parentNode, n), o(_, "keyup", T), T());
}
export { E as default };

//# sourceMappingURL=bioWidgets-DbE-27Og.js.map