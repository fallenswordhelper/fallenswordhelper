import { t } from "./indexAjaxDoc-NX5PympK.js";
import { t as e } from "./infoBox-SZwQIBLt.js";
// src/modules/_dataAccess/fallbacks/aGenericFallback.js
async function n(n, r) {
	let i = await t(n);
	if (!i) return { s: !1 };
	let a = e(i);
	return a === r ? { s: !0 } : {
		s: !1,
		e: { message: a }
	};
}
export { n as t };

//# sourceMappingURL=aGenericFallback-EmbOxh8K.js.map