import { t as e } from "./sendEvent-BICvaXZw.js";
import { t } from "./createSpan-BUrD96vK.js";
import { t as n } from "./closestTable-_21sCY9o.js";
import { t as r } from "./getElementById-Cbk_S2nL.js";
import { t as i } from "./getText-BSwwOoYz.js";
import { t as a } from "./insertElement-DgjegxFX.js";
import { t as o } from "./numberIsNaN-CUzBEpyj.js";
import { t as s } from "./on-NnM1NZeI.js";
import { t as c } from "./partial-Dx0l5SL8.js";
import { t as l } from "./setInnerHtml-0rYBKvhK.js";
import { t as u } from "./intValue-BdBzlTCl.js";
import { t as d } from "./alpha-BBbaDYOy.js";
import { t as f } from "./createDiv-BVWB432F.js";
import { t as p } from "./entries-CziJT7Xb.js";
import { t as m } from "./isFunction-C6B_K1sl.js";
import { t as h } from "./layout-B0yvanw7.js";
import { y } from "./constants-DcTCECZz.js";
import { t as _ } from "./setValue-DbzygwI5.js";
function v(t, n, r) {
	t && function(t, n, r) {
		e("scavenging", "redrawMaxTimes"), l("", t);
		let a = Number(r.value);
		!o(a) && a !== 0 && function(e, t, n) {
			let r = u(i(t)), a = Math.floor(r / n).toString();
			l(`&nbsp;&nbsp;Max: ${a} times`, e);
		}(t, n, a);
	}(t, n, r);
}
// src/modules/scavenging/lookForSendRequest.js
var g = 0;
function b(e, t, n) {
	let r = e.match(t);
	return r ? `${n}: ${r.length}` : "";
}
function x(e, t) {
	let n = t.split(">")[1].split("<")[0];
	return e[n] = (e[n] ?? 0) + 1, e;
}
function S([e], [t]) {
	return d(e, t);
}
function C([e, t]) {
	return `<br>${t} ${e}(s), `;
}
// src/modules/scavenging/scavenging.js
function w() {
	(function() {
		let t = window.sendRequest;
		m(t) && (window.sendRequest = function(t) {
			return function(n, i, o) {
				t(n, i, o), _("lastScavPage", `${y}scavenging&cave_id=${o}&gold=${i}`), l(function() {
					e("scavenging", "multiScav");
					let t = "", n = r("scavenge_results");
					if (n) {
						let e = n.innerHTML;
						t += b(e, /victorious/g, "Victories"), t += b(e, /defeated/g, ", Defeats"), t += function(e) {
							let t = e.match(/Item Gained: <strong>[^<]+<\/strong>/g);
							return t ? function(e) {
								let t = e.reduce(x, {});
								return `<br>${e.length} item(s):${p(t).sort(S).map(C).join("")}`;
							}(t) : "";
						}(e);
					}
					return t;
				}(), (g || (g = f(), a(h(), g)), l("", g), g));
			};
		}(t));
	})(), function() {
		let e = r("multiplier_count");
		e && function(e) {
			(
			// src/modules/scavenging/lookForMultiplierCount.js
			function(e) {
				n(e).removeAttribute("width");
			})(e), function(e, t, n) {
				let r = c(v, e, t, n);
				r(), s(n, "keyup", r);
			}(function(e) {
				let n = t();
				return a(e.parentNode, n), n;
			}(e), r("statbar-gold"), r("gold"));
		}(e);
	}();
}
export { w as default };

//# sourceMappingURL=scavenging-CAEGomSx.js.map