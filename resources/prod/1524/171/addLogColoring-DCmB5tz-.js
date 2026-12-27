import { t as e } from "./createStyle-hBkU64X_.js";
import { t } from "./dataRows-Qd_FgmRu.js";
import { n, t as r } from "./doBuffLinkClick-DhEnuKdl.js";
import { t as i } from "./entries-CziJT7Xb.js";
import { t as a } from "./getTextTrim-CdcfNgkx.js";
import { t as o } from "./insertElement-DgjegxFX.js";
import { t as s } from "./onclick-CPLOaS-S.js";
import { t as c } from "./partial-Dx0l5SL8.js";
import { t as l } from "./querySelector-BqTxtTyp.js";
import { St as u } from "./constants-DcTCECZz.js";
import { t as d } from "./getValue-CioxCfDY.js";
import { t as f } from "./parseDateAsTimestamp-DNAvK7qf.js";
import { t as p } from "./setValue-DbzygwI5.js";
// src/modules/logs/playerLogWidgets/getLastTable.js
function m() {
	return l("#pCC > table:last-of-type");
}
// src/modules/logs/addLogColoring.js
var h = 0, g = 0;
function _(e, t) {
	let n = "old", r = f(a(t.cells[e]));
	return function(e, t) {
		return e > 20 && t <= g;
	}((h - r) / 6e4, r) || (n = r > g ? "new" : "seen"), [t, n];
}
function v(e, [t, n]) {
	let r = t.rowIndex + 1;
	return e[n] = e[n] ? {
		min: Math.min(e[n].min, r),
		max: Math.max(e[n].min, r)
	} : {
		min: r,
		max: r
	}, e;
}
function y(e, [t, { min: n, max: r }]) {
	return `.fshLogColoring tr:nth-of-type(${e}n+${n}):nth-of-type(-${e}n+${r}) {background-color: ${t === "old" ? "#CD9E4B" : "#F5F298"};}`;
}
function b(a, f, b) {
	if (!d("enableLogColoring")) return;
	let x = function(e) {
		return ["Chat", "Leader"].includes(e) ? l("#pCC table table table table") : m();
	}(a);
	x && function(a, f, m, b) {
		m.classList.add("fshLogColoring"), h = (/* @__PURE__ */ new Date()).setUTCSeconds(0, 0) - 1;
		let x = `last${a}Check`;
		g = function(e) {
			return d(e) || h;
		}(x), function(r, a, s, d) {
			let f = t(s, d, 0).map(c(_, a));
			r === "Chat" && f.filter(([, e]) => e !== "old").map(([e]) => l(u, e)).forEach(n);
			let p = function(e, t) {
				let n = e === "Chat" ? 4 : 2;
				return i(t.filter(([, e]) => e !== "seen").reduce(v, {})).map(c(y, n));
			}(r, f);
			p.length && o(document.body, e(p.join("\n")));
		}(a, f, m, b), s(m, r), p(x, h);
	}(a, f, x, b);
}
export { m as n, b as t };

//# sourceMappingURL=addLogColoring-DCmB5tz-.js.map