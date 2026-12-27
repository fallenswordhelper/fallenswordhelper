import { t } from "./dialogMsg-CM631RzB.js";
import { t as e } from "./getElementById-Cbk_S2nL.js";
import { t as n } from "./isObject-CDmaKmfU.js";
import { t as r } from "./jQueryNotPresent-BYxVr5cR.js";
import { t as i } from "./jsonParse-Djva63En.js";
import { t as a } from "./jsonStringify-c805LwQO.js";
import { t as o } from "./keys-CKW7DYzz.js";
import { t as s } from "./partial-Dx0l5SL8.js";
import { t as c } from "./setInnerHtml-0rYBKvhK.js";
import { t as l } from "./layout-B0yvanw7.js";
import { t as u } from "./getValue-CioxCfDY.js";
import "./constants-DcTCECZz.js";
import { t as d } from "./setValue-DbzygwI5.js";
function f(t, e) {
	d(e, t[e]);
}
function p() {
	let r = i(e("HelperfshSettings").value);
	n(r) && (o(r).forEach(s(f, r)), t("Settings loaded successfully!"));
}
function m(t, e) {
	return t[e] = u(e), t;
}
function h() {
	if (r()) return;
	let t = (
	// src/modules/system/listKeys.js
	function() {
		let t = [];
		for (let e = 0, n = window.localStorage.length; e < n; e++) {
			let n = window.localStorage.key(e);
			n.startsWith("GM_") && t.push(n.replace("GM_", ""));
		}
		return t;
	})().reduce(m, {});
	(
	// src/modules/settings/load.js
	function(t, e) {
		c(`<h1>FSH Settings</h1><br><center>The box below is your current settings. Copy it to save your current settings<br>To load saved settings, simply replace the contents of the box with your saved copy and press the button below.<textarea align="center" cols="80" rows="25" style="background-color:white;font-family:Consolas,'Lucida Console','Courier New',monospace;" id="HelperfshSettings" name="fshSettings">${a(e)}</textarea><br><input id="HelperLoadSettings" class="custombutton" type="submit" value="Load Settings!" /></center>`, t);
	})(l(), t), $("#HelperLoadSettings").on("click", p);
}
export { h as default };

//# sourceMappingURL=load-JU7cSezw.js.map