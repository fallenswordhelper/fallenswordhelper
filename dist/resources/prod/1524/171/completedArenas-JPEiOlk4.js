import { t } from "./indexAjaxDoc-NX5PympK.js";
import { t as e } from "./sendEvent-BICvaXZw.js";
import { t as n } from "./cElement-C1nJaCWq.js";
import { t as r } from "./createDiv-BVWB432F.js";
import { t as i } from "./createInput-jIufy6rq.js";
import { t as a } from "./getText-BSwwOoYz.js";
import { t as o } from "./interceptSubmit-D2k79xmv.js";
import { t as s } from "./querySelector-BqTxtTyp.js";
import { t as c } from "./layout-B0yvanw7.js";
// src/modules/arena/completedArenas.js
var l = () => Number(s("#pCC #page").value), u = l(), d = a(s("#pCC input[value=Go]").parentNode.previousElementSibling).replace(/\D/g, ""), f = s("#pCC #page").closest("tr"), p = (t = document) => s("#pCC input[value=Go]", t).closest("tr"), m = function() {
	let t = r();
	return t.style.cssText = "\n    animation: fshSpinner 0.6s linear infinite;\n    border: 2px solid #ccc;\n    border-radius: 50%;\n    border-top-color: #07d;\n    height: 8px;\n    width: 8px;\n    margin: 0px 4px;\n    display: none;\n  ", t;
}();
async function h(e) {
	if (e === u) return;
	u = e, f.querySelector("#page").value = e, m.style.display = "inline-block";
	let n = await t({
		cmd: "arena",
		subcmd: "completed",
		page: u
	});
	p(n).replaceWith(f);
	let r = s("#pCC", n);
	s("#pCC").replaceWith(r), o(r), function() {
		let t = new URL(location.href);
		t.searchParams.set("page", u), history.replaceState(history.state, "", t);
	}(), m.style.display = "none";
}
function g() {
	e("arena completed", "gotoFirstPage"), h(1);
}
function _() {
	e("arena completed", "gotoLastPage"), h(d);
}
function v() {
	h(Math.max(1, u - 1));
}
function y() {
	h(Math.min(u + 1, d));
}
function b(t, e) {
	return i({
		value: t,
		onclick: e,
		type: "button"
	});
}
function x() {
	if (!c() || !s("#page")) return;
	p().children[1].replaceWith(function() {
		let t = n("td");
		return t.append(b("Go", () => h(l())), b("<<", g), " ", b("<", v), " ", b(">", y), " ", b(">>", _)), t;
	}());
	let t = s("#pCC #page").closest("td");
	t.insertBefore(m, t.firstChild), o();
}
export { x as default };

//# sourceMappingURL=completedArenas-JPEiOlk4.js.map