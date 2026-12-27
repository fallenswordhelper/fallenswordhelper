import { t } from "./jsonParse-Djva63En.js";
import { t as e } from "./indexAjax-Db4qWafs.js";
// src/modules/ajax/indexAjaxJson.js
async function n(n) {
	let r = await e({
		data: n,
		dataType: "text"
	});
	return t(r) ?? {
		r: 1,
		m: "Server Error"
	};
}
export { n as t };

//# sourceMappingURL=indexAjaxJson-DyeplZiI.js.map