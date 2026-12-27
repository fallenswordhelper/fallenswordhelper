import { t } from "./regExpExec-BC8iIfmU.js";
import { t as e } from "./sendException-Bc6rYFCT.js";
import { t as n } from "./querySelectorArray-DJXTmWUP.js";
import { t as r } from "./getTextTrim-CdcfNgkx.js";
import { t as i } from "./buffObj-DQ6w7N8O.js";
// src/modules/common/getBuff.js
function a(t) {
	return i.find((e) => e.name === t);
}
// src/modules/notepad/buffLog/buffReportParser.js
var o = 0, s = [
	"Skill ([\\w ]*) level (\\d*) was activated on '(\\w*)'",
	"The skill ([\\w ]*) of (current or higher level is currently active) on '(\\w*)'",
	"Player '(\\w*)' (has set their preferences to block the skill) '([\\w ]*)' from being cast on them\\.",
	"Player '\\w*' could not be found to buff\\.",
	"You do not have enough stamina remaining\\.",
	"Unable to cast skill\\(s\\) on '\\w*' due to their preferences\\."
];
function c(n) {
	let r = t(o ||= new RegExp(s.join("|")), n);
	return r || e(`unmatched buffReportParser - ${n}`), r;
}
function l(t) {
	return n("#quickbuff-report font:not(font *)", t).map(r).map(c).filter((t) => t);
}
export { a as n, l as t };

//# sourceMappingURL=buffReportParser-BWl7d8KG.js.map