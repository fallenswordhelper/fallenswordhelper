import { t as e } from "./sendEvent-BICvaXZw.js";
import { n as t, t as n } from "./selfIdIs-DX9CIOJs.js";
import { t as r } from "./getElementById-Cbk_S2nL.js";
import { t as p } from "./isArray-PYVr_yCW.js";
import { t as a } from "./jsonParse-Djva63En.js";
import { t as o } from "./jsonStringify-c805LwQO.js";
import { t as s } from "./onclick-CPLOaS-S.js";
import { t as c } from "./setInnerHtml-0rYBKvhK.js";
import { t as l } from "./dataObj-DSim5D6J.js";
import { t as u } from "./layout-B0yvanw7.js";
import { t as d } from "./isChecked-Bx18rE35.js";
import { t as f } from "./setValueJSON-X2cOAjiu.js";
import { i } from "./constants-DcTCECZz.js";
import { t as m } from "./getValueJSON-Dna-KEdg.js";
// src/modules/notepad/lists/assets.js
var h = "<div>This screen allows you to set up some quick search templates for the Auction House. The Display on AH column indicates if the quick search will show on the short list on the Auction House main screen. A maximum of 36 items can show on this list (It will not show more than 36 even if you have more than 36 flagged). To edit items, either use the large text area below, or add a new entry and delete the old one. You can always reset the list to the default values.</div><div class=\"fshSmall\" id=\"fshAso\"></div>", 
// src/modules/notepad/lists/injectAuctionSearch.js
g = 0;
function _(e, t) {
	return g.tags[e] === "checkbox" ? `<input type="checkbox"${d(t)} disabled>` : function(e) {
		return g.url && g.url[e] !== "";
	}(e) ? `<a href="${g.url[e].replace("@replaceme@", t)}">${t}</a>` : t;
}
function v(e, t) {
	return `${e}<th>${t}</th>`;
}
function y(e, t, n, r) {
	let p = "<tr>";
	return g.categoryField && (n === 0 || r[n - 1][g.categoryField] !== t[g.categoryField]) && (p += `<td><span class="fshQs">${t[g.categoryField]}</span></td><td></td><td></td><td></td><td></td></tr><tr>`), p += function(e) {
		let t = "";
		for (let n = 0; n < g.fields.length; n += 1) t += "<td class=\"fshCenter\">", g.fields[n] !== g.categoryField && (t += `${_(n, e[g.fields[n]])}`), t += "</td>";
		return t;
	}(t), p += `<td><span class="HelperTextLink" data-itemId="${n}" id="fshDel${n}">[Del]</span></td></tr>`, e + p;
}
var b = "<table cellspacing=\"2\" cellpadding=\"2\" class=\"fshLists\" width=\"100%\"><tr class=\"fshOr\">", x = "<td><span class=\"HelperTextLink\" id=\"fshAdd\">[Add]</span></td></tr></table><table width=\"100%\"><tr><td class=\"fshCenter\"><textarea id=\"fshEd\" class=\"fshEd\">", S = "</textarea></td></tr><tr><td class=\"fshCenter\"><input id=\"fshSave\" type=\"button\" value=\"Save\" class=\"custombutton\">&nbsp;<input id=\"fshReset\" type=\"button\" value=\"Reset\" class=\"custombutton\"></td></tr></tbody></table>";
function C() {
	let e = `${b}${g.headers.reduce(v, "")}<th>Action</th></tr>${g.currentItems.reduce(y, "")}${function() {
		let e = "<tr>";
		for (let t = 0; t < g.tags.length; t += 1) e += `<td align=center><input type="${g.tags[t]}" class="custominput" id="fshIn${g.fields[t]}"></td>`;
		return e;
	}()}${x}${o(g.currentItems)}${S}`;
	r(g.id) && (c(e, r(g.id)), f(g.gmname, g.currentItems));
}
function w(t) {
	e("injectAuctionSearch", "deleteQuickItem");
	let n = t.getAttribute("data-itemId");
	g.currentItems.splice(n, 1), C();
}
var T = (e) => r(`fshIn${g.fields[e]}`);
function E() {
	e("injectAuctionSearch", "addQuickItem");
	let t = g.fields.length === 0 ? r("fshIn0").value : function() {
		let e = {};
		for (let t = 0; t < g.fields.length; t += 1) e[g.fields[t]] = g.tags[t] === "checkbox" ? T(t).checked : T(t).value;
		return e;
	}();
	g.currentItems.push(t), C();
}
function D() {
	e("injectAuctionSearch", "saveRawEditor");
	let t = a(r("fshEd").value);
	p(t) && (g.currentItems = t, C());
}
function O() {
	e("injectAuctionSearch", "resetRawEditor"), g.id === "fshAso" ? g.currentItems = a(l.quickSearchList) : g.currentItems = [], C();
}
function k(e) {
	let r = e || u();
	c("<table width=100%><tbody><tr class=\"fshHeader\"><td width=\"90%\"><b>&nbsp;Trade Hub Quick Search</b><td width=\"10%\" class=\"fshBtnBox\"></td></tr><tbody></table>" + h, r), g = {
		id: "fshAso",
		headers: [
			"Category",
			"Nickname",
			"Quick Search Text",
			"Display in AH?"
		],
		fields: [
			"category",
			"nickname",
			"searchname",
			"displayOnAH"
		],
		tags: [
			"text",
			"text",
			"text",
			"checkbox"
		],
		url: [
			"",
			"",
			`${i}@replaceme@`,
			""
		],
		currentItems: m("quickSearchList") || [],
		gmname: "quickSearchList",
		categoryField: "category"
	}, C(), function(e) {
		s(e, t([
			[n("fshReset"), O],
			[n("fshSave"), D],
			[n("fshAdd"), E],
			[(e) => e.id.startsWith("fshDel"), w]
		]));
	}(r);
}
export { k as default };

//# sourceMappingURL=injectAuctionSearch-BTZeq-fm.js.map