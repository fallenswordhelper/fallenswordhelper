import { t as e } from "./rolldown-runtime-DKYsOz5J.js";
// node_modules/@honeybadger-io/js/dist/browser/honeybadger.js
var t = /* @__PURE__ */ e(((e, t, n) => {
	var r;
	(function(n, i) {
		typeof e == "object" && t !== void 0 ? t.exports = i() : typeof r == "function" && r.amd ? r(i) : (n = typeof globalThis < "u" ? globalThis : n || self, n.Honeybadger = i());
	})(n, (function() {
		var y = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
		function e(e) {
			var t = e.default;
			if (typeof t == "function") {
				var n = function() {
					return t.apply(this, arguments);
				};
				n.prototype = t.prototype;
			} else n = {};
			return Object.defineProperty(n, "__esModule", { value: !0 }), Object.keys(e).forEach(function(t) {
				var r = Object.getOwnPropertyDescriptor(e, t);
				Object.defineProperty(n, t, r.get ? r : {
					enumerable: !0,
					get: function() {
						return e[t];
					}
				});
			}), n;
		}
		var t = {}, b = {}, i = {}, a = {}, o = "<unknown>", s = /^\s*at (.*?) ?\(((?:file|https?|blob|chrome-extension|native|eval|webpack|rsc|<anonymous>|\/|[a-z]:\\|\\\\).*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i, c = /\((\S*)(?::(\d+))(?::(\d+))\)/, l = /^\s*at (?:((?:\[object object\])?.+) )?\(?((?:file|ms-appx|https?|webpack|rsc|blob):.*?):(\d+)(?::(\d+))?\)?\s*$/i, u = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)((?:file|https?|blob|chrome|webpack|rsc|resource|\[native).*?|[^@]*bundle)(?::(\d+))?(?::(\d+))?\s*$/i, d = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i, f = /^\s*(?:([^@]*)(?:\((.*?)\))?@)?(\S.*?):(\d+)(?::(\d+))?\s*$/i, p = /^\s*at (?:((?:\[object object\])?[^\\/]+(?: \[as \S+\])?) )?\(?(.*?):(\d+)(?::(\d+))?\)?\s*$/i, m = /*@__PURE__*/ e(/*#__PURE__*/ Object.freeze({
			__proto__: null,
			parse: function(e) {
				return e.split("\n").reduce(function(e, t) {
					var n = function(e) {
						var t = s.exec(e);
						if (!t) return null;
						var n = t[2] && t[2].indexOf("native") === 0, r = t[2] && t[2].indexOf("eval") === 0, i = c.exec(t[2]);
						return r && i != null && (t[2] = i[1], t[3] = i[2], t[4] = i[3]), {
							file: n ? null : t[2],
							methodName: t[1] || o,
							arguments: n ? [t[2]] : [],
							lineNumber: t[3] ? +t[3] : null,
							column: t[4] ? +t[4] : null
						};
					}(t) || function(e) {
						var t = l.exec(e);
						return t ? {
							file: t[2],
							methodName: t[1] || o,
							arguments: [],
							lineNumber: +t[3],
							column: t[4] ? +t[4] : null
						} : null;
					}(t) || function(e) {
						var t = u.exec(e);
						if (!t) return null;
						var n = t[3] && t[3].indexOf(" > eval") > -1, r = d.exec(t[3]);
						return n && r != null && (t[3] = r[1], t[4] = r[2], t[5] = null), {
							file: t[3],
							methodName: t[1] || o,
							arguments: t[2] ? t[2].split(",") : [],
							lineNumber: t[4] ? +t[4] : null,
							column: t[5] ? +t[5] : null
						};
					}(t) || function(e) {
						var t = p.exec(e);
						return t ? {
							file: t[2],
							methodName: t[1] || o,
							arguments: [],
							lineNumber: +t[3],
							column: t[4] ? +t[4] : null
						} : null;
					}(t) || function(e) {
						var t = f.exec(e);
						return t ? {
							file: t[3],
							methodName: t[1] || o,
							arguments: [],
							lineNumber: +t[4],
							column: t[5] ? +t[5] : null
						} : null;
					}(t);
					return n && e.push(n), e;
				}, []);
			}
		}));
		(function(e) {
			var t = y && y.__assign || function() {
				return (t = Object.assign || function(e) {
					for (var t, n = 1, r = arguments.length; n < r; n++) for (var i in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
					return e;
				}).apply(this, arguments);
			}, n = y && y.__createBinding || (Object.create ? (function(e, t, n, r) {
				r === void 0 && (r = n);
				var i = Object.getOwnPropertyDescriptor(t, n);
				(!i || ("get" in i ? !t.__esModule : i.writable || i.configurable)) && (i = {
					enumerable: !0,
					get: function() {
						return t[n];
					}
				}), Object.defineProperty(e, r, i);
			}) : (function(e, t, n, r) {
				r === void 0 && (r = n), e[r] = t[n];
			})), r = y && y.__setModuleDefault || (Object.create ? (function(e, t) {
				Object.defineProperty(e, "default", {
					enumerable: !0,
					value: t
				});
			}) : function(e, t) {
				e.default = t;
			}), i = y && y.__importStar || function(e) {
				if (e && e.__esModule) return e;
				var t = {};
				if (e != null) for (var i in e) i !== "default" && Object.prototype.hasOwnProperty.call(e, i) && n(t, e, i);
				return r(t, e), t;
			}, a = y && y.__awaiter || function(e, t, n, r) {
				return new (n ||= Promise)(function(i, a) {
					function o(e) {
						try {
							c(r.next(e));
						} catch (e) {
							a(e);
						}
					}
					function s(e) {
						try {
							c(r.throw(e));
						} catch (e) {
							a(e);
						}
					}
					function c(e) {
						e.done ? i(e.value) : function(e) {
							return e instanceof n ? e : new n(function(t) {
								t(e);
							});
						}(e.value).then(o, s);
					}
					c((r = r.apply(e, t || [])).next());
				});
			}, o = y && y.__generator || function(e, t) {
				var n = {
					label: 0,
					sent: function() {
						if (a[0] & 1) throw a[1];
						return a[1];
					},
					trys: [],
					ops: []
				}, r, i, a, o = {
					next: s(0),
					throw: s(1),
					return: s(2)
				};
				return typeof Symbol == "function" && (o[Symbol.iterator] = function() {
					return this;
				}), o;
				function s(s) {
					return function(c) {
						return function(s) {
							if (r) throw TypeError("Generator is already executing.");
							for (; o && (o = 0, s[0] && (n = 0)), n;) try {
								if (r = 1, i && (a = s[0] & 2 ? i.return : s[0] ? i.throw || ((a = i.return) && a.call(i), 0) : i.next) && !(a = a.call(i, s[1])).done) return a;
								switch (i = 0, a && (s = [s[0] & 2, a.value]), s[0]) {
									case 0:
									case 1:
										a = s;
										break;
									case 4: return n.label++, {
										value: s[1],
										done: !1
									};
									case 5:
										n.label++, i = s[1], s = [0];
										continue;
									case 7:
										s = n.ops.pop(), n.trys.pop();
										continue;
									default:
										if (a = n.trys, !(a = a.length > 0 && a[a.length - 1]) && (s[0] === 6 || s[0] === 2)) {
											n = 0;
											continue;
										}
										if (s[0] === 3 && (!a || s[1] > a[0] && s[1] < a[3])) {
											n.label = s[1];
											break;
										}
										if (s[0] === 6 && n.label < a[1]) {
											n.label = a[1], a = s;
											break;
										}
										if (a && n.label < a[2]) {
											n.label = a[2], n.ops.push(s);
											break;
										}
										a[2] && n.ops.pop(), n.trys.pop();
										continue;
								}
								s = t.call(e, n);
							} catch (e) {
								s = [6, e], i = 0;
							} finally {
								r = a = 0;
							}
							if (s[0] & 5) throw s[1];
							return {
								value: s[0] ? s[1] : void 0,
								done: !0
							};
						}([s, c]);
					};
				}
			};
			Object.defineProperty(e, "__esModule", { value: !0 }), e.logDeprecatedMethod = e.globalThisOrWindow = e.isBrowserConfig = e.clone = e.formatCGIData = e.filterBreadcrumbs = e.filterUrl = e.filter = e.generateStackTrace = e.endpoint = e.instrumentConsole = e.uninstrumentedLogger = e.instrument = e.isErrorObject = e.makeNotice = e.logger = e.sanitize = e.shallowClone = e.runAfterNotifyHandlers = e.shouldSampleEvent = e.resolveInsights = e.reportingDisabledReason = e.isDevelopmentMode = e.runBeforeBreadcrumbHandlers = e.runBeforeEventHandlers = e.runBeforeNotifyHandlers = e.getSourceForBacktrace = e.getCauses = e.calculateBacktraceShift = e.DEFAULT_BACKTRACE_SHIFT = e.makeBacktrace = e.objectIsExtensible = e.objectIsEmpty = e.mergeNotice = e.merge = void 0;
			var s = i(m);
			function c(e, t) {
				var n = {};
				for (var r in e) n[r] = e[r];
				for (var r in t) n[r] = t[r];
				return n;
			}
			function l(e, t, n) {
				if (t === void 0 && (t = !1), n === void 0 && (n = console), !e) return [];
				try {
					var r = s.parse(e).map(function(e) {
						return {
							file: e.file,
							method: e.methodName,
							number: e.lineNumber,
							column: e.column
						};
					});
					return t && r.splice(0, d(r)), r;
				} catch (e) {
					return n.debug(e), [];
				}
			}
			function u(e) {
				var t = !1, n = !1;
				return e.file && (t = e.file.toLowerCase().indexOf("@honeybadger-io") > -1), e.method && (n = e.method.toLowerCase().indexOf("@honeybadger-io") > -1), t || n;
			}
			function d(t) {
				for (var n = 0, r = 0; r < t.length; r++) {
					var i = t[r];
					if (u(i)) n++;
					else {
						if (!i.file || i.file === "<anonymous>") {
							var a = t[r + 1];
							if (a && u(a)) {
								n++;
								continue;
							}
						}
						break;
					}
				}
				return n || e.DEFAULT_BACKTRACE_SHIFT;
			}
			function f(e) {
				return e.reportData !== !0 && !!(e.environment && (e.developmentEnvironments ?? []).includes(e.environment));
			}
			function p(e) {
				if (typeof e != "object" || !e) return {};
				var t = {};
				for (var n in e) t[n] = e[n];
				return t;
			}
			function h(e) {
				return e instanceof Error || Object.prototype.toString.call(e) === "[object Error]";
			}
			function g(e, t, n) {
				if (e && t && n && t in e) try {
					for (var r = e[t]; r && r.__hb_original;) r = r.__hb_original;
					e[t] = n(r), e[t].__hb_original = r;
				} catch {}
			}
			e.merge = c, e.mergeNotice = function(e, t) {
				var n = c(e, t);
				return e.context && t.context && (n.context = c(e.context, t.context)), n;
			}, e.objectIsEmpty = function(e) {
				for (var t in e) if (Object.prototype.hasOwnProperty.call(e, t)) return !1;
				return !0;
			}, e.objectIsExtensible = function(e) {
				return typeof Object.isExtensible != "function" || Object.isExtensible(e);
			}, e.makeBacktrace = l, e.DEFAULT_BACKTRACE_SHIFT = 3, e.calculateBacktraceShift = d, e.getCauses = function(e, t) {
				if (e.cause) {
					for (var n = [], r = e; n.length < 3 && (r = r.cause);) n.push({
						class: r.name,
						message: r.message,
						backtrace: typeof r.stack == "string" ? l(r.stack, !1, t) : null
					});
					return n;
				}
				return [];
			}, e.getSourceForBacktrace = function(e, t) {
				return a(this, void 0, void 0, function() {
					var n, r, i, a;
					return o(this, function(o) {
						switch (o.label) {
							case 0:
								if (n = [], !t || !e || !e.length) return [2, n];
								r = 0, o.label = 1;
							case 1: return e.length ? (i = e.splice(0)[r], [4, t(i.file)]) : [3, 3];
							case 2: return a = o.sent(), n[r] = A(a, i.number, i.column, 2), r++, [3, 1];
							case 3: return [2, n];
						}
					});
				});
			}, e.runBeforeNotifyHandlers = function(e, t) {
				for (var n = [], r = !0, i = 0, a = t.length; i < a; i++) {
					var o = (0, t[i])(e);
					o === !1 && (r = !1), n.push(o);
				}
				return {
					results: n,
					result: r
				};
			}, e.runBeforeEventHandlers = function(e, t, n) {
				return a(this, void 0, void 0, function() {
					var r, i, a, s;
					return o(this, function(o) {
						switch (o.label) {
							case 0: r = 0, i = t.length, o.label = 1;
							case 1:
								if (!(r < i)) return [3, 7];
								a = void 0, o.label = 2;
							case 2: return o.trys.push([
								2,
								4,
								,
								5
							]), [4, t[r](e)];
							case 3: return a = o.sent(), [3, 5];
							case 4: return s = o.sent(), n?.error("beforeEvent handler threw; continuing", s), [3, 6];
							case 5:
								if (a === !1) return [2, !1];
								o.label = 6;
							case 6: return r++, [3, 1];
							case 7: return [2, !0];
						}
					});
				});
			}, e.runBeforeBreadcrumbHandlers = function(e, t, n) {
				for (var r = 0, i = t.length; r < i; r++) {
					var a = void 0;
					try {
						a = t[r](e);
					} catch (e) {
						n?.error("beforeBreadcrumb handler threw; continuing", e);
						continue;
					}
					if (a === !1) return !1;
				}
				return !0;
			}, e.isDevelopmentMode = f, e.reportingDisabledReason = function(e) {
				return e.reportData === !1 ? "reportData is false" : f(e) ? `development mode (environment: ${e.environment})` : null;
			}, e.resolveInsights = function(e) {
				var t = e.insights;
				return !t || t.enabled !== !0 ? {
					console: !1,
					http: !1
				} : {
					console: t.console ?? !1,
					http: t.http ?? !1
				};
			}, e.shouldSampleEvent = function(e, t) {
				var n, r = e._hb, i = r && Number.isFinite(r.sampleRate) ? r.sampleRate : void 0, a = i === void 0 ? t : i, o = (n = Number.isFinite(a) ? a : 100) < 0 ? 0 : n > 100 ? 100 : n;
				if (o <= 0) return !1;
				if (o >= 100) return !0;
				var s = e.request_id;
				return typeof s == "string" && s.length > 0 ? function(e) {
					for (var t = 0x811c9dc5, n = 0, r = e.length; n < r; n++) t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
					return t >>> 0;
				}(s) % 100 < o : Math.random() * 100 < o;
			}, e.runAfterNotifyHandlers = function(e, t, n) {
				e && e.afterNotify && e.afterNotify(n, e);
				for (var r = 0, i = t.length; r < i; r++) t[r](n, e);
				return !0;
			}, e.shallowClone = p, e.sanitize = function(e, t) {
				t === void 0 && (t = 8);
				var n = [];
				function r(e, a, o, s) {
					if (a === void 0 && (a = 0), o === void 0 && (o = ""), s === void 0 && (s = !1), a >= t) return "[DEPTH]";
					if (!function(e) {
						var t = typeof e;
						return /function/.test(t) ? e.name === "toJSON" : !(/symbol/.test(t) || e === null || typeof e == "object" && e.hasOwnProperty === void 0);
					}(e)) return Object.prototype.toString.call(e);
					if (typeof e == "bigint") return e.toString();
					if (!s && typeof e == "object" && typeof e.toJSON == "function") {
						var c = e.toJSON(o);
						return c == null ? c : r(c, a, o, !0);
					}
					if (function(e) {
						if (!e || typeof e != "object") return !1;
						for (var t = 0; t < n.length; t++) if (n[t] === e) return !0;
						return n.push(e), !1;
					}(e)) return "[RECURSION]";
					if (Array.isArray(e)) return e.map(function(e, t) {
						return i(e, a + 1, String(t));
					});
					if (typeof e == "object") {
						var l = {};
						for (var u in e) {
							var d = e[u];
							s && u === "toJSON" && typeof d == "function" || Object.prototype.hasOwnProperty.call(e, u) && u != null && d != null && (l[u] = i(d, a + 1, u));
						}
						return l;
					}
					return e;
				}
				function i(e, t, n) {
					t === void 0 && (t = 0), n === void 0 && (n = "");
					try {
						return r(e, t, n);
					} catch (e) {
						return `[ERROR] ${e}`;
					}
				}
				return i(e);
			}, e.logger = function(e) {
				var t = function(t) {
					return function() {
						var n, r = [...arguments];
						if (t === "debug") {
							if (!e.config.debug) return;
							t = "log";
						}
						r.unshift("[Honeybadger]"), (n = e.config.logger)[t].apply(n, r);
					};
				};
				return {
					log: t("log"),
					info: t("info"),
					debug: t("debug"),
					warn: t("warn"),
					error: t("error")
				};
			}, e.makeNotice = function(e) {
				var t;
				if (!e) t = {};
				else if (h(e)) {
					var n = e;
					t = c(e, {
						name: n.name,
						message: n.message,
						stack: n.stack,
						cause: n.cause,
						originalError: n
					});
				} else t = typeof e == "object" ? p(e) : { message: String(e) };
				return t;
			}, e.isErrorObject = h, e.instrument = g;
			var _ = !1, v = [];
			function b(e, t) {
				if (!S("Object", e)) return;
				S("Array", t) || (t = []);
				var n = [];
				function r(e) {
					var i, a;
					if (S("Object", e) || S("Array", e)) {
						if (n.indexOf(e) !== -1) return "[CIRCULAR DATA STRUCTURE]";
						n.push(e);
					}
					if (S("Object", e)) {
						for (i in a = {}, e) x(i, t) ? a[i] = "[FILTERED]" : a[i] = r(e[i]);
						return a;
					}
					return S("Array", e) ? e.map(function(e) {
						return r(e);
					}) : S("Function", e) ? "[FUNC]" : e;
				}
				return r(e);
			}
			function x(e, t) {
				for (var n = 0; n < t.length; n++) if (e.toLowerCase().indexOf(t[n].toLowerCase()) !== -1) return !0;
				return !1;
			}
			function S(e, t) {
				var n = Object.prototype.toString.call(t).slice(8, -1);
				return t != null && n === e;
			}
			function C(e, t) {
				if (!t || typeof e != "string") return e;
				var n = e.split(/\?/, 2)[1];
				if (!n) return e;
				var r = e;
				return n.split(/[&]\s?/).forEach(function(e) {
					var n = e.split("=", 2), i = n[0], a = n[1];
					x(i, t) && (r = r.replace(`${i}=${a}`, `${i}=[FILTERED]`));
				}), r;
			}
			e.uninstrumentedLogger = function(e) {
				var t = function(e) {
					return console[e]?.__hb_original ?? console[e];
				}, n = function(e) {
					return function() {
						var n = [...arguments];
						return t(e).apply(void 0, n);
					};
				};
				return {
					log: n("log"),
					info: n("info"),
					debug: function() {
						var n = [...arguments];
						if (e.debug) return t("debug").apply(void 0, n);
					},
					warn: n("warn"),
					error: n("error")
				};
			}, e.instrumentConsole = function(e, t) {
				e && e.console && t && (v.push(t), _ || (_ = !0, [
					"debug",
					"info",
					"warn",
					"error",
					"log"
				].forEach(function(t) {
					g(e.console, t, function(n) {
						return function() {
							var r = Array.prototype.slice.call(arguments);
							v.forEach(function(e) {
								try {
									e(t, r);
								} catch {}
							}), typeof n == "function" && Function.prototype.apply.call(n, e.console, arguments);
						};
					});
				})));
			}, e.endpoint = function(e, t) {
				var n = e.trim().replace(/\/$/, "");
				return t = t.trim().replace(/(^\/|\/$)/g, ""), `${n}/${t}`;
			}, e.generateStackTrace = function() {
				try {
					throw Error("");
				} catch (e) {
					if (e.stack) return e.stack;
				}
				for (var e = [], t = arguments.callee; t && e.length < 10;) {
					/function(?:\s+([\w$]+))+\s*\(/.test(t.toString()) ? e.push(RegExp.$1 || "<anonymous>") : e.push("<anonymous>");
					try {
						t = t.caller;
					} catch {
						break;
					}
				}
				return e.join("\n");
			}, e.filter = b, e.filterUrl = C;
			var w = [
				"url",
				"from",
				"to",
				"href"
			];
			function T(e, t) {
				if (S("Array", e)) return e.map(function(e) {
					return T(e, t);
				});
				if (!S("Object", e)) return e;
				var n = {}, r = e;
				return Object.keys(r).forEach(function(e) {
					var i = r[e], a = w.includes(e.toLowerCase()) && typeof i == "string" ? C(i, t) : T(i, t);
					Object.defineProperty(n, e, {
						value: a,
						enumerable: !0,
						writable: !0,
						configurable: !0
					});
				}), n;
			}
			e.filterBreadcrumbs = function(e, n) {
				return S("Array", e) ? e.map(function(e) {
					if (!S("Object", e?.metadata)) return e;
					var r = T(b(e.metadata, n), n);
					return t(t({}, e), { metadata: r });
				}) : [];
			}, e.formatCGIData = function(e, t) {
				t === void 0 && (t = "");
				var n = {};
				return Object.keys(e).forEach(function(r) {
					var i = t + r.replace(/\W/g, "_").toUpperCase();
					n[i] = e[r];
				}), n;
			}, e.clone = function(e) {
				var t = [];
				return JSON.parse(JSON.stringify(e, function(e, n) {
					if (typeof n != "object" || !n) return n;
					for (; t.length > 0 && t[t.length - 1] !== this;) t.pop();
					return t.indexOf(n) === -1 ? (t.push(n), n) : "[RECURSION]";
				}));
			};
			var E = 1e4, D = 1e4, O = 2e5;
			function k(e) {
				var t = {};
				return t[e] = "SOURCE_SIZE_TOO_LARGE", t;
			}
			function A(e, t, n, r) {
				if (r === void 0 && (r = 2), !e) return null;
				if (n && n > E || e.length > O) return k(t);
				var i = e.split("\n");
				i.unshift("");
				var a = i[t];
				if (a && a.length > D) return k(t);
				for (var o = t - r, s = t + r, c = {}, l = o; l <= s; l++) {
					var u = i[l];
					typeof u == "string" && (c[l] = u);
				}
				return c;
			}
			e.isBrowserConfig = function(e) {
				return e.async !== void 0;
			}, e.globalThisOrWindow = function() {
				return typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : window;
			};
			var j = {};
			e.logDeprecatedMethod = function(e, t, n, r) {
				r === void 0 && (r = 100);
				var i = `${t}-${n}`;
				if (j[i] === void 0 && (j[i] = 0), j[i] % r !== 0) j[i]++;
				else {
					var a = `Deprecation warning: ${t} has been deprecated; please use ${n} instead.`;
					e.warn(a), j[i]++;
				}
			};
		})(a), Object.defineProperty(i, "__esModule", { value: !0 });
		var h = a;
		i.default = function(e) {
			return e === void 0 && (e = (0, h.globalThisOrWindow)()), {
				shouldReloadOnConfigure: !1,
				load: function(t) {
					function n() {
						return (0, h.resolveInsights)(t.config).console;
					}
					n() && (0, h.instrumentConsole)(e, function(e, r) {
						if (n() && r.length !== 0) {
							var i = { severity: e };
							typeof r[0] == "string" ? (i.message = r[0], i.args = r.slice(1)) : i.args = r, t.event("log", i);
						}
					});
				}
			};
		};
		var g = {}, _ = {};
		Object.defineProperty(_, "__esModule", { value: !0 }), _.GlobalStore = void 0;
		var v = a;
		_.GlobalStore = function() {
			function e(e, t) {
				this.contents = e, this.breadcrumbsLimit = t;
			}
			return e.create = function(t, n) {
				return new e(t, n);
			}, e.prototype.available = function() {
				return !0;
			}, e.prototype.getContents = function(e) {
				var t = e ? this.contents[e] : this.contents;
				return (0, v.clone)(t);
			}, e.prototype.setContext = function(e) {
				this.contents.context = (0, v.merge)(this.contents.context, e || {});
			}, e.prototype.setEventContext = function(e) {
				this.contents.eventContext = (0, v.merge)(this.contents.eventContext, e || {});
			}, e.prototype.clearEventContext = function() {
				this.contents.eventContext = {};
			}, e.prototype.addBreadcrumb = function(e) {
				this.contents.breadcrumbs.length == this.breadcrumbsLimit && this.contents.breadcrumbs.shift(), this.contents.breadcrumbs.push(e);
			}, e.prototype.clear = function() {
				this.contents.context = {}, this.contents.eventContext = {}, this.contents.breadcrumbs = [];
			}, e.prototype.run = function(e) {
				return e();
			}, e;
		}();
		var n = {};
		class r {
			static parse(e) {
				return e.trim().split("\n").map((e) => JSON.parse(e));
			}
			static stringify(e) {
				return e.map((e) => JSON.stringify(e)).join("\n");
			}
		}
		var x = /*@__PURE__*/ e(/*#__PURE__*/ Object.freeze({
			__proto__: null,
			NdJson: r
		})), S = {};
		Object.defineProperty(S, "__esModule", { value: !0 }), S.BREADCRUMBS_SELECTOR_ATTRIBUTES = S.CONFIG = void 0, S.CONFIG = {
			apiKey: null,
			endpoint: "https://api.honeybadger.io",
			appEndpoint: "https://app.honeybadger.io",
			environment: null,
			hostname: null,
			projectRoot: null,
			component: null,
			action: null,
			revision: null,
			reportData: null,
			breadcrumbsEnabled: !0,
			eventsEnabled: !1,
			insights: {
				enabled: !1,
				console: !1,
				http: !1
			},
			events: {
				dispatchIntervalSeconds: 10,
				bulkThreshold: 500,
				sampleRatePercentage: 100
			},
			maxBreadcrumbs: 40,
			maxObjectDepth: 8,
			logger: console,
			developmentEnvironments: [
				"dev",
				"development",
				"test"
			],
			debug: !1,
			tags: null,
			enableUncaught: !0,
			enableUnhandledRejection: !0,
			afterUncaught: function() {
				return !0;
			},
			filters: ["creditcard", "password"],
			__plugins: []
		}, S.BREADCRUMBS_SELECTOR_ATTRIBUTES = ["data-hb-name"];
		var C = y && y.__assign || function() {
			return (C = Object.assign || function(e) {
				for (var t, n = 1, r = arguments.length; n < r; n++) for (var i in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
				return e;
			}).apply(this, arguments);
		}, w = y && y.__awaiter || function(e, t, n, r) {
			return new (n ||= Promise)(function(i, a) {
				function o(e) {
					try {
						c(r.next(e));
					} catch (e) {
						a(e);
					}
				}
				function s(e) {
					try {
						c(r.throw(e));
					} catch (e) {
						a(e);
					}
				}
				function c(e) {
					e.done ? i(e.value) : function(e) {
						return e instanceof n ? e : new n(function(t) {
							t(e);
						});
					}(e.value).then(o, s);
				}
				c((r = r.apply(e, t || [])).next());
			});
		}, T = y && y.__generator || function(e, t) {
			var n = {
				label: 0,
				sent: function() {
					if (a[0] & 1) throw a[1];
					return a[1];
				},
				trys: [],
				ops: []
			}, r, i, a, o = {
				next: s(0),
				throw: s(1),
				return: s(2)
			};
			return typeof Symbol == "function" && (o[Symbol.iterator] = function() {
				return this;
			}), o;
			function s(s) {
				return function(c) {
					return function(s) {
						if (r) throw TypeError("Generator is already executing.");
						for (; o && (o = 0, s[0] && (n = 0)), n;) try {
							if (r = 1, i && (a = s[0] & 2 ? i.return : s[0] ? i.throw || ((a = i.return) && a.call(i), 0) : i.next) && !(a = a.call(i, s[1])).done) return a;
							switch (i = 0, a && (s = [s[0] & 2, a.value]), s[0]) {
								case 0:
								case 1:
									a = s;
									break;
								case 4: return n.label++, {
									value: s[1],
									done: !1
								};
								case 5:
									n.label++, i = s[1], s = [0];
									continue;
								case 7:
									s = n.ops.pop(), n.trys.pop();
									continue;
								default:
									if (a = n.trys, !(a = a.length > 0 && a[a.length - 1]) && (s[0] === 6 || s[0] === 2)) {
										n = 0;
										continue;
									}
									if (s[0] === 3 && (!a || s[1] > a[0] && s[1] < a[3])) {
										n.label = s[1];
										break;
									}
									if (s[0] === 6 && n.label < a[1]) {
										n.label = a[1], a = s;
										break;
									}
									if (a && n.label < a[2]) {
										n.label = a[2], n.ops.push(s);
										break;
									}
									a[2] && n.ops.pop(), n.trys.pop();
									continue;
							}
							s = t.call(e, n);
						} catch (e) {
							s = [6, e], i = 0;
						} finally {
							r = a = 0;
						}
						if (s[0] & 5) throw s[1];
						return {
							value: s[0] ? s[1] : void 0,
							done: !0
						};
					}([s, c]);
				};
			}
		};
		Object.defineProperty(n, "__esModule", { value: !0 }), n.ThrottledEventsWorker = void 0;
		var E = x, D = a, O = S;
		n.ThrottledEventsWorker = function() {
			function e(e, t) {
				this.config = e, this.transport = t, this.queue = [], this.cooldownTimer = null, this.cooldownUntil = 0, this.inFlight = null, this.config = C(C({}, O.CONFIG), e), this.logger = (0, D.uninstrumentedLogger)(this.config);
			}
			return e.prototype.configure = function(e) {
				for (var t in e) this.config[t] = e[t];
			}, e.prototype.log = function(e) {
				if (this.queue.push(e), !this.inFlight) {
					if (this.queue.length >= this.bulkThreshold()) this.clearCooldownTimer(), this.processQueue();
					else if (!this.cooldownTimer) {
						var t = this.cooldownRemainingMs();
						t > 0 ? this.scheduleCooldownTimer(t) : this.processQueue();
					}
				}
			}, e.prototype.flushAsync = function() {
				var e = this;
				this.logger.debug("[Honeybadger] Flushing events"), this.clearCooldownTimer();
				var t = (this.inFlight ?? Promise.resolve()).then(function() {
					return e.drainAll();
				});
				this.inFlight = t;
				var n = function() {
					e.inFlight === t && (e.inFlight = null);
				};
				return t.then(n, n), t;
			}, e.prototype.drainAll = function() {
				return w(this, void 0, void 0, function() {
					return T(this, function(e) {
						switch (e.label) {
							case 0: return this.queue.length > 0 ? [4, this.send()] : [3, 2];
							case 1: return e.sent(), [3, 0];
							case 2: return [2];
						}
					});
				});
			}, e.prototype.processQueue = function() {
				var e = this;
				if (!(this.queue.length === 0 || this.inFlight)) {
					var t = this.send().catch(function(t) {
						e.logger.error("[Honeybadger] Error making HTTP request:", t);
					}).then(function() {
						e.inFlight === t && (e.inFlight = null, e.scheduleNextDispatch());
					});
					this.inFlight = t;
				}
			}, e.prototype.scheduleNextDispatch = function() {
				var e = this.dispatchIntervalMs();
				this.cooldownUntil = Date.now() + e, this.queue.length >= this.bulkThreshold() ? this.processQueue() : this.queue.length > 0 && this.scheduleCooldownTimer(e);
			}, e.prototype.cooldownRemainingMs = function() {
				return this.cooldownUntil ? Math.max(0, this.cooldownUntil - Date.now()) : 0;
			}, e.prototype.scheduleCooldownTimer = function(e) {
				var t = this;
				this.cooldownTimer = setTimeout(function() {
					t.cooldownTimer = null, t.processQueue();
				}, e), typeof this.cooldownTimer == "object" && this.cooldownTimer !== null && typeof this.cooldownTimer.unref == "function" && this.cooldownTimer.unref();
			}, e.prototype.clearCooldownTimer = function() {
				this.cooldownTimer &&= (clearTimeout(this.cooldownTimer), null);
			}, e.prototype.send = function() {
				return w(this, void 0, void 0, function() {
					var e, t, n;
					return T(this, function(r) {
						return this.queue.length === 0 ? [2] : (e = (0, D.reportingDisabledReason)(this.config) ?? (this.config.apiKey ? null : "no API key has been configured")) ? (this.logger.debug(`[Honeybadger] Dropping ${this.queue.length} queued event(s): ${e}`), this.queue.length = 0, [2]) : (t = this.queue.splice(0, this.bulkThreshold()), n = E.NdJson.stringify(t), [2, this.makeHttpRequest(n)]);
					});
				});
			}, e.prototype.bulkThreshold = function() {
				var e = this.config.events?.bulkThreshold;
				return typeof e == "number" && e > 0 ? e : O.CONFIG.events.bulkThreshold;
			}, e.prototype.dispatchIntervalMs = function() {
				var e = this.config.events?.dispatchIntervalSeconds;
				return (typeof e == "number" && e >= 0 ? e : O.CONFIG.events.dispatchIntervalSeconds) * 1e3;
			}, e.prototype.makeHttpRequest = function(e) {
				return w(this, void 0, void 0, function() {
					var t = this;
					return T(this, function(n) {
						return [2, this.transport.send({
							headers: {
								"X-API-Key": this.config.apiKey,
								"Content-Type": "application/json"
							},
							method: "POST",
							endpoint: (0, D.endpoint)(this.config.endpoint, "/v1/events"),
							maxObjectDepth: this.config.maxObjectDepth,
							logger: this.logger
						}, e).then(function(e) {
							[200, 201].includes(e.statusCode) ? t.logger.debug("[Honeybadger] Events sent successfully") : t.logger.debug(`[Honeybadger] Events failed[${e.statusCode}]: ${e.body}`);
						}).catch(function(e) {
							t.logger.error(`[Honeybadger] Error sending events: ${e.message}`);
						})];
					});
				});
			}, e;
		}();
		var k = y && y.__assign || function() {
			return (k = Object.assign || function(e) {
				for (var t, n = 1, r = arguments.length; n < r; n++) for (var i in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
				return e;
			}).apply(this, arguments);
		}, A = y && y.__awaiter || function(e, t, n, r) {
			return new (n ||= Promise)(function(i, a) {
				function o(e) {
					try {
						c(r.next(e));
					} catch (e) {
						a(e);
					}
				}
				function s(e) {
					try {
						c(r.throw(e));
					} catch (e) {
						a(e);
					}
				}
				function c(e) {
					e.done ? i(e.value) : function(e) {
						return e instanceof n ? e : new n(function(t) {
							t(e);
						});
					}(e.value).then(o, s);
				}
				c((r = r.apply(e, t || [])).next());
			});
		}, j = y && y.__generator || function(e, t) {
			var n = {
				label: 0,
				sent: function() {
					if (a[0] & 1) throw a[1];
					return a[1];
				},
				trys: [],
				ops: []
			}, r, i, a, o = {
				next: s(0),
				throw: s(1),
				return: s(2)
			};
			return typeof Symbol == "function" && (o[Symbol.iterator] = function() {
				return this;
			}), o;
			function s(s) {
				return function(c) {
					return function(s) {
						if (r) throw TypeError("Generator is already executing.");
						for (; o && (o = 0, s[0] && (n = 0)), n;) try {
							if (r = 1, i && (a = s[0] & 2 ? i.return : s[0] ? i.throw || ((a = i.return) && a.call(i), 0) : i.next) && !(a = a.call(i, s[1])).done) return a;
							switch (i = 0, a && (s = [s[0] & 2, a.value]), s[0]) {
								case 0:
								case 1:
									a = s;
									break;
								case 4: return n.label++, {
									value: s[1],
									done: !1
								};
								case 5:
									n.label++, i = s[1], s = [0];
									continue;
								case 7:
									s = n.ops.pop(), n.trys.pop();
									continue;
								default:
									if (a = n.trys, !(a = a.length > 0 && a[a.length - 1]) && (s[0] === 6 || s[0] === 2)) {
										n = 0;
										continue;
									}
									if (s[0] === 3 && (!a || s[1] > a[0] && s[1] < a[3])) {
										n.label = s[1];
										break;
									}
									if (s[0] === 6 && n.label < a[1]) {
										n.label = a[1], a = s;
										break;
									}
									if (a && n.label < a[2]) {
										n.label = a[2], n.ops.push(s);
										break;
									}
									a[2] && n.ops.pop(), n.trys.pop();
									continue;
							}
							s = t.call(e, n);
						} catch (e) {
							s = [6, e], i = 0;
						} finally {
							r = a = 0;
						}
						if (s[0] & 5) throw s[1];
						return {
							value: s[0] ? s[1] : void 0,
							done: !0
						};
					}([s, c]);
				};
			}
		};
		Object.defineProperty(g, "__esModule", { value: !0 }), g.Client = void 0;
		var M = a, ee = _, te = n, ne = S, re = /,|\s+/, ie = /\S/;
		g.Client = function() {
			function e(e, t) {
				e === void 0 && (e = {}), this.__pluginsLoaded = !1, this.__store = null, this.__beforeNotifyHandlers = [], this.__beforeEventHandlers = [], this.__beforeBreadcrumbHandlers = [], this.__runningBeforeBreadcrumbHandlers = !1, this.__afterNotifyHandlers = [], this.__pendingEvents = /* @__PURE__ */ new Set(), this.__notifier = {
					name: "@honeybadger-io/core",
					url: "https://github.com/honeybadger-io/honeybadger-js/tree/master/packages/core",
					version: "6.17.4"
				}, this.config = k(k({}, ne.CONFIG), e), this.__initStore(), this.__transport = t, this.__eventsWorker = new te.ThrottledEventsWorker(this.config, this.__transport), this.logger = (0, M.logger)(this), this.__uninstrumentedLogger = (0, M.uninstrumentedLogger)(this.config), this.__applyEventsEnabledShim(e);
			}
			return e.prototype.getVersion = function() {
				return this.__notifier.version;
			}, e.prototype.getNotifier = function() {
				return this.__notifier;
			}, e.prototype.setNotifier = function(e) {
				this.__notifier = e;
			}, e.prototype.configure = function(e) {
				for (var t in e === void 0 && (e = {}), e) this.config[t] = e[t];
				return this.__applyEventsEnabledShim(e), this.__eventsWorker.configure(this.config), this.loadPlugins(), this;
			}, e.prototype.__applyEventsEnabledShim = function(e) {
				e.eventsEnabled === !0 && (this.logger.warn("Deprecation warning: `eventsEnabled` has been deprecated; please use `insights.enabled` and `insights.console` instead."), this.config.insights = k(k(k({}, this.config.insights ?? {}), {
					enabled: !0,
					console: !0
				}), e.insights));
			}, e.prototype.loadPlugins = function() {
				var e = this;
				(this.__pluginsLoaded ? this.config.__plugins.filter(function(e) {
					return e.shouldReloadOnConfigure;
				}) : this.config.__plugins).forEach(function(t) {
					return t.load(e);
				}), this.__pluginsLoaded = !0;
			}, e.prototype.__initStore = function() {
				this.__store = new ee.GlobalStore({
					context: {},
					eventContext: {},
					breadcrumbs: []
				}, this.config.maxBreadcrumbs);
			}, e.prototype.beforeNotify = function(e) {
				return this.__beforeNotifyHandlers.push(e), this;
			}, e.prototype.beforeEvent = function(e) {
				return this.__beforeEventHandlers.push(e), this;
			}, e.prototype.beforeBreadcrumb = function(e) {
				return this.__beforeBreadcrumbHandlers.push(e), this;
			}, e.prototype.afterNotify = function(e) {
				return this.__afterNotifyHandlers.push(e), this;
			}, e.prototype.setContext = function(e) {
				return typeof e == "object" && e && this.__store.setContext(e), this;
			}, e.prototype.setEventContext = function(e) {
				return typeof e == "object" && e && this.__store.setEventContext(e), this;
			}, e.prototype.clearEventContext = function() {
				return this.__store.clearEventContext(), this;
			}, e.prototype.resetContext = function(e) {
				return this.logger.warn("Deprecation warning: `Honeybadger.resetContext()` has been deprecated; please use `Honeybadger.clear()` instead."), this.__store.clear(), typeof e == "object" && e && this.__store.setContext(e), this;
			}, e.prototype.clear = function() {
				return this.__store.clear(), this;
			}, e.prototype.notify = function(e, t, n) {
				var r = this;
				t === void 0 && (t = void 0), n === void 0 && (n = void 0);
				try {
					var i = this.makeNotice(e, t, n), a = i && i.backtrace ? i.backtrace.map(function(e) {
						return (0, M.shallowClone)(e);
					}) : null, o = this.__runPreconditions(i);
					return o instanceof Error ? ((0, M.runAfterNotifyHandlers)(i, this.__afterNotifyHandlers, o), !1) : (o instanceof Promise ? o.then(function(e) {
						return e instanceof Error ? ((0, M.runAfterNotifyHandlers)(i, r.__afterNotifyHandlers, e), !1) : r.__send(i, a);
					}).catch(function(e) {
						r.__logReportingFailure(e), (0, M.runAfterNotifyHandlers)(i, r.__afterNotifyHandlers, e instanceof Error ? e : Error(String(e)));
					}) : this.__send(i, a).catch(function(e) {}), !0);
				} catch (e) {
					return this.__logReportingFailure(e), !1;
				}
			}, e.prototype.__logReportingFailure = function(e) {
				try {
					this.logger.error("Error report failed: an internal error occurred while reporting", e);
				} catch {}
			}, e.prototype.notifyAsync = function(e, t, n) {
				var r = this;
				return t === void 0 && (t = void 0), n === void 0 && (n = void 0), new Promise(function(i, a) {
					(function(e) {
						var t = e.afterNotify;
						e.afterNotify = function(e) {
							try {
								t?.call(r, e);
							} finally {
								e ? a(e) : i();
							}
						};
					})(e.afterNotify ? e : t && t.afterNotify ? t : n && n.afterNotify ? n : t && typeof t == "object" ? t : n || (t = {})), r.notify(e, t, n) || a(/* @__PURE__ */ Error("Error report failed: see logs for details"));
				});
			}, e.prototype.makeNotice = function(e, t, n) {
				t === void 0 && (t = void 0), n === void 0 && (n = void 0);
				var r = (0, M.makeNotice)(e);
				if (t && typeof t != "object" && (t = { name: String(t) }), t && (r = (0, M.mergeNotice)(r, t)), typeof n == "object" && n && (r = (0, M.mergeNotice)(r, n)), (0, M.objectIsEmpty)(r)) return null;
				var i = this.__store.getContents("context"), a = this.__constructTags(r.tags), o = this.__constructTags(i.tags), s = this.__constructTags(this.config.tags), c = a.concat(o).concat(s), l = c.filter(function(e, t) {
					return c.indexOf(e) === t;
				});
				return r = (0, M.merge)(r, {
					name: r.name || "Error",
					context: (0, M.merge)(i, r.context),
					projectRoot: r.projectRoot || this.config.projectRoot,
					environment: r.environment || this.config.environment,
					component: r.component || this.config.component,
					action: r.action || this.config.action,
					revision: r.revision || this.config.revision,
					tags: l
				}), Array.isArray(r.backtrace) && r.backtrace.length || (typeof r.stack != "string" || !r.stack.trim() ? (r.stack = (0, M.generateStackTrace)(), r.backtrace = (0, M.makeBacktrace)(r.stack, !0, this.logger)) : r.backtrace = (0, M.makeBacktrace)(r.stack, !1, this.logger)), r;
			}, e.prototype.addBreadcrumb = function(e, t) {
				if (this.config.breadcrumbsEnabled) {
					t ||= {};
					var n = (0, M.shallowClone)(t.metadata), r = {
						category: t.category || "custom",
						message: e,
						metadata: n,
						timestamp: (/* @__PURE__ */ new Date()).toISOString()
					};
					if (!this.__runningBeforeBreadcrumbHandlers) {
						this.__runningBeforeBreadcrumbHandlers = !0;
						var i = void 0;
						try {
							i = (0, M.runBeforeBreadcrumbHandlers)(r, this.__beforeBreadcrumbHandlers, this.logger);
						} finally {
							this.__runningBeforeBreadcrumbHandlers = !1;
						}
						if (!i) return this;
					}
					return this.__store.addBreadcrumb(r), this;
				}
			}, e.prototype.logEvent = function(e) {
				(0, M.logDeprecatedMethod)(this.logger, "Honeybadger.logEvent", "Honeybadger.event"), this.event("log", e);
			}, e.prototype.event = function(e, t) {
				var n = this, r = (0, M.reportingDisabledReason)(this.config);
				if (r) this.__uninstrumentedLogger.debug(`[Honeybadger] skipping event: honeybadger.js is disabled (${r})`);
				else if (!this.config.apiKey) this.__uninstrumentedLogger.debug("[Honeybadger] skipping event: no API key has been configured");
				else {
					typeof e == "object" && (t = e, e = e.event_type ?? void 0);
					var i = this.__store.getContents("eventContext") || {}, a = k(k({
						event_type: e,
						ts: (/* @__PURE__ */ new Date()).toISOString()
					}, i), t), o = (0, M.runBeforeEventHandlers)(a, this.__beforeEventHandlers, this.logger).then(function(e) {
						if (!e) n.logger.debug("skipping event: beforeEvent handler returned false");
						else {
							var t = n.config.events?.sampleRatePercentage ?? 100;
							(0, M.shouldSampleEvent)(a, t) ? (delete a._hb, n.__eventsWorker.log(a)) : n.logger.debug("skipping event: dropped by sampleRatePercentage");
						}
					}).catch(function(e) {
						n.logger.error("beforeEvent handler chain failed; dropping event", e);
					}).finally(function() {
						n.__pendingEvents.delete(o);
					});
					this.__pendingEvents.add(o);
				}
			}, e.prototype.flushAsync = function() {
				return A(this, void 0, void 0, function() {
					return j(this, function(e) {
						switch (e.label) {
							case 0: return this.__pendingEvents.size > 0 ? [4, Promise.allSettled(Array.from(this.__pendingEvents))] : [3, 2];
							case 1: e.sent(), e.label = 2;
							case 2: return [2, this.__eventsWorker.flushAsync()];
						}
					});
				});
			}, e.prototype.__getBreadcrumbs = function() {
				return this.__store.getContents("breadcrumbs").slice();
			}, e.prototype.__getContext = function() {
				return this.__store.getContents("context");
			}, e.prototype.__developmentMode = function() {
				return (0, M.isDevelopmentMode)(this.config);
			}, e.prototype.__buildPayload = function(e) {
				var t = (0, M.filter)(e.headers, this.config.filters) || {}, n = (0, M.filter)(k(k({}, e.cgiData), (0, M.formatCGIData)(t, "HTTP_")), this.config.filters);
				return {
					notifier: this.__notifier,
					breadcrumbs: {
						enabled: !!this.config.breadcrumbsEnabled,
						trail: (0, M.filterBreadcrumbs)(e.__breadcrumbs || [], this.config.filters)
					},
					error: {
						class: e.name,
						message: e.message,
						backtrace: e.backtrace,
						fingerprint: e.fingerprint,
						tags: e.tags,
						causes: (0, M.getCauses)(e, this.logger)
					},
					request: {
						url: (0, M.filterUrl)(e.url, this.config.filters),
						component: e.component,
						action: e.action,
						context: e.context,
						cgi_data: n,
						params: (0, M.filter)(e.params, this.config.filters) || {},
						session: (0, M.filter)(e.session, this.config.filters) || {}
					},
					server: {
						project_root: e.projectRoot,
						environment_name: e.environment,
						revision: e.revision,
						hostname: this.config.hostname,
						time: (/* @__PURE__ */ new Date()).toUTCString()
					},
					details: e.details || {}
				};
			}, e.prototype.__constructTags = function(e) {
				return e ? e.toString().split(re).filter(function(e) {
					return ie.test(e);
				}) : [];
			}, e.prototype.__runPreconditions = function(e) {
				var t = this, n = null;
				e || (this.logger.debug("failed to build error report"), n = /* @__PURE__ */ Error("failed to build error report")), this.config.reportData === !1 && (this.logger.debug("skipping error report: honeybadger.js is disabled", e), n = /* @__PURE__ */ Error("honeybadger.js is disabled")), this.__developmentMode() && (this.logger.log("honeybadger.js is in development mode; the following error report will be sent in production.", e), n = /* @__PURE__ */ Error("honeybadger.js is in development mode")), this.config.apiKey || (this.logger.warn("could not send error report: no API key has been configured", e), n = /* @__PURE__ */ Error("missing API key"));
				var r = (0, M.runBeforeNotifyHandlers)(e, this.__beforeNotifyHandlers);
				return !n && !r.result && (this.logger.debug("skipping error report: one or more beforeNotify handlers returned false", e), n = /* @__PURE__ */ Error("beforeNotify handlers returned false")), r.results.length && r.results.some(function(e) {
					return e instanceof Promise;
				}) ? Promise.allSettled(r.results).then(function(r) {
					if (!n && r.some(function(e) {
						return e.status === "rejected" || e.value === !1;
					}) && (t.logger.debug("skipping error report: one or more beforeNotify handlers returned false", e), n = /* @__PURE__ */ Error("beforeNotify handlers (async) returned false")), n) return n;
				}) : n;
			}, e.prototype.__send = function(e, t) {
				var n = this;
				return this.config.breadcrumbsEnabled ? (this.addBreadcrumb("Honeybadger Notice", {
					category: "notice",
					metadata: {
						message: e.message,
						name: e.name,
						stack: e.stack
					}
				}), e.__breadcrumbs = this.__store.getContents("breadcrumbs")) : e.__breadcrumbs = [], (0, M.getSourceForBacktrace)(t, this.__getSourceFileHandler).then(function(t) {
					return A(n, void 0, void 0, function() {
						var n;
						return j(this, function(r) {
							return t.forEach(function(t, n) {
								e.backtrace[n].source = t;
							}), n = this.__buildPayload(e), [2, this.__transport.send({
								headers: {
									"X-API-Key": this.config.apiKey,
									"Content-Type": "application/json",
									Accept: "text/json, application/json"
								},
								method: "POST",
								endpoint: (0, M.endpoint)(this.config.endpoint, "/v1/notices/js"),
								maxObjectDepth: this.config.maxObjectDepth,
								logger: this.logger
							}, n)];
						});
					});
				}).then(function(t) {
					if (t.statusCode !== 201) return (0, M.runAfterNotifyHandlers)(e, n.__afterNotifyHandlers, /* @__PURE__ */ Error(`Bad HTTP response: ${t.statusCode}`)), n.logger.warn(`Error report failed: unknown response from server. code=${t.statusCode}`), !1;
					var r = JSON.parse(t.body).id;
					(0, M.runAfterNotifyHandlers)((0, M.merge)(e, { id: r }), n.__afterNotifyHandlers);
					var i = (0, M.endpoint)(n.config.appEndpoint, `notice/${r}`);
					return n.logger.info(`Error report sent ⚡ ${i}`), !0;
				}).catch(function(t) {
					return n.logger.error("Error report failed: an unknown error occurred.", `message=${t.message}`), (0, M.runAfterNotifyHandlers)(e, n.__afterNotifyHandlers, t), !1;
				});
			}, e;
		}();
		var N = {};
		Object.defineProperty(N, "__esModule", { value: !0 }), (function(e) {
			var t = y && y.__createBinding || (Object.create ? (function(e, t, n, r) {
				r === void 0 && (r = n);
				var i = Object.getOwnPropertyDescriptor(t, n);
				(!i || ("get" in i ? !t.__esModule : i.writable || i.configurable)) && (i = {
					enumerable: !0,
					get: function() {
						return t[n];
					}
				}), Object.defineProperty(e, r, i);
			}) : (function(e, t, n, r) {
				r === void 0 && (r = n), e[r] = t[n];
			})), n = y && y.__setModuleDefault || (Object.create ? (function(e, t) {
				Object.defineProperty(e, "default", {
					enumerable: !0,
					value: t
				});
			}) : function(e, t) {
				e.default = t;
			}), r = y && y.__exportStar || function(e, n) {
				for (var r in e) r !== "default" && !Object.prototype.hasOwnProperty.call(n, r) && t(n, e, r);
			}, o = y && y.__importStar || function(e) {
				if (e && e.__esModule) return e;
				var r = {};
				if (e != null) for (var i in e) i !== "default" && Object.prototype.hasOwnProperty.call(e, i) && t(r, e, i);
				return n(r, e), r;
			}, s = y && y.__importDefault || function(e) {
				return e && e.__esModule ? e : { default: e };
			};
			Object.defineProperty(e, "__esModule", { value: !0 }), e.Plugins = e.Defaults = e.Util = e.Types = e.Client = void 0;
			var c = s(i), l = g;
			Object.defineProperty(e, "Client", {
				enumerable: !0,
				get: function() {
					return l.Client;
				}
			}), r(_, e), e.Types = o(N), e.Util = o(a), e.Defaults = o(S), e.Plugins = {
				consoleEvents: c.default,
				events: c.default
			};
		})(b);
		var P = {};
		Object.defineProperty(P, "__esModule", { value: !0 }), P.preferCatch = P.encodeCookie = P.decodeCookie = P.localURLPathname = P.parseURL = P.nativeFetch = P.stringTextOfElement = P.stringSelectorOfElement = P.stringNameOfElement = void 0;
		var ae = b.Util.globalThisOrWindow, F = b.Defaults.BREADCRUMBS_SELECTOR_ATTRIBUTES;
		function I(e, t) {
			if (Array.isArray(t) && e && typeof e.getAttribute == "function") for (var n = 0, r = t; n < r.length; n++) {
				var i = r[n];
				if (typeof i == "string" && i.length !== 0) {
					var a = e.getAttribute(i);
					if (a && a.trim()) return B(a.trim().replace(/\s+/g, " "), 100);
				}
			}
		}
		function L(e, t) {
			if (t === void 0 && (t = F), !e || !e.tagName) return "";
			var n = e.tagName.toLowerCase();
			if (n === "html") return "";
			var r = I(e, t);
			if (r) return r;
			e.id && (n += `#${e.id}`);
			var i = e.getAttribute("class");
			i && i.split(/\s+/).forEach(function(e) {
				n += `.${e}`;
			}), [
				"alt",
				"name",
				"title",
				"type"
			].forEach(function(t) {
				var r = e.getAttribute(t);
				r && (n += `[${t}="${r}"]`);
			});
			var a = function(e) {
				try {
					var t = e.parentNode.childNodes, n = [];
					return Array.prototype.forEach.call(t, function(t) {
						t.tagName && t.tagName === e.tagName && n.push(t);
					}), n;
				} catch {
					return [];
				}
			}(e);
			return a.length > 1 && (n += `:nth-child(${Array.prototype.indexOf.call(a, e) + 1})`), n;
		}
		function R(e, t) {
			t === void 0 && (t = F);
			var n = L(e, t);
			if (n && I(e, t)) return n;
			if (e.parentNode && e.parentNode.tagName) {
				var r = R(e.parentNode, t);
				if (r.length > 0) return `${r} > ${n}`;
			}
			return n;
		}
		function oe(e) {
			return e.toString().indexOf("native") !== -1;
		}
		function z(e) {
			var t = e.match(/^(([^:/?#]+):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?$/) || {};
			return {
				protocol: t[2],
				host: t[4],
				pathname: t[5]
			};
		}
		function B(e, t) {
			return e.length > t && (e = e.substr(0, t) + "..."), e;
		}
		P.stringNameOfElement = L, P.stringSelectorOfElement = R, P.stringTextOfElement = function(e) {
			var t = e.textContent || e.innerText || "";
			return t || e.type !== "submit" && e.type !== "button" || (t = e.value), B(t.trim(), 300);
		}, P.nativeFetch = function() {
			var e = ae();
			if (!e.fetch) return !1;
			if (oe(e.fetch)) return !0;
			if (typeof document > "u") return !1;
			try {
				var t = document.createElement("iframe");
				t.style.display = "none", document.head.appendChild(t);
				var n = t.contentWindow.fetch && oe(t.contentWindow.fetch);
				return document.head.removeChild(t), n;
			} catch (e) {
				console && console.warn && console.warn("failed to detect native fetch via iframe: " + e);
			}
			return !1;
		}, P.parseURL = z, P.localURLPathname = function(e) {
			var t = z(e), n = z(document.URL);
			return !t.host || !t.protocol || t.protocol === n.protocol && t.host === n.host ? t.pathname : `${t.protocol}://${t.host}${t.pathname}`;
		}, P.decodeCookie = function(e) {
			var t = {};
			return e.split(/[;,]\s?/).forEach(function(e) {
				var n = e.split("=", 2), r = n[0];
				t[r] = n[1];
			}), t;
		}, P.encodeCookie = function(e) {
			if (typeof e == "object") {
				var t = [];
				for (var n in e) t.push(n + "=" + e[n]);
				return t.join(";");
			}
		}, P.preferCatch = (function() {
			var e = !0;
			if (typeof window > "u") return e;
			if (window.atob || (e = !1), window.ErrorEvent) try {
				new window.ErrorEvent("").colno === 0 && (e = !1);
			} catch {}
			return e;
		})();
		var V = {};
		Object.defineProperty(V, "__esModule", { value: !0 }), V.onError = V.ignoreNextOnError = void 0;
		var se = b.Util.instrument, ce = b.Util.makeNotice, le = b.Util.globalThisOrWindow, H = 0, U;
		V.ignoreNextOnError = function() {
			H += 1, clearTimeout(U), U = setTimeout(function() {
				H = 0;
			});
		}, V.onError = function(e) {
			return e === void 0 && (e = le()), { load: function(t) {
				se(e, "onerror", function(n) {
					var r = function(e, n, r, i, a) {
						if (t.logger.debug("window.onerror callback invoked", arguments), H > 0) t.logger.debug("Ignoring window.onerror (error likely reported earlier)", arguments), --H;
						else if (r === 0 && /Script error\.?/.test(e)) t.config.enableUncaught && t.logger.warn("Ignoring cross-domain script error: enable CORS to track these types of errors", arguments);
						else {
							var o = ce(a);
							o.name ||= "window.onerror", o.message ||= e, o.stack ||= [
								o.message,
								"\n    at ? (",
								n || "unknown",
								":",
								r || 0,
								":",
								i || 0,
								")"
							].join(""), t.addBreadcrumb(o.name === "window.onerror" || !o.name ? "window.onerror" : `window.onerror: ${o.name}`, {
								category: "error",
								metadata: {
									name: o.name,
									message: o.message,
									stack: o.stack
								}
							}), t.config.enableUncaught && t.notify(o);
						}
					};
					return function(t, i, a, o, s) {
						return r(t, i, a, o, s), typeof n == "function" && n.apply(e, arguments);
					};
				});
			} };
		};
		var W = {};
		Object.defineProperty(W, "__esModule", { value: !0 });
		var ue = b.Util.instrument, de = b.Util.makeNotice, et = b.Util.globalThisOrWindow;
		W.default = function(e) {
			return e === void 0 && (e = et()), { load: function(t) {
				t.config.enableUnhandledRejection && ue(e, "onunhandledrejection", function(e) {
					return function(n) {
						(function(e) {
							if (t.logger.debug("window.onunhandledrejection callback invoked", arguments), t.config.enableUnhandledRejection) {
								var n = e.reason;
								if (n instanceof Error) {
									var r = de(n);
									r.stack ||= `${n.message}
    at ? (unknown:0)`, r.message = `UnhandledPromiseRejectionWarning: ${n}`, t.addBreadcrumb(`window.onunhandledrejection: ${r.name}`, {
										category: "error",
										metadata: {
											name: r.name,
											message: r.message,
											stack: r.stack
										}
									}), t.notify(r);
								} else {
									var i;
									if (typeof n == "string") i = n;
									else try {
										i = JSON.stringify(n) ?? "Unspecified reason";
									} catch {
										var a = n != null && n.constructor ? n.constructor.name : null;
										i = a ? `[${a}]` : Object.prototype.toString.call(n);
									}
									t.notify({
										name: "window.onunhandledrejection",
										message: `UnhandledPromiseRejectionWarning: ${i}`
									});
								}
							}
						})(n), typeof e == "function" && e.apply(this, arguments);
					};
				});
			} };
		};
		var G = {};
		Object.defineProperty(G, "__esModule", { value: !0 });
		var K = P, q = b.Util.sanitize, J = b.Util.instrument, tt = b.Util.instrumentConsole, nt = b.Util.globalThisOrWindow;
		G.default = function(e) {
			return e === void 0 && (e = nt()), { load: function(t) {
				function n(e) {
					return t.config.breadcrumbsEnabled === !0 ? !0 : e ? t.config.breadcrumbsEnabled[e] === !0 : t.config.breadcrumbsEnabled !== !1;
				}
				n("console") && tt(e, function(e, n) {
					var r = Array.isArray(n) ? n.map(function(e) {
						try {
							return String(e);
						} catch {
							return "[unknown]";
						}
					}).join(" ") : "", i = {
						category: "log",
						metadata: {
							level: e,
							arguments: q(n, 3)
						}
					};
					t.addBreadcrumb(r, i);
				}), n("dom") && typeof e.addEventListener == "function" && e.addEventListener("click", function(e) {
					var n, r, i;
					try {
						var a = t.config.breadcrumbsSelectorAttributes;
						n = (0, K.stringNameOfElement)(e.target, a), r = (0, K.stringSelectorOfElement)(e.target, a), i = (0, K.stringTextOfElement)(e.target);
					} catch {
						n = "UI Click", i = r = "[unknown]";
					}
					n.length !== 0 && t.addBreadcrumb(n, {
						category: "ui.click",
						metadata: {
							selector: r,
							text: i,
							event: q(e, 3)
						}
					});
				}, !!e.location), n("network") && typeof XMLHttpRequest < "u" && (J(XMLHttpRequest.prototype, "open", function(e) {
					return function() {
						var t = this, n = arguments[1], r = typeof n == "string" ? n : String(n), i = typeof arguments[0] == "string" ? arguments[0].toUpperCase() : arguments[0], a = `${i} ${(0, K.localURLPathname)(r)}`;
						this.__hb_xhr = {
							type: "xhr",
							method: i,
							url: r,
							message: a
						}, typeof e == "function" && e.apply(t, arguments);
					};
				}), J(XMLHttpRequest.prototype, "send", function(e) {
					return function() {
						var n = this;
						function r() {
							if (n.readyState === 4) {
								var e = void 0;
								n.__hb_xhr && (n.__hb_xhr.status_code = n.status, e = n.__hb_xhr.message, delete n.__hb_xhr.message), t.addBreadcrumb(e || "XMLHttpRequest", {
									category: "request",
									metadata: n.__hb_xhr
								});
							}
						}
						"onreadystatechange" in n && typeof n.onreadystatechange == "function" ? J(n, "onreadystatechange", function(e) {
							return function() {
								r(), typeof e == "function" && e.apply(this, arguments);
							};
						}) : n.onreadystatechange = r, typeof e == "function" && e.apply(n, arguments);
					};
				})), n("network") && (0, K.nativeFetch)() && J(e, "fetch", function(n) {
					return function() {
						var r = arguments[0], i = "GET", a;
						typeof r == "string" ? a = r : "Request" in e && r instanceof Request ? (a = r.url, r.method && (i = r.method)) : a = String(r), arguments[1] && arguments[1].method && (i = arguments[1].method), typeof i == "string" && (i = i.toUpperCase());
						var o = `${i} ${typeof document > "u" ? a.split("?")[0] : (0, K.localURLPathname)(a)}`, s = {
							type: "fetch",
							method: i,
							url: a
						};
						return n.apply(this, arguments).then(function(e) {
							return s.status_code = e.status, t.addBreadcrumb(o, {
								category: "request",
								metadata: s
							}), e;
						}).catch(function(e) {
							throw t.addBreadcrumb("fetch error", {
								category: "error",
								metadata: s
							}), e;
						});
					};
				}), (function() {
					if (!n("navigation") || e.location == null) return;
					var r = e.location.href;
					function i(e, n) {
						r = n, t.addBreadcrumb("Page changed", {
							category: "navigation",
							metadata: {
								from: e,
								to: n
							}
						});
					}
					if (typeof addEventListener == "function" && addEventListener("popstate", function(t) {
						i(r, e.location.href);
					}), e.history === void 0) return;
					function a(e) {
						return function() {
							var t = arguments.length > 2 ? arguments[2] : void 0;
							return t && i(r, String(t)), e.apply(this, arguments);
						};
					}
					J(e.history, "pushState", a), J(e.history, "replaceState", a);
				})();
			} };
		};
		var Y = {};
		Object.defineProperty(Y, "__esModule", { value: !0 });
		var rt = b.Util.instrument, it = b.Util.globalThisOrWindow;
		Y.default = function(e) {
			return e === void 0 && (e = it()), { load: function(t) {
				(function() {
					function n(e) {
						return function(n) {
							return function(r, i) {
								if (typeof r == "function") {
									var a = Array.prototype.slice.call(arguments, 2);
									return r = t.__wrap(r, e), n(function() {
										r.apply(void 0, a);
									}, i);
								}
								return n(r, i);
							};
						};
					}
					rt(e, "setTimeout", n({ component: "setTimeout" })), rt(e, "setInterval", n({ component: "setInterval" }));
				})();
			} };
		};
		var X = {};
		Object.defineProperty(X, "__esModule", { value: !0 });
		var at = b.Util.instrument, ot = b.Util.globalThisOrWindow;
		X.default = function(e) {
			return e === void 0 && (e = ot()), { load: function(t) {
				(/* @__PURE__ */ "EventTarget.Window.Node.ApplicationCache.AudioTrackList.ChannelMergerNode.CryptoOperation.EventSource.FileReader.HTMLUnknownElement.IDBDatabase.IDBRequest.IDBTransaction.KeyOperation.MediaController.MessagePort.ModalWindow.Notification.SVGElementInstance.Screen.TextTrack.TextTrackCue.TextTrackList.WebSocket.WebSocketWorker.Worker.XMLHttpRequest.XMLHttpRequestEventTarget.XMLHttpRequestUpload".split(".")).forEach(function(n) {
					var r = e[n] && e[n].prototype;
					r && Object.prototype.hasOwnProperty.call(r, "addEventListener") && (at(r, "addEventListener", function(e) {
						var r = { component: `${n}.prototype.addEventListener` };
						return function(n, i, a, o) {
							try {
								i && i.handleEvent != null && (i.handleEvent = t.__wrap(i.handleEvent, r));
							} catch (e) {
								t.logger.error(e);
							}
							return e.call(this, n, t.__wrap(i, r), a, o);
						};
					}), at(r, "removeEventListener", function(e) {
						return function(n, r, i, a) {
							return e.call(this, n, r, i, a), e.call(this, n, t.__wrap(r), i, a);
						};
					}));
				});
			} };
		};
		var Z = {}, st = y && y.__awaiter || function(e, t, n, r) {
			return new (n ||= Promise)(function(i, a) {
				function o(e) {
					try {
						c(r.next(e));
					} catch (e) {
						a(e);
					}
				}
				function s(e) {
					try {
						c(r.throw(e));
					} catch (e) {
						a(e);
					}
				}
				function c(e) {
					e.done ? i(e.value) : function(e) {
						return e instanceof n ? e : new n(function(t) {
							t(e);
						});
					}(e.value).then(o, s);
				}
				c((r = r.apply(e, t || [])).next());
			});
		}, ct = y && y.__generator || function(e, t) {
			var n = {
				label: 0,
				sent: function() {
					if (a[0] & 1) throw a[1];
					return a[1];
				},
				trys: [],
				ops: []
			}, r, i, a, o = {
				next: s(0),
				throw: s(1),
				return: s(2)
			};
			return typeof Symbol == "function" && (o[Symbol.iterator] = function() {
				return this;
			}), o;
			function s(s) {
				return function(c) {
					return function(s) {
						if (r) throw TypeError("Generator is already executing.");
						for (; o && (o = 0, s[0] && (n = 0)), n;) try {
							if (r = 1, i && (a = s[0] & 2 ? i.return : s[0] ? i.throw || ((a = i.return) && a.call(i), 0) : i.next) && !(a = a.call(i, s[1])).done) return a;
							switch (i = 0, a && (s = [s[0] & 2, a.value]), s[0]) {
								case 0:
								case 1:
									a = s;
									break;
								case 4: return n.label++, {
									value: s[1],
									done: !1
								};
								case 5:
									n.label++, i = s[1], s = [0];
									continue;
								case 7:
									s = n.ops.pop(), n.trys.pop();
									continue;
								default:
									if (a = n.trys, !(a = a.length > 0 && a[a.length - 1]) && (s[0] === 6 || s[0] === 2)) {
										n = 0;
										continue;
									}
									if (s[0] === 3 && (!a || s[1] > a[0] && s[1] < a[3])) {
										n.label = s[1];
										break;
									}
									if (s[0] === 6 && n.label < a[1]) {
										n.label = a[1], a = s;
										break;
									}
									if (a && n.label < a[2]) {
										n.label = a[2], n.ops.push(s);
										break;
									}
									a[2] && n.ops.pop(), n.trys.pop();
									continue;
							}
							s = t.call(e, n);
						} catch (e) {
							s = [6, e], i = 0;
						} finally {
							r = a = 0;
						}
						if (s[0] & 5) throw s[1];
						return {
							value: s[0] ? s[1] : void 0,
							done: !0
						};
					}([s, c]);
				};
			}
		};
		Object.defineProperty(Z, "__esModule", { value: !0 }), Z.BrowserTransport = void 0;
		var lt = b.Util.sanitize, ut = b.Util.globalThisOrWindow;
		function dt(e) {
			return Object.entries(e);
		}
		Z.BrowserTransport = function() {
			function e(e) {
				e === void 0 && (e = {}), this.headers = {}, this.headers = e;
			}
			return e.prototype.defaultHeaders = function() {
				return this.headers;
			}, e.prototype.send = function(e, t) {
				return st(this, void 0, void 0, function() {
					var n, r, i, a, o;
					return ct(this, function(s) {
						switch (s.label) {
							case 0: return n = e.headers ? dt(e.headers) : [], r = this.defaultHeaders(), n.forEach(function(e) {
								var t = e[0], n = e[1];
								t != null && n != null && (r[String(t)] = String(n));
							}), i = {
								method: e.method,
								headers: r
							}, e.method === "POST" && t && (i.body = typeof t == "string" ? t : JSON.stringify(lt(t, e.maxObjectDepth))), [4, ut().fetch(e.endpoint, i)];
							case 1: return a = s.sent(), [4, a.text()];
							case 2: return o = s.sent(), [2, Promise.resolve({
								statusCode: a.status,
								body: o
							})];
						}
					});
				});
			}, e;
		}();
		var Q = {}, $ = y && y.__assign || function() {
			return ($ = Object.assign || function(e) {
				for (var t, n = 1, r = arguments.length; n < r; n++) for (var i in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
				return e;
			}).apply(this, arguments);
		};
		Object.defineProperty(Q, "__esModule", { value: !0 }), Q.BrowserFeedbackForm = void 0;
		var en = b.Util.globalThisOrWindow;
		Q.BrowserFeedbackForm = function() {
			function e(e, t, n) {
				this.config = e, this.logger = t, this.scriptUrl = n;
			}
			return e.prototype.appendUserFeedbackTag = function(e, t) {
				t === void 0 && (t = {});
				var n = e.document.createElement("script");
				n.setAttribute("src", this.scriptUrl), n.setAttribute("async", "true"), t.onLoad && (n.onload = t.onLoad), (y.document.head || y.document.body).appendChild(n);
			}, e.prototype.isUserFeedbackUrlAlreadyVisible = function() {
				for (var e = en(), t = this.scriptUrl, n = 0; n < e.document.scripts.length; n++) if (e.document.scripts[n].src === t) return !0;
				return !1;
			}, e.prototype.show = function(e, t) {
				if (t === void 0 && (t = {}), typeof this.appendUserFeedbackTag != "function") this.logger.debug("Feedback form is not available in this environment");
				else if (!this.config || !this.config.apiKey) this.logger.debug("Client not initialized");
				else if (!e) this.logger.debug("Can't show user feedback form without a notice already reported");
				else {
					var n = en();
					n.document === void 0 ? this.logger.debug("global.document is undefined. Cannot attach script") : this.isUserFeedbackUrlAlreadyVisible() ? this.logger.debug("User feedback form is already visible") : (n.honeybadgerUserFeedbackOptions = $($({}, t), {
						apiKey: this.config.apiKey,
						endpoint: this.config.userFeedbackEndpoint,
						noticeId: e
					}), this.appendUserFeedbackTag(n, t));
				}
			}, e;
		}();
		var tn = {};
		return (function(e) {
			Object.defineProperty(e, "__esModule", { value: !0 }), e.getOrCreateSingleton = e.singletonKey = e.DISABLE_GLOBAL_SINGLETON_KEY = void 0;
			var t = b;
			e.DISABLE_GLOBAL_SINGLETON_KEY = "__HONEYBADGER_DISABLE_GLOBAL_SINGLETON__";
			var n = "__honeybadger_client__";
			function r(e, t) {
				return `__honeybadger_singleton_${e}_${t}__`;
			}
			function i(e) {
				return !!e && e[n] === !0;
			}
			function a(e) {
				Object.defineProperty(e, n, {
					value: !0,
					writable: !1,
					configurable: !0,
					enumerable: !1
				});
			}
			e.singletonKey = r, e.getOrCreateSingleton = function(n, o, s, c) {
				if (c === void 0 && (c = t.Util.globalThisOrWindow()), !c) return s();
				var l = r(n, o), u, d = !1;
				try {
					if (c[e.DISABLE_GLOBAL_SINGLETON_KEY] !== !0) {
						d = !0;
						var f = c[l];
						i(f) && (u = f);
					}
				} catch {
					d = !1;
				}
				if (u) return u;
				var p = s();
				if (!d) return p;
				try {
					a(p), Object.defineProperty(c, l, {
						value: p,
						writable: !0,
						configurable: !0,
						enumerable: !1
					});
				} catch {}
				return p;
			};
		})(tn), (function(e) {
			var t = y && y.__extends || (function() {
				var e = function(t, n) {
					return e = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e, t) {
						e.__proto__ = t;
					} || function(e, t) {
						for (var n in t) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n]);
					}, e(t, n);
				};
				return function(t, n) {
					if (typeof n != "function" && n !== null) throw TypeError("Class extends value " + String(n) + " is not a constructor or null");
					function r() {
						this.constructor = t;
					}
					e(t, n), t.prototype = n === null ? Object.create(n) : (r.prototype = n.prototype, new r());
				};
			})(), n = y && y.__assign || function() {
				return (n = Object.assign || function(e) {
					for (var t, n = 1, r = arguments.length; n < r; n++) for (var i in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
					return e;
				}).apply(this, arguments);
			}, r = y && y.__awaiter || function(e, t, n, r) {
				return new (n ||= Promise)(function(i, a) {
					function o(e) {
						try {
							c(r.next(e));
						} catch (e) {
							a(e);
						}
					}
					function s(e) {
						try {
							c(r.throw(e));
						} catch (e) {
							a(e);
						}
					}
					function c(e) {
						e.done ? i(e.value) : function(e) {
							return e instanceof n ? e : new n(function(t) {
								t(e);
							});
						}(e.value).then(o, s);
					}
					c((r = r.apply(e, t || [])).next());
				});
			}, i = y && y.__generator || function(e, t) {
				var n = {
					label: 0,
					sent: function() {
						if (a[0] & 1) throw a[1];
						return a[1];
					},
					trys: [],
					ops: []
				}, r, i, a, o = {
					next: s(0),
					throw: s(1),
					return: s(2)
				};
				return typeof Symbol == "function" && (o[Symbol.iterator] = function() {
					return this;
				}), o;
				function s(s) {
					return function(c) {
						return function(s) {
							if (r) throw TypeError("Generator is already executing.");
							for (; o && (o = 0, s[0] && (n = 0)), n;) try {
								if (r = 1, i && (a = s[0] & 2 ? i.return : s[0] ? i.throw || ((a = i.return) && a.call(i), 0) : i.next) && !(a = a.call(i, s[1])).done) return a;
								switch (i = 0, a && (s = [s[0] & 2, a.value]), s[0]) {
									case 0:
									case 1:
										a = s;
										break;
									case 4: return n.label++, {
										value: s[1],
										done: !1
									};
									case 5:
										n.label++, i = s[1], s = [0];
										continue;
									case 7:
										s = n.ops.pop(), n.trys.pop();
										continue;
									default:
										if (a = n.trys, !(a = a.length > 0 && a[a.length - 1]) && (s[0] === 6 || s[0] === 2)) {
											n = 0;
											continue;
										}
										if (s[0] === 3 && (!a || s[1] > a[0] && s[1] < a[3])) {
											n.label = s[1];
											break;
										}
										if (s[0] === 6 && n.label < a[1]) {
											n.label = a[1], a = s;
											break;
										}
										if (a && n.label < a[2]) {
											n.label = a[2], n.ops.push(s);
											break;
										}
										a[2] && n.ops.pop(), n.trys.pop();
										continue;
								}
								s = t.call(e, n);
							} catch (e) {
								s = [6, e], i = 0;
							} finally {
								r = a = 0;
							}
							if (s[0] & 5) throw s[1];
							return {
								value: s[0] ? s[1] : void 0,
								done: !0
							};
						}([s, c]);
					};
				}
			}, a = y && y.__importDefault || function(e) {
				return e && e.__esModule ? e : { default: e };
			};
			Object.defineProperty(e, "__esModule", { value: !0 }), e.Types = e.getUserFeedbackScriptUrl = void 0;
			var o = b, s = P, c = V, l = a(W), u = a(G), d = a(Y), f = a(X), p = Z, m = Q, h = tn, g = o.Util.merge, _ = o.Util.filter, v = o.Util.objectIsExtensible, x = o.Util.globalThisOrWindow, S = function() {
				var e = x(), t = "";
				return e.location != null && (t = e.location.protocol + "//" + e.location.host), t;
			};
			e.getUserFeedbackScriptUrl = function(e) {
				return `https://js.honeybadger.io/v${e.split(".").slice(0, 2).join(".")}/honeybadger-feedback-form.js`;
			};
			var C = function(a) {
				function l(e) {
					e === void 0 && (e = {});
					var t = a.call(this, n({
						userFeedbackEndpoint: "https://api.honeybadger.io/v2/feedback",
						async: !0,
						maxErrors: null,
						ignoreBrowserExtensionErrors: !1,
						breadcrumbsSelectorAttributes: o.Defaults.BREADCRUMBS_SELECTOR_ATTRIBUTES,
						projectRoot: S()
					}, e), new p.BrowserTransport({ "User-Agent": T() })) || this;
					return t.__errorsSent = 0, t.__lastWrapErr = void 0, t.__lastNoticeId = void 0, t.__beforeNotifyHandlers = [function(e) {
						if (t.config.ignoreBrowserExtensionErrors && e && e.backtrace && e.backtrace.length) {
							var n = e.backtrace[0];
							if (n && typeof n.file == "string" && (n.file.startsWith("chrome-extension://") || n.file.startsWith("moz-extension://") || n.file.startsWith("safari-extension://") || n.file.startsWith("safari-web-extension://"))) return t.logger.debug("Dropping notice: browser extension error", e), !1;
						}
						return t.__exceedsMaxErrors() ? (t.logger.debug("Dropping notice: max errors exceeded", e), !1) : (e && !e.url && typeof document < "u" && (e.url = document.URL), t.__incrementErrorsCount(), !0);
					}], t.__afterNotifyHandlers = [function(e, n) {
						n && (t.__lastNoticeId = n.id);
					}], t;
				}
				return t(l, a), l.prototype.configure = function(e) {
					return e === void 0 && (e = {}), a.prototype.configure.call(this, e);
				}, l.prototype.resetMaxErrors = function() {
					return this.__errorsSent = 0;
				}, l.prototype.factory = function(e) {
					var t = new l(e);
					return t.setNotifier(this.getNotifier()), t;
				}, l.prototype.checkIn = function(e) {
					throw Error("Honeybadger.checkIn() is not supported on the browser");
				}, l.prototype.showUserFeedbackForm = function(e) {
					return e === void 0 && (e = {}), r(this, void 0, void 0, function() {
						return i(this, function(t) {
							return new m.BrowserFeedbackForm(this.config, this.logger, this.getUserFeedbackSubmitUrl()).show(this.__lastNoticeId, e), [2];
						});
					});
				}, l.prototype.getUserFeedbackSubmitUrl = function() {
					return (0, e.getUserFeedbackScriptUrl)(w.version);
				}, l.prototype.__buildPayload = function(e) {
					var t = {
						HTTP_USER_AGENT: void 0,
						HTTP_REFERER: void 0,
						HTTP_COOKIE: void 0
					};
					typeof navigator < "u" && navigator.userAgent && (t.HTTP_USER_AGENT = navigator.userAgent), typeof document < "u" && document.referrer.match(/\S/) && (t.HTTP_REFERER = document.referrer);
					var n = typeof e.cookies == "string" ? (0, s.decodeCookie)(e.cookies) : e.cookies;
					n && (t.HTTP_COOKIE = (0, s.encodeCookie)(_(n, this.config.filters)));
					var r = a.prototype.__buildPayload.call(this, e);
					return r.request.cgi_data = g(t, r.request.cgi_data), r;
				}, l.prototype.__wrap = function(e, t) {
					t === void 0 && (t = {});
					var n = e;
					t ||= {};
					try {
						if (typeof n != "function" || !v(n)) return n;
						if (!n.___hb) {
							var r = this;
							n.___hb = function() {
								if (s.preferCatch) try {
									return n.apply(this, arguments);
								} catch (e) {
									throw r.__lastWrapErr === e || (r.__lastWrapErr = e, (0, c.ignoreNextOnError)(), r.addBreadcrumb(t.component ? `${t.component}: ${e.name}` : e.name, {
										category: "error",
										metadata: {
											message: e.message,
											name: e.name,
											stack: e.stack
										}
									}), r.config.enableUncaught && r.notify(e)), e;
								}
								return n.apply(this, arguments);
							};
						}
						return n.___hb.___hb = n.___hb, n.___hb;
					} catch {
						return n;
					}
				}, l.prototype.__incrementErrorsCount = function() {
					return this.__errorsSent++;
				}, l.prototype.__exceedsMaxErrors = function() {
					return this.config.maxErrors && this.__errorsSent >= this.config.maxErrors;
				}, l;
			}(o.Client), w = {
				name: "@honeybadger-io/js",
				url: "https://github.com/honeybadger-io/honeybadger-js/tree/master/packages/js",
				version: "6.17.4"
			}, T = function() {
				return typeof navigator < "u" ? `Honeybadger JS Browser Client ${w.version}; ${navigator.userAgent}` : `Honeybadger JS Browser Client ${w.version}; n/a; n/a`;
			}, E = (0, h.getOrCreateSingleton)("browser", w.version, function() {
				var e = new C({ __plugins: [
					(0, c.onError)(),
					(0, l.default)(),
					(0, d.default)(),
					(0, f.default)(),
					(0, u.default)(),
					o.Plugins.consoleEvents()
				] });
				return e.setNotifier(w), e;
			}), D = b;
			Object.defineProperty(e, "Types", {
				enumerable: !0,
				get: function() {
					return D.Types;
				}
			}), e.default = E;
		})(t), /*@__PURE__*/ function(e) {
			return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
		}(t);
	}));
}));
export { t };

//# sourceMappingURL=honeybadger-BJnCmGEi.js.map