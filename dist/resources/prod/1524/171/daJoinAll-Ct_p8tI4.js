import { t } from "./indexAjaxData-_I1Qu9UV.js";
import { t as e } from "./guildGroups-LYKMOCQp.js";
import { t as n } from "./all-C4W50BcX.js";
import { t as r } from "./_dataAccess-B1JXdQ9J.js";
// src/modules/app/guild/groups/joinall.js
function i(t) {
	return e({
		subcmd2: "joinall",
		group: t
	});
}
// src/modules/_dataAccess/daJoinAll.js
function a(e) {
	return t({
		cmd: "guild",
		subcmd: "groups",
		subcmd2: "join",
		group_id: e
	});
}
function o(t) {
	return n(t.map(a));
}
function s(t) {
	return r(i, o, t);
}
export { s as t };

//# sourceMappingURL=daJoinAll-Ct_p8tI4.js.map