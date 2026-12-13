import { t as e } from "./sendEvent-PavwS0SR.js";
import { t } from "./getElementById-Cbk_S2nL.js";
import { t as n } from "./infoBox-C0lJ8Xwp.js";
import { t as r } from "./querySelector-BqTxtTyp.js";
import { r as i } from "./now-DlWxc2Pp.js";
import { n as a, r as o } from "./idb-Ddf5VgTI.js";
import s from "./arena-BHyxacSj.js";
// src/modules/arena/arenaDoJoin.js
function c(e, t) {
	let n = t || {};
	n[e] = i(), o("fsh_arenaFull", n);
}
function l(e) {
	return e?.includes("combat move");
}
function u(e) {
	return e?.includes("your guild");
}
async function d() {
	let t = n();
	l(t) || (u(t) ? c(r("#pCC input[name=\"pvp_id\"]").value, await a("fsh_arenaFull")) : e("arena", "doJoin", t));
}
function f() {
	t("arenaTypeTabs") ? s() : d();
}
export { f as default };

//# sourceMappingURL=arenaDoJoin-C9kE3PMz.js.map