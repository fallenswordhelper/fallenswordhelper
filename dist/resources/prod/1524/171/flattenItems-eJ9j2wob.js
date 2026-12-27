import { t } from "./isArray-PYVr_yCW.js";
// src/modules/_dataAccess/export/flattenItems.js
var e = ({ id: t, items: e }) => e.map((e) => ({
	...e,
	folder_id: t
}));
function n(n) {
	return t(n?.inventories) ? n.inventories.flatMap(e) : [];
}
export { n as t };

//# sourceMappingURL=flattenItems-eJ9j2wob.js.map