import { t as e } from "./jsonParse-Djva63En.js";
import { t } from "./indexAjax-DzxUFMEp.js";
// src/modules/ajax/indexAjaxJson.js
async function n(n) {
	let r = await t({
		data: n,
		dataType: "text"
	});
	return e(r) ?? {
		r: 1,
		m: "Server Error"
	};
}
export { n as t };

//# sourceMappingURL=indexAjaxJson-DG7gB9Fn.js.map