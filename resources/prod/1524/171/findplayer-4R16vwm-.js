import { t } from "./sendEvent-BICvaXZw.js";
import { t as e } from "./createAnchor-A2Tml6Cp.js";
import { t as c } from "./createDiv-BVWB432F.js";
import { S, St as f, kt as a } from "./constants-DcTCECZz.js";
import { t as o } from "./closest-CI9203xR.js";
import { t as s } from "./closestTable-_21sCY9o.js";
import { n, t as l } from "./doBuffLinkClick-DhEnuKdl.js";
import { t as u } from "./insertElement-DgjegxFX.js";
import { t as d } from "./interceptSubmit-D2k79xmv.js";
import { i, n as p, r, t as h } from "./levelHighlight--emNp6Gv.js";
import { t as g } from "./onclick-CPLOaS-S.js";
import { t as _ } from "./querySelector-BqTxtTyp.js";
import { t as v } from "./querySelectorArray-DJXTmWUP.js";
import { t as y } from "./layout-B0yvanw7.js";
// src/modules/findplayer/findplayer.js
var b = (t, e, c) => `${a}&search_level_min=${t}&search_level_max=${e}&search_in_guild=${c}`;
function x(c, S, f, a) {
	let o = e({
		className: "fshBlue fsh-findplayer-link",
		href: b(c, S, f),
		textContent: a
	});
	return g(o, () => t("findplayer", a)), o;
}
var m = () => x(p(), i(), "-1", "Get PvP targets"), C = () => x(h(), r(), "1", "Get GvG targets");
function w() {
	(function() {
		let t = _("input[value=\"Find Player\"]");
		t && function(t) {
			let e = (
			// src/modules/common/closestForm.js
			function(t) {
				return o(S, t);
			})(t);
			e.classList.add("fshRelative");
			let f = c({ className: "fsh-findplayer-div" });
			u(f, m()), u(f, C()), u(e, f);
		}(t);
	})(), function() {
		let t = v(f, y());
		t.length && (s(t[0]).classList.add("fsh-findplayer-table"), t.forEach(n), g(y(), l));
	}(), d();
}
export { w as default };

//# sourceMappingURL=findplayer-4R16vwm-.js.map