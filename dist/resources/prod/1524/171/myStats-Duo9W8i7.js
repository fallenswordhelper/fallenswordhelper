import { t } from "./profile-BmOcr7P9.js";
import { t as e } from "./playerName-D9lJLxIB.js";
import { t as a } from "./calf-CFMXEH_H.js";
import { n } from "./now-DlWxc2Pp.js";
import { n as i, r } from "./idb-CURuRLpJ.js";
// src/modules/ajax/myStats.js
async function o(a) {
	let i = await t(e(), a), o = i?.username === e(), s = o ? {
		...i,
		lastUpdate: n()
	} : i;
	return o && r("fsh_selfProfile", s), s;
}
var s = (t) => n() - a.allyEnemyOnlineRefreshTime < t?.lastUpdate;
async function c(t) {
	var e;
	return t ? o(t) : (e = await i("fsh_selfProfile"), s(e) ? e : o());
}
export { c as t };

//# sourceMappingURL=myStats-Duo9W8i7.js.map