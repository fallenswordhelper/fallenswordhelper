import { t as e } from "./indexAjaxData-_I1Qu9UV.js";
import { t } from "./arena-Dg5UMxYQ.js";
import { t as n } from "./_dataAccess-B1JXdQ9J.js";
import { t as p } from "./sendEvent-BICvaXZw.js";
import { t as i } from "./all-C4W50BcX.js";
import { t as a } from "./getArrayByTagName-5RZa0gGo.js";
import { t as d } from "./jQueryNotPresent-BYxVr5cR.js";
import { t as s } from "./navigateTo-CqfAPPm8.js";
import { t as c } from "./partial-Dx0l5SL8.js";
import { t as l } from "./regExpFirstCapture-CngW5js5.js";
import { K as u, o, vt as f } from "./constants-DcTCECZz.js";
import { r } from "./assets-CwkqtpEy.js";
// src/modules/app/arena/dopickmove.js
function m(e, n) {
	return t({
		subcmd: "dopickmove",
		move_id: e,
		slot_id: n
	});
}
// src/modules/_dataAccess/daArenaPickMove.js
function h(t, n) {
	let p = t === 0 ? "x" : t - 1;
	return e({
		cmd: "arena",
		subcmd: "dopickmove",
		move_id: p,
		slot_id: n
	});
}
// src/modules/arena/arenaSetup/moveOptions.js
var g = "\n<td colspan=3 style=\"padding-top: 2px;padding-bottom: 2px;\">\n<select style=\"max-width: 50px;\">\n<option value=\"x\">Basic Attack</option>\n<option value=\"0\">Block</option>\n<option value=\"1\">Counter Attack</option>\n<option value=\"2\">Critical Hit</option>\n<option value=\"3\">Defend</option>\n<option value=\"4\">Deflect</option>\n<option value=\"5\">Dodge</option>\n<option value=\"6\">Lunge</option>\n<option value=\"7\">Power Attack</option>\n<option value=\"8\">Spin Attack</option>\n<option value=\"9\">Piercing Strike</option>\n<option value=\"10\">Crush</option>\n<option value=\"11\">Weaken</option>\n<option value=\"12\">Ice Shard</option>\n<option value=\"13\">Fire Blast</option>\n<option value=\"14\">Poison</option>\n</select></td>", 
// src/modules/arena/arenaSetup/setupMoves.js
_ = [], v = 0, y = 0;
function b(e, t) {
	return function(e, t) {
		return n(m, h, e, t);
	}(e === "x" ? 0 : Number(e) + 1, t);
}
function x(e) {
	return e.value;
}
function S(e, t) {
	if (e !== _[t]) return v.eq(t).attr({
		src: f,
		width: "25",
		height: "25"
	}), b("x", t);
}
function C(e, t) {
	if (e !== "x" && e !== _[t]) return b(e, t);
}
async function w(e) {
	let t = e.map(C);
	await i(t), s(`${o}setup`);
}
async function T() {
	p("arena__setup", "updateMoves");
	let e = a("select", y).map(x), t = e.map(S);
	await i(t), w(e);
}
var E = (e) => l(r, $(e).attr("src")) ?? "x";
function D(e, t, n) {
	let p = E(n);
	_.push(p);
	let i = $(g);
	$(`option[value=${p}]`, i).prop("selected", !0), e.append(i);
}
function O(e) {
	p("arena__setup", "setupMoves"), $(e.target).off(), v = $("#pCC a[href*=\"=pickmove&\"] img");
	let t = v.eq(0).closest(u).parent().closest(u);
	(function(e) {
		let t = $("<tr/>");
		y = t.get(0), t.append("<td/>"), v.each(c(D, t)), e.append(t);
	})(t), $("img[src*=\"arena/bar_spacer.\"]", t).attr({
		width: "15",
		height: "50"
	}), function(e) {
		let t = $("<tr><td colspan=32 align=center style=\"padding-top: 2px;padding-bottom: 2px;\"><input class=\"custombutton\" value=\"Update\" type=\"button\"></td></tr>");
		$("input", t).on("click", T), e.append(t);
	}(t);
}
function k() {
	if (d()) return;
	let e = $("#pCC b:contains(\"Setup Combat Moves\")");
	e.length === 1 && (e.addClass("fshLink fshGreen"), e.on("click", O));
}
export { k as default };

//# sourceMappingURL=setupMoves-oyMTuA7-.js.map