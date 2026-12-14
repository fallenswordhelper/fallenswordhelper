import { t as e } from "./indexAjaxData-1q3hX08j.js";
import { t } from "./guildGroups-tZajlqnz.js";
import { t as n } from "./all-C4W50BcX.js";
import { t as r } from "./_dataAccess-B1JXdQ9J.js";
// src/modules/app/guild/groups/joinall.js
function i(e) {
	return t({
		subcmd2: "joinall",
		group: e
	});
}
// src/modules/_dataAccess/daJoinAll.js
function a(t) {
	return e({
		cmd: "guild",
		subcmd: "groups",
		subcmd2: "join",
		group_id: t
	});
}
function o(e) {
	return n(e.map(a));
}
function s(e) {
	return r(i, o, e);
}
export { s as t };

//# sourceMappingURL=daJoinAll-DxFF0-Hf.js.map