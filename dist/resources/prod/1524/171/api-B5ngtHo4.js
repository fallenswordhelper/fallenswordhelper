import { t } from "./retryAjax-z3uZ3mK3.js";
import { t as e } from "./jsonParse-Djva63En.js";
// src/modules/app/api.js
async function n(n, r) {
	let i = await t({
		url: "app.php",
		data: {
			browser: 1,
			v: 9,
			...n
		},
		dataType: "text",
		...r
	});
	return e(i) ?? {
		e: {
			code: 0,
			message: "Server Error"
		},
		s: !1
	};
}
export { n as t };

//# sourceMappingURL=api-B5ngtHo4.js.map