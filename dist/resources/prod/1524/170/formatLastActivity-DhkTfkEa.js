import { t as e } from "./splitTime-B2Kbax-x.js";
import { r as t } from "./now-DlWxc2Pp.js";
import { t as n } from "./outputFormat-CrL-GkIK.js";
// src/modules/system/formatLastActivity.js
function r(r) {
	let i = e(Math.abs(t() - r));
	return `${n(i[0], " days, ") + n(i[1], " hours, ") + n(i[2], " mins, ") + i[3]} secs`;
}
export { r as t };

//# sourceMappingURL=formatLastActivity-DhkTfkEa.js.map