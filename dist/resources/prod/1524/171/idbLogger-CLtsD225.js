import { i, n, t } from "./idb-CURuRLpJ.js";
import { t as r } from "./devStdOut-DnXVAaPJ.js";
// src/modules/system/idbLogger.js
var e, a = !1, o = !1;
async function s(i) {
	let r = await n("fsh_combatLog");
	if (r) {
		let n = i.transaction("combat-log", "readwrite");
		for (let i of r) n.store.add(i);
		await n.done, await t("fsh_combatLog");
	}
}
var c = { upgrade(i) {
	i.objectStoreNames.contains("combat-log") || (i.createObjectStore("combat-log", { autoIncrement: !0 }).createIndex("time", "time"), o = !0);
} };
async function l() {
	e = await i("fsh-db1", 1, c), a = !0, o && await s(e);
}
async function u() {
	return a || await l(), e;
}
async function d(i) {
	try {
		return await (await u()).add("combat-log", i);
	} catch (i) {
		r(i);
	}
}
async function f() {
	try {
		let i = (await u()).transaction("combat-log"), [n] = await Promise.all([i.store.index("time").getAll(), i.done]);
		return n;
	} catch (i) {
		r(i);
	}
}
async function p() {
	try {
		return await (await u()).clear("combat-log");
	} catch (i) {
		r(i);
	}
}
export { p as n, f as r, d as t };

//# sourceMappingURL=idbLogger-CLtsD225.js.map