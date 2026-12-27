import { t as e } from "./devStdOut-DnXVAaPJ.js";
// node_modules/idb/build/index.js
var t = (e, t) => t.some((t) => e instanceof t), n, r, i = /* @__PURE__ */ new WeakMap(), a = /* @__PURE__ */ new WeakMap(), o = /* @__PURE__ */ new WeakMap(), s = {
	get(e, t, n) {
		if (e instanceof IDBTransaction) {
			if (t === "done") return i.get(e);
			if (t === "store") return n.objectStoreNames[1] ? void 0 : n.objectStore(n.objectStoreNames[0]);
		}
		return l(e[t]);
	},
	set(e, t, n) {
		return e[t] = n, !0;
	},
	has(e, t) {
		return e instanceof IDBTransaction && (t === "done" || t === "store") || t in e;
	}
};
function c(e) {
	s = e(s);
}
function l(e) {
	if (e instanceof IDBRequest) return function(e) {
		let t = new Promise((t, n) => {
			let r = () => {
				e.removeEventListener("success", i), e.removeEventListener("error", a);
			}, i = () => {
				t(l(e.result)), r();
			}, a = () => {
				n(e.error), r();
			};
			e.addEventListener("success", i), e.addEventListener("error", a);
		});
		return o.set(t, e), t;
	}(e);
	if (a.has(e)) return a.get(e);
	let c = typeof e == "function" ? function(e) {
		return (r ||= [
			"advance",
			"continue",
			"continuePrimaryKey"
		].map((e) => IDBCursor.prototype[e])).includes(e) ? function(...t) {
			return e.apply(u(this), t), l(this.request);
		} : function(...t) {
			return l(e.apply(u(this), t));
		};
	}(e) : (e instanceof IDBTransaction && function(e) {
		if (i.has(e)) return;
		let t = new Promise((t, n) => {
			let r = () => {
				e.removeEventListener("complete", i), e.removeEventListener("error", a), e.removeEventListener("abort", a);
			}, i = () => {
				t(), r();
			}, a = () => {
				n(e.error || new DOMException("AbortError", "AbortError")), r();
			};
			e.addEventListener("complete", i), e.addEventListener("error", a), e.addEventListener("abort", a);
		});
		i.set(e, t);
	}(e), t(e, n ||= [
		IDBIndex,
		IDBObjectStore,
		IDBCursor,
		IDBDatabase,
		IDBTransaction
	]) ? new Proxy(e, s) : e);
	return Object.is(c, e) || (a.set(e, c), o.set(c, e)), c;
}
var u = (e) => o.get(e);
function d(e, t, { blocked: n, upgrade: r, blocking: i, terminated: a } = {}) {
	let o = indexedDB.open(e, t), s = l(o);
	return r && o.addEventListener("upgradeneeded", (e) => {
		r(l(o.result), e.oldVersion, e.newVersion, l(o.transaction), e);
	}), n && o.addEventListener("blocked", (e) => n(e.oldVersion, e.newVersion, e)), s.then((e) => {
		a && e.addEventListener("close", () => a()), i && e.addEventListener("versionchange", (e) => i(e.oldVersion, e.newVersion, e));
	}).catch(() => {}), s;
}
var f = [
	"get",
	"getKey",
	"getAll",
	"getAllKeys",
	"count"
], p = [
	"put",
	"add",
	"delete",
	"clear"
], m = {};
function h(e, t) {
	if (!(e instanceof IDBDatabase && !(t in e) && typeof t == "string")) return;
	if (m[t]) return m[t];
	let n = t.replace(/FromIndex$/, ""), r = t !== n, i = p.includes(n);
	return !(n in (r ? IDBIndex : IDBObjectStore).prototype) || !(i || f.includes(n)) ? void 0 : m[t] = async function(e, ...t) {
		let a = this.transaction(e, i ? "readwrite" : "readonly"), o = a.store;
		return r && (o = o.index(t.shift())), (await Promise.all([o[n](...t), i && a.done]))[0];
	};
}
c((e) => ({
	...e,
	get: (t, n, r) => h(t, n) || e.get(t, n, r),
	has: (t, n) => !!h(t, n) || e.has(t, n)
}));
var g = [
	"advance",
	"continue",
	"continuePrimaryKey"
], _ = {}, v = /* @__PURE__ */ new WeakMap(), y = /* @__PURE__ */ new WeakMap(), b = { get(e, t) {
	if (!g.includes(t)) return e[t];
	let n = _[t];
	return n ||= _[t] = function(...e) {
		v.set(this, y.get(this)[t](...e));
	};
} };
async function* x(...e) {
	let t = this;
	if (t instanceof IDBCursor || (t = await t.openCursor(...e)), !t) return;
	t = t;
	let n = new Proxy(t, b);
	for (y.set(n, t), o.set(n, u(t)); t;) yield n, t = await (v.get(n) || t.continue()), v.delete(n);
}
function S(e, n) {
	return n === Symbol.asyncIterator && t(e, [
		IDBIndex,
		IDBObjectStore,
		IDBCursor
	]) || n === "iterate" && t(e, [IDBIndex, IDBObjectStore]);
}
c((e) => ({
	...e,
	get(t, n, r) {
		return S(t, n) ? x : e.get(t, n, r);
	},
	has(t, n) {
		return S(t, n) || e.has(t, n);
	}
}));
// src/modules/system/idb.js
var C = Promise.resolve(), w = !1;
function T() {
	return w ||= (C = d("keyval-store", 1, { upgrade(e) {
		e.createObjectStore("keyval");
	} }), !0), C;
}
async function E(t) {
	try {
		let e = (await T()).transaction("keyval"), [n] = await Promise.all([e.store.get(t), e.done]);
		return n;
	} catch (t) {
		e(t);
	}
}
async function D(t, n) {
	try {
		return await (await T()).put("keyval", n, t);
	} catch (t) {
		e(t);
	}
}
async function O(t) {
	try {
		return await (await T()).delete("keyval", t);
	} catch (t) {
		e(t);
	}
}
export { d as i, E as n, D as r, O as t };

//# sourceMappingURL=idb-CURuRLpJ.js.map