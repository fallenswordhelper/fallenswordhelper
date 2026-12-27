import { t } from "./splitTime-B2Kbax-x.js";
import { r } from "./now-DlWxc2Pp.js";
import { t as n } from "./outputFormat-CrL-GkIK.js";
// src/modules/system/formatLastActivity.js
function e(e) {
	let i = t(Math.abs(r() - e));
	return `${n(i[0], " days, ") + n(i[1], " hours, ") + n(i[2], " mins, ") + i[3]} secs`;
}
export { e as t };

//# sourceMappingURL=formatLastActivity-CnJTsvE2.js.map