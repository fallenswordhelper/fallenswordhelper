import { t as e } from "./profile-Cbcq9_S3.js";
import { t } from "./playerName-DcsEZkPi.js";
import { t as n } from "./calf-CFMXEH_H.js";
import { n as r } from "./now-DlWxc2Pp.js";
import { n as i, r as a } from "./idb-Ddf5VgTI.js";
// src/modules/ajax/myStats.js
async function o(n) {
	let i = await e(t(), n), o = i?.username === t(), s = o ? {
		...i,
		lastUpdate: r()
	} : i;
	return o && a("fsh_selfProfile", s), s;
}
var s = (e) => r() - n.allyEnemyOnlineRefreshTime < e?.lastUpdate;
function c(e) {
	return s(e) ? e : o();
}
async function l(e) {
	return e ? o(e) : c(await i("fsh_selfProfile"));
}
export { l as t };

//# sourceMappingURL=myStats-BCs3Slc7.js.map