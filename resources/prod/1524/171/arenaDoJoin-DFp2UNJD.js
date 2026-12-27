import { t } from "./sendEvent-BICvaXZw.js";
import { t as e } from "./getElementById-Cbk_S2nL.js";
import { t as a } from "./infoBox-SZwQIBLt.js";
import { t as i } from "./querySelector-BqTxtTyp.js";
import { r } from "./now-DlWxc2Pp.js";
import { n, r as o } from "./idb-CURuRLpJ.js";
import s from "./arena-D_x47owz.js";
async function c() {
	let e = a();
	(function(t) {
		return t?.includes("combat move");
	})(e) || (function(t) {
		return t?.includes("your guild");
	}(e) ? (
	// src/modules/arena/arenaDoJoin.js
	function(t, e) {
		let a = e || {};
		a[t] = r(), o("fsh_arenaFull", a);
	})(i("#pCC input[name=\"pvp_id\"]").value, await n("fsh_arenaFull")) : t("arena", "doJoin", e));
}
function l() {
	e("arenaTypeTabs") ? s() : c();
}
export { l as default };

//# sourceMappingURL=arenaDoJoin-DFp2UNJD.js.map