import { n, t } from "./backpackOk-F7bAQ7qw.js";
import { t as e } from "./profile-DJG4qtVZ.js";
import { t as r } from "./partial-Dx0l5SL8.js";
import { t as i } from "./_dataAccess-B1JXdQ9J.js";
// src/modules/app/profile/loadInventory.js
function a() {
	return e({ subcmd: "loadinventory" });
}
// src/modules/_dataAccess/daLoadInventory.js
function o(n, t) {
	return {
		id: t.a,
		name: t.n,
		items: n.filter((n) => n.f === t.a)
	};
}
async function s() {
	let e = await n();
	return t(e) ? {
		r: { inventories: e.folders.map(r(o, e.items)) },
		s: !0
	} : {
		e: {
			code: 0,
			message: "Server Error"
		},
		s: !1
	};
}
function c() {
	return i(a, s);
}
export { c as t };

//# sourceMappingURL=daLoadInventory-LYwftLn5.js.map