import { t as v } from "./playerName-D9lJLxIB.js";
import { t as l } from "./stdout-CEYj9Hko.js";
// node_modules/posthog-js/dist/module.slim.no-external.js
var e;
function E() {
	return (E = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; arguments.length > t; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}).apply(null, arguments);
}
function i(e, t, n, r, i, a, o) {
	try {
		var s = e[a](o), c = s.value;
	} catch (e) {
		n(e);
		return;
	}
	s.done ? t(c) : Promise.resolve(c).then(r, i);
}
function a(e) {
	return function() {
		var t = this, n = arguments;
		return new Promise(function(r, a) {
			var o = e.apply(t, n);
			function s(e) {
				i(o, r, a, s, c, "next", e);
			}
			function c(e) {
				i(o, r, a, s, c, "throw", e);
			}
			s(void 0);
		});
	};
}
var o = {
	DEBUG: !1,
	LIB_VERSION: "1.467.13",
	LIB_NAME: "web",
	JS_SDK_VERSION: "0.16.19"
}, s = o, c = "u" > typeof window ? window : void 0, t = "u" > typeof globalThis ? globalThis : c, u = t?.navigator, d = t?.document, f = t?.location, p = t?.fetch, m = t != null && t.XMLHttpRequest && "withCredentials" in new t.XMLHttpRequest() ? t.XMLHttpRequest : void 0, h = t?.AbortController, g = t?.CompressionStream, _ = u?.userAgent, n = typeof globalThis < "u" ? globalThis : c;
n && typeof self > "u" && (n.self = n), n && typeof File > "u" && (n.File = function() {});
var y = c ?? {}, b = (e) => e != null && e.config.require_subresource_integrity ? e.__loadExternalDependency : y.__PosthogExtensions__?.loadExternalDependency, x = "$active_feature_flags", S = "$feature_flag_details", C = "$feature_flag_errors", w = "$feature_flag_evaluated_at", T = "$feature_flag_request_id", r = "$minimal_flag_called_events", D = "$enabled_feature_flags", O = "$stored_group_properties", k = "$stored_person_properties", A = "$flag_call_reported", j = "$feature_flag_payloads", ee = "visibilitychange", M = function(e) {
	return e.GZipJS = "gzip-js", e.Base64 = "base64", e;
}({}), te = [
	"$snapshot",
	"$pageview",
	"$pageleave",
	"$set",
	"survey dismissed",
	"survey sent",
	"survey shown",
	"$identify",
	"$groupidentify",
	"$create_alias",
	"$$client_ingestion_warning",
	"$web_experiment_applied",
	"$feature_enrollment_update",
	"$feature_flag_called"
], ne = ["token"];
function N(e, t) {
	return e.indexOf(t) !== -1;
}
var re = function(e) {
	return e.replace(/^\$/, "");
}, ie = Object.prototype, ae = ie.hasOwnProperty, oe = ie.toString, P = Array.isArray || function(e) {
	return oe.call(e) === "[object Array]";
}, F = (e) => typeof e == "function", I = (e) => e === Object(e) && !P(e), L = (e) => {
	if (I(e)) {
		for (var t in e) if (ae.call(e, t)) return !1;
		return !0;
	}
	return !1;
}, R = (e) => e === void 0, z = (e) => oe.call(e) == "[object String]", se = (e) => z(e) && e.trim().length === 0, B = (e) => e === null, ce = (e) => R(e) || B(e), V = (e) => oe.call(e) == "[object Number]" && e == e, le = (e) => V(e) && e > 0, ue = (e) => oe.call(e) === "[object Boolean]", de = (e) => N(te, e), fe = (e) => N(ne, e);
function pe(e) {
	switch ({}.toString.call(e)) {
		case "[object Error]":
		case "[object Exception]":
		case "[object DOMException]":
		case "[object DOMError]":
		case "[object WebAssembly.Exception]": return !0;
		default: return function(e, t) {
			try {
				return e instanceof t;
			} catch {
				return !1;
			}
		}(e, Error);
	}
}
var me = [
	!0,
	"true",
	1,
	"1",
	"yes"
], he = (e) => N(me, e), ge = [
	!1,
	"false",
	0,
	"0",
	"no"
], _e = /* @__PURE__ */ "amazonbot,amazonproductbot,app.hypefactors.com,applebot,archive.org_bot,awariobot,backlinksextendedbot,baiduspider,bingbot,bingpreview,chrome-lighthouse,dataforseobot,deepscan,duckduckbot,facebookexternal,facebookcatalog,http://yandex.com/bots,hubspot,ia_archiver,leikibot,linkedinbot,meta-externalagent,mj12bot,msnbot,nessus,petalbot,pinterestbot,prerender,rogerbot,screaming frog,sebot-wa,sitebulb,slackbot,slurp,trendictionbot,turnitin,twitterbot,vercel-screenshot,vercelbot,yahoo! slurp,yandexbot,zoombot,bot.htm,bot.php,(bot;,bot/,crawler,ahrefsbot,ahrefssiteaudit,semrushbot,siteauditbot,splitsignalbot,gptbot,oai-searchbot,chatgpt-user,perplexitybot,better uptime bot,sentryuptimebot,uptimerobot,headlesschrome,lightpanda,cypress,google-hoteladsverifier,adsbot-google,apis-google,duplexweb-google,feedfetcher-google,google favicon,google web preview,google-read-aloud,googlebot,googleother,google-cloudvertexbot,googleweblight,mediapartners-google,storebot-google,google-inspectiontool,bytespider".split(","), et = /* @__PURE__ */ new Map(), tt = function(e, t) {
	if (t === void 0 && (t = []), !e) return !1;
	var n = function(e, t) {
		for (var n = "", r = 0; t.length > r; r++) {
			var i = t[r];
			n += i.length + ":" + i;
		}
		return e.length + ":" + e + "|" + t.length + ":" + n;
	}(e, t), r = et.get(n);
	if (r !== void 0) return r;
	var i = e.toLowerCase(), a = _e.concat(t).some((e) => i.indexOf(e.toLowerCase()) !== -1);
	return 256 > et.size || et.clear(), et.set(n, a), a;
};
function nt(e, t, n, r, i) {
	return t > n && (r.warn("min cannot be greater than max."), t = n), V(e) ? e > n ? (r.warn(" cannot be  greater than max: " + n + ". Using max value instead."), n) : t > e ? (r.warn(" cannot be less than min: " + t + ". Using min value instead."), t) : e : (r.warn(" must be a number. using max or fallback. max: " + n + ", fallback: " + i), nt(i ?? n, t, n, r));
}
var rt = "Mobile", it = "Android", at = "Tablet", ot = "Android Tablet", st = "iPad", ct = "Apple Watch", lt = "Safari", ut = "BlackBerry", dt = "Samsung Internet", ft = "Chrome", pt = "Chrome iOS", mt = "Internet Explorer", ht = "Internet Explorer Mobile", gt = "Opera", _t = "Microsoft Edge", en = "Firefox", tn = "Firefox iOS", nn = "Nintendo", rn = "PlayStation", an = "Xbox", on = "Android Mobile", sn = "Mobile Safari", cn = "Windows", ln = "Windows Phone", un = "Nokia", dn = "Ouya", fn = "Generic tablet", pn = "Konqueror", mn = "Oculus Browser", hn = "Vivaldi", gn = "Yandex", _n = "Whale", er = "QQ Browser", tr = "DuckDuckGo", nr = "Pale Moon", rr = "Waterfox", ir = "Brave", ar = "Claude", or = "Codex", sr = "ChatGPT", cr = "Google Search App", lr = /* @__PURE__ */ RegExp("Version/(\\d+(\\.\\d+)?)"), ur = /* @__PURE__ */ RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"), dr = new RegExp(an, "i"), fr = /* @__PURE__ */ RegExp("PlayStation \\w+", "i"), pr = /* @__PURE__ */ RegExp("Nintendo \\w+", "i"), mr = /* @__PURE__ */ RegExp("BlackBerry|PlayBook|BB10", "i"), hr = {
	"NT3.51": "NT 3.11",
	"NT4.0": "NT 4.0",
	"5.0": "2000",
	5.1: "XP",
	5.2: "XP",
	"6.0": "Vista",
	6.1: "7",
	6.2: "8",
	6.3: "8.1",
	6.4: "10",
	"10.0": "10"
}, gr = function(e, t, n, r) {
	return t ||= "", (n != null && n.brave ? ir : null) || (r != null && r.detectGoogleSearchApp && N(e, "GSA/") ? cr : N(e, " OPR/") && N(e, "Mini") ? "Opera Mini" : N(e, " OPR/") ? gt : mr.test(e) ? ut : N(e, "IEMobile") || N(e, "WPDesktop") ? ht : N(e, "OculusBrowser") ? mn : N(e, "SamsungBrowser") ? dt : N(e, "Edge") || N(e, "Edg/") || N(e, "EdgA/") || N(e, "EdgiOS/") ? _t : N(e, "Vivaldi/") ? hn : N(e, "YaBrowser/") ? gn : N(e, "Whale/") ? _n : N(e, "QQBrowser/") && !/MicroMessenger/i.test(e) ? er : N(e, "DuckDuckGo/") || N(e, "Ddg/") ? tr : N(e, "Claude/") ? ar : N(e, "Codex/") ? or : N(e, "ChatGPT/") ? sr : N(e, "FBIOS") ? "Facebook Mobile" : N(e, "UCWEB") || N(e, "UCBrowser") ? "UC Browser" : N(e, "CriOS") ? pt : N(e, "CrMo") || N(e, ft) ? ft : N(e, it) && N(e, lt) ? on : N(e, "FxiOS") ? tn : N(e.toLowerCase(), pn.toLowerCase()) ? pn : N(e, "Brave/") ? ir : ((e, t) => t && N(t, "Apple") || N(e, lt) && !N(e, ft) && !N(e, it))(e, t) ? N(e, rt) ? sn : lt : N(e, "PaleMoon/") ? nr : N(e, "Waterfox/") ? rr : N(e, en) ? en : N(e, "MSIE") || N(e, "Trident/") ? mt : N(e, "Gecko") ? en : "");
}, _r = {
	[ht]: [/* @__PURE__ */ RegExp("rv:(\\d+(\\.\\d+)?)")],
	[_t]: [/* @__PURE__ */ RegExp("Edg(?:e|A|iOS)?\\/(\\d+(\\.\\d+)?)")],
	[ft]: [/* @__PURE__ */ RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
	[pt]: [/* @__PURE__ */ RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
	"UC Browser": [/* @__PURE__ */ RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
	[lt]: [lr],
	[sn]: [lr],
	[gt]: [/* @__PURE__ */ RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
	[en]: [/* @__PURE__ */ RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
	[tn]: [/* @__PURE__ */ RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
	[pn]: [/* @__PURE__ */ RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
	[ut]: [/* @__PURE__ */ RegExp("BlackBerry (\\d+(\\.\\d+)?)"), lr],
	[on]: [/* @__PURE__ */ RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
	[dt]: [/* @__PURE__ */ RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
	[mn]: [/* @__PURE__ */ RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
	[hn]: [/* @__PURE__ */ RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
	[gn]: [/* @__PURE__ */ RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
	[_n]: [/* @__PURE__ */ RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
	[er]: [/* @__PURE__ */ RegExp("M?QQBrowser\\/(\\d+(\\.\\d+)?)")],
	[ir]: [/* @__PURE__ */ RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
	[ar]: [ur],
	[or]: [ur],
	[sr]: [ur],
	[tr]: [/* @__PURE__ */ RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
	[nr]: [/* @__PURE__ */ RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
	[rr]: [/* @__PURE__ */ RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
	[cr]: [/* @__PURE__ */ RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
	[mt]: [/* @__PURE__ */ RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
	Mozilla: [/* @__PURE__ */ RegExp("rv:(\\d+(\\.\\d+)?)")]
}, ei = function(e, t, n, r) {
	var i = _r[gr(e, t, n, r)];
	if (R(i)) return null;
	for (var a = 0; i.length > a; a++) {
		var o = e.match(i[a]);
		if (o) return parseFloat(o[o.length - 2]);
	}
	return null;
}, ti = [
	[/* @__PURE__ */ RegExp("Xbox; Xbox (.*?)[);]", "i"), (e) => [an, e && e[1] || ""]],
	[new RegExp(nn, "i"), [nn, ""]],
	[new RegExp(rn, "i"), [rn, ""]],
	[mr, [ut, ""]],
	[new RegExp(cn, "i"), (e, t) => {
		if (/Phone/.test(t) || /WPDesktop/.test(t)) return [ln, ""];
		if (new RegExp(rt).test(t) && !/IEMobile\b/.test(t)) return ["Windows Mobile", ""];
		var n = /Windows NT ([0-9.]+)/i.exec(t);
		if (n && n[1]) {
			var r = hr[n[1]] || "";
			return /arm/i.test(t) && (r = "RT"), [cn, r];
		}
		return [cn, ""];
	}],
	[/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, (e) => e && e[3] ? ["iOS", [
		e[3],
		e[4],
		e[5] || "0"
	].join(".")] : ["iOS", ""]],
	[/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, (e) => {
		var t = "";
		return e && e.length >= 3 && (t = R(e[2]) ? e[3] : e[2]), ["watchOS", t];
	}],
	[/* @__PURE__ */ RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), (e) => e && e[2] ? [it, [
		e[2],
		e[3],
		e[4] || "0"
	].join(".")] : [it, ""]],
	[/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, (e) => {
		var t = ["Mac OS X", ""];
		return e && e[1] && (t[1] = [
			e[1],
			e[2],
			e[3] || "0"
		].join(".")), t;
	}],
	[/Mac/i, ["Mac OS X", ""]],
	[/CrOS/, ["Chrome OS", ""]],
	[/Linux|debian/i, ["Linux", ""]]
], ni = function(e) {
	return pr.test(e) ? nn : fr.test(e) ? rn : dr.test(e) ? an : new RegExp(dn, "i").test(e) ? dn : (/* @__PURE__ */ RegExp("(Windows Phone|WPDesktop)", "i")).test(e) ? ln : /iPad/.test(e) ? st : /iPod/.test(e) ? "iPod Touch" : /iPhone/.test(e) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(e) ? ct : mr.test(e) ? ut : /(kobo)\s(ereader|touch)/i.test(e) ? "Kobo" : new RegExp(un, "i").test(e) ? un : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(e) || /(kf[a-z]+)( bui|\)).+silk\//i.test(e) ? "Kindle Fire" : /(Android|ZTE)/i.test(e) ? new RegExp(rt).test(e) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(e) || /pixel[\daxl ]{1,6}/i.test(e) && !/pixel c/i.test(e) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(e) || /lmy47v/i.test(e) && !/QTAQZ3/i.test(e) ? it : ot : (/* @__PURE__ */ RegExp("(pda|Mobile)", "i")).test(e) ? "Generic mobile" : new RegExp(at, "i").test(e) && !(/* @__PURE__ */ RegExp("Tablet pc", "i")).test(e) ? fn : "";
}, ri = /\bFBAV\/(\d+(?:\.\d+)*)/i, ii = [
	[/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
	[/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
	[
		/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i,
		"Messenger",
		ri
	],
	[
		/\bFBAN\/EMA\b/i,
		"Facebook Lite",
		ri
	],
	[
		/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i,
		"Facebook",
		ri
	],
	[/\bLinkedInApp(?:\]?\/(\d+(?:\.\d+)*))?\b/i, "LinkedIn"],
	[/\bTwitter(?:Android| for (?:iPhone|iPad|Android))(?:\/(\d+(?:\.\d+)*))?\b/i, "Twitter"],
	[
		/\b(?:musical_ly|trill)(?:[_/](\d+\.\d+(?:\.\d+)*))?(?=\b|_)/i,
		"TikTok",
		/\bapp_version\/(\d+(?:\.\d+)*)/i
	],
	[/\b(?:MicroMessenger|WeChat)\/(\d+(?:\.\d+)*)?/i, "WeChat"],
	[/\bLine\/(\d+(?:\.\d+)*)?/i, "Line"],
	[/\bGSA\/(\d+(?:\.\d+)*)?/i, "Google"],
	[/\[Pinterest\/(?:iOS|Android)\b|\bPinterest(?: for (?:Android(?: Tablet)?|iOS))?\/(\d+(?:\.\d+)*)/i, "Pinterest"],
	[/\b(?:WA4A|WAiOS)\/(\d+(?:\.\d+)*)?/i, "WhatsApp"],
	[/\bSnapchat[ /](\d+(?:\.\d+)*)?/i, "Snapchat"],
	[/\bBing(?:Web|Sapphire)\/(\d+(?:\.\d+)*)?/i, "Bing"],
	[
		/\bNAVER\(inapp; search;/i,
		"Naver",
		/\bNAVER\(inapp; search;[^;)]*; (\d+(?:\.\d+)*)/i
	],
	[/\bKAKAOTALK[ /](\d+\.\d+(?:\.\d+)*)?/i, "KakaoTalk"]
], ai = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
function oi(e, t) {
	return typeof (n = e) == "string" && ai.test(n) ? e : t();
	var n;
}
function si(e, t) {
	var n = Error(t);
	try {
		Object.defineProperty(n, "name", {
			value: e,
			writable: !0,
			enumerable: !0,
			configurable: !0
		});
	} catch {}
	return n;
}
function ci(e) {
	return e && e.split("#")[0];
}
function li(e) {
	try {
		return e();
	} catch {}
}
var ui, di = "$session_recording_remote_config", fi = "$surveys_loaded_at", pi = "distinct_id", mi = "$device_id", hi = "$device_model", gi = "__alias", _i = "$fbc_persistence", ea = "$fbp_persistence", ta = "__timers", na = "$sesid", ra = "$sess_rec_flush_size", ia = "$groups", H = "$user_state", aa = "$client_session_props", oa = "$capture_rate_limit", sa = "$initial_campaign_params", ca = "$initial_referrer_info", la = "$initial_person_info", ua = "$epp", da = "$posthog_cookieless", fa = "$cookieless_mode", pa = "$sdk_debug_extensions_init_method", ma = "$sdk_debug_extensions_init_time_ms", ha = "anonymous", ga = "identified", _a = "identified_only", eo = "beforeunload", to = "$pageview", no = "$pageleave", ro = "$identify", io = "$groupidentify", ao = /* @__PURE__ */ "$feature_flag.$feature_flag_response.$feature_flag_has_experiment.$feature_flag_id.$feature_flag_version.$feature_flag_reason.$feature_flag_request_id.$feature_flag_evaluated_at.$feature_flag_error.locally_evaluated.$groups.$process_person_profile.$geoip_disable.$ip.$cookieless_mode.$raw_user_agent.$host.$timezone.$cookieless_extra.$referring_domain.utm_source.utm_medium.utm_campaign.utm_content.utm_term.gad_source.mc_cid.gclid.gclsrc.dclid.gbraid.wbraid.fbclid.msclkid.twclid.li_fat_id.igshid.ttclid.rdt_cid.epik.qclid.sccid.oppref.bfcid.irclid._kx.$session_id.$window_id.$lib.$lib_version.$device_id.$is_server.$release_id".split("."), oo = [
	"$current_url",
	"$browser",
	"$browser_version",
	"$os",
	"$os_name",
	"$os_version",
	"$device_type",
	"$viewport_width",
	"$viewport_height"
], so = "NativeGzipValidationError", co = (e) => e.length >= 2 && e[0] === 31 && e[1] === 139, lo = (e, t) => e === M.GZipJS || t === M.GZipJS || t === "gzip", uo = (e) => !(!e || typeof e != "object") && ("name" in e ? String(e.name) : "") === "NotReadableError", fo = (e) => {
	throw si(so, "Native gzip produced invalid output: " + e);
}, po = 0, mo = !1, ho = function() {
	var e = a(function* (e, t) {
		18 > e.size && fo("too-short");
		var n = new Uint8Array(yield e.slice(0, 10).arrayBuffer());
		co(n) && n[2] === 8 || fo("invalid-header");
		var r = new DataView(yield e.slice(e.size - 8).arrayBuffer()), i = t.length >>> 0;
		r.getUint32(4, !0) !== i && fo("invalid-size"), (mo || 3 > po) && (r.getUint32(0, !0) !== ((e) => {
			for (var t = (() => {
				if (ui) return ui;
				ui = [];
				for (var e = 0; 256 > e; e++) {
					for (var t = e, n = 0; 8 > n; n++) t = 1 & t ? 0xedb88320 ^ t >>> 1 : t >>> 1;
					ui[e] = t >>> 0;
				}
				return ui;
			})(), n = 0xffffffff, r = 0; e.length > r; r++) n = t[255 & (n ^ e[r])] ^ n >>> 8;
			return (0xffffffff ^ n) >>> 0;
		})(t) && (mo = !0, fo("invalid-crc")), po++);
	});
	return function(t, n) {
		return e.apply(this, arguments);
	};
}();
function go() {
	return (go = a(function* (e, t, n) {
		t === void 0 && (t = !0);
		try {
			var r = new TextEncoder().encode(e), i = new globalThis.CompressionStream("gzip"), o = i.writable.getWriter(), s = function() {
				var e = a(function* () {
					for (var e = 0; r.length > e; e += 65536) yield o.write(r.subarray(e, e + 65536));
					yield o.close();
				});
				return function() {
					return e.apply(this, arguments);
				};
			}()().catch(function() {
				var e = a(function* (e) {
					try {
						yield o.abort(e);
					} catch {}
					throw e;
				});
				return function(t) {
					return e.apply(this, arguments);
				};
			}()), c = new Response(i.readable).blob(), l = (yield Promise.all([c, s]))[0];
			return yield ho(l, r), l;
		} catch (e) {
			if (n != null && n.rethrow) throw e;
			return t && console.error("Failed to gzip compress data", e), null;
		}
	})).apply(this, arguments);
}
var _o = function(e, t) {
	var n = (t === void 0 ? {} : t).debugEnabled, r = /* @__PURE__ */ new Set(), i = {
		_log(t) {
			var r;
			try {
				r = typeof window > "u" ? void 0 : window;
			} catch {
				return;
			}
			for (var i = arguments.length, a = Array(i > 1 ? i - 1 : 0), s = 1; i > s; s++) a[s - 1] = arguments[s];
			r && (o.DEBUG || r.POSTHOG_DEBUG || n) && !R(r.console) && r.console && ("__rrweb_original__" in r.console[t] ? r.console[t].__rrweb_original__ : r.console[t])(e, ...a);
		},
		debug() {
			for (var e = arguments.length, t = Array(e), n = 0; e > n; n++) t[n] = arguments[n];
			i._log("debug", ...t);
		},
		info() {
			for (var e = arguments.length, t = Array(e), n = 0; e > n; n++) t[n] = arguments[n];
			i._log("log", ...t);
		},
		warn() {
			for (var e = arguments.length, t = Array(e), n = 0; e > n; n++) t[n] = arguments[n];
			i._log("warn", ...t);
		},
		error() {
			for (var e = arguments.length, t = Array(e), n = 0; e > n; n++) t[n] = arguments[n];
			i._log("error", ...t);
		},
		critical() {
			for (var t = arguments.length, n = Array(t), r = 0; t > r; r++) n[r] = arguments[r];
			console.error(e, ...n);
		},
		uninitializedWarning(e) {
			r.has(e) || (r.add(e), i.critical("You must initialize PostHog before calling " + e));
		},
		createLogger: (t, n) => _o(e + " " + t, n)
	};
	return i;
}, U = _o("[PostHog.js]"), es = (e, t) => U.createLogger(e, t);
function ts(e, t) {
	P(e) && e.forEach(t);
}
function W(e, t) {
	if (!ce(e)) {
		if (P(e)) e.forEach(t);
		else if (e instanceof FormData) e.forEach((e, n) => t(e, n));
		else for (var n in e) ae.call(e, n) && t(e[n], n);
	}
}
var G = function(e) {
	for (var t = arguments.length, n = Array(t > 1 ? t - 1 : 0), r = 1; t > r; r++) n[r - 1] = arguments[r];
	for (var i of n) for (var a in i) i[a] !== void 0 && (e[a] = i[a]);
	return e;
}, ns = function(e) {
	return function() {
		try {
			for (var t = arguments.length, n = Array(t), r = 0; t > r; r++) n[r] = arguments[r];
			return e.apply(this, n);
		} catch (e) {
			U.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), U.critical(e);
		}
	};
}, rs = function(e) {
	var t = {};
	return W(e, function(e, n) {
		(z(e) && e.length > 0 || V(e)) && (t[n] = e);
	}), t;
};
function is(e) {
	var t = E({}, e);
	for (var n of [
		"name",
		"message",
		"stack",
		"cause",
		"errors"
	]) try {
		n in e && (t[n] = e[n]);
	} catch {}
	return t;
}
var as = [
	"herokuapp.com",
	"vercel.app",
	"netlify.app"
];
function K(e, t, n, r) {
	var i = r ?? {}, a = i.capture, o = i.passive;
	e?.addEventListener(t, n, {
		capture: a !== void 0 && a,
		passive: o === void 0 || o
	});
}
var os, ss, cs, ls, q, us = (e, t) => {
	if (!R(e)) {
		if (!e) return null;
		var n = t + "=";
		if (e.indexOf(n) === -1) return null;
		for (var r = e.split(";"), i = 0; r.length > i; i++) {
			for (var a = r[i]; a.charAt(0) === " ";) a = a.substring(1, a.length);
			if (a.indexOf(n) === 0) try {
				return decodeURIComponent(a.substring(n.length, a.length));
			} catch {
				break;
			}
		}
		return null;
	}
}, ds = class e {
	constructor(e) {
		if (this.bytes = e, e.length !== 16) throw TypeError("not 128-bit length");
	}
	static fromFieldsV7(t, n, r, i) {
		if (!Number.isInteger(t) || !Number.isInteger(n) || !Number.isInteger(r) || !Number.isInteger(i) || 0 > t || 0 > n || 0 > r || 0 > i || t > 0xffffffffffff || n > 4095 || r > 0x3fffffff || i > 0xffffffff) throw RangeError("invalid field value");
		var a = /* @__PURE__ */ new Uint8Array(16);
		return a[0] = t / 2 ** 40, a[1] = t / 2 ** 32, a[2] = t / 2 ** 24, a[3] = t / 2 ** 16, a[4] = t / 256, a[5] = t, a[6] = 112 | n >>> 8, a[7] = n, a[8] = 128 | r >>> 24, a[9] = r >>> 16, a[10] = r >>> 8, a[11] = r, a[12] = i >>> 24, a[13] = i >>> 16, a[14] = i >>> 8, a[15] = i, new e(a);
	}
	toString() {
		for (var e = "", t = 0; this.bytes.length > t; t++) e = e + (this.bytes[t] >>> 4).toString(16) + (15 & this.bytes[t]).toString(16), t !== 3 && t !== 5 && t !== 7 && t !== 9 || (e += "-");
		if (e.length !== 36) throw Error("Invalid UUIDv7 was generated");
		return e;
	}
	clone() {
		return new e(this.bytes.slice(0));
	}
	equals(e) {
		return this.compareTo(e) === 0;
	}
	compareTo(e) {
		for (var t = 0; 16 > t; t++) {
			var n = this.bytes[t] - e.bytes[t];
			if (n !== 0) return Math.sign(n);
		}
		return 0;
	}
}, fs = class {
	generate() {
		var e = this.generateOrAbort();
		if (!R(e)) return e;
		this._timestamp = 0;
		var t = this.generateOrAbort();
		if (R(t)) throw Error("Could not generate UUID after timestamp reset");
		return t;
	}
	generateOrAbort() {
		var e = (() => {
			var e = Date.now();
			return V(e) && isFinite(e) ? Math.min(Math.max(Math.floor(e), 0), 0xffffffffffff) : 0;
		})();
		if (e > this._timestamp) this._timestamp = e, this._resetCounter();
		else {
			if (this._timestamp >= e + 1e4) return;
			this._counter++, this._counter > 0x3ffffffffff && (this._timestamp++, this._resetCounter());
		}
		return ds.fromFieldsV7(this._timestamp, Math.trunc(this._counter / 2 ** 30), this._counter & 2 ** 30 - 1, this._random.nextUint32());
	}
	_resetCounter() {
		this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32());
	}
	constructor() {
		this._timestamp = 0, this._counter = 0, this._random = new ms();
	}
}, ps = (e) => {
	if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw Error("no cryptographically strong RNG available");
	for (var t = 0; e.length > t; t++) e[t] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
	return e;
}, ms = class {
	nextUint32() {
		return this._buffer.length > this._cursor || ((os ??= "u" > typeof window && !R(window.crypto) && crypto.getRandomValues ? (e) => {
			try {
				return crypto.getRandomValues(e);
			} catch {
				return ps(e);
			}
		} : ps)(this._buffer), this._cursor = 0), this._buffer[this._cursor++];
	}
	constructor() {
		this._buffer = /* @__PURE__ */ new Uint32Array(8), this._cursor = 1 / 0;
	}
}, hs = () => gs().toString(), gs = () => (ss ||= new fs()).generate(), _s = 0, ec = () => {
	var e = cs;
	return cs = void 0, e;
}, tc = (e) => {
	_s++, cs = e;
}, nc = (e) => {
	var t = ec();
	try {
		return e();
	} finally {
		tc(t);
	}
}, rc = function(e) {
	if (e === void 0 && (e = !1), d) {
		if (!e && cs && cs.hasValue && cs.epoch === _s) return cs.value;
		var t;
		try {
			t = d.cookie;
		} catch {
			t = null;
		}
		return cs && (cs.hasValue = !0, cs.value = t, cs.epoch = _s), t;
	}
}, ic = (e) => us(rc(), e), ac = (e, t) => {
	ls && ls.name === e && (ls.rawValue = z(t) || B(t) ? t : void 0, ls.hasValue = !0);
}, oc = (e) => q && q.value === e && !R(q.serialized) ? q.serialized : JSON.stringify(e), sc = (e, t) => {
	var n = q;
	q = e;
	try {
		return t();
	} finally {
		q = n;
	}
}, cc = "", lc = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i, uc = null, J = {
	_is_supported() {
		if (!B(uc)) return uc;
		if (uc = !1, d) try {
			var e = "__ph_cookie_support_" + hs();
			J._set(e, "xyz"), uc = ic(e) === "\"xyz\"", J._remove(e);
		} catch {
			uc = !1;
		}
		return uc;
	},
	_error(e) {
		U.error("cookieStore error: " + e);
	},
	_get: ic,
	_parse(e) {
		var t;
		try {
			var n = J._get(e);
			ac(e, n), t = JSON.parse(n) || {};
		} catch {}
		return t;
	},
	_set(e, t, n, r, i) {
		if (!d) return !1;
		try {
			var a = "", o = "", s = function(e, t) {
				if (t) {
					var n = function(e, t) {
						if (t === void 0 && (t = d), cc) return cc;
						if (!t || ["localhost", "127.0.0.1"].includes(e)) return "";
						for (var n = e.split("."), r = Math.min(n.length, 8), i = "dmn_chk_" + hs(); !cc && r--;) {
							var a = n.slice(r).join("."), o = i + "=1;domain=." + a + ";path=/";
							t.cookie = o + ";max-age=3", _s++, t.cookie.includes(i) && (t.cookie = o + ";max-age=0", _s++, cc = a);
						}
						return cc;
					}(e);
					if (!n) {
						var r = ((e) => {
							var t = e.match(lc);
							return t ? t[0] : "";
						})(e);
						r !== n && U.info("Warning: cookie subdomain discovery mismatch", r, n), n = r;
					}
					return n ? "; domain=." + n : "";
				}
				return "";
			}(d.location.hostname, r);
			if (n) {
				var c = /* @__PURE__ */ new Date();
				c.setTime(c.getTime() + 864e5 * n), a = "; expires=" + c.toUTCString();
			}
			i && (o = "; secure");
			var l = e + "=" + encodeURIComponent(oc(t)) + a + "; SameSite=Lax; path=/" + s + o;
			return l.length > 3686.4 && U.warn("cookieStore warning: large cookie, len=" + l.length), d.cookie = l, _s++, !0;
		} catch {
			return !1;
		}
	},
	_remove(e, t) {
		var n = rc();
		if (n && (!t || !B(us(n, e)))) try {
			J._set(e, "", -1, t);
		} catch {}
	}
}, dc = null, Y = {
	_is_supported() {
		if (!B(dc)) return dc;
		var e = !0;
		if (R(c)) e = !1;
		else try {
			var t = "__mplssupport__";
			Y._set(t, "xyz"), Y._get(t) !== "\"xyz\"" && (e = !1), Y._remove(t);
		} catch {
			e = !1;
		}
		return e || U.error("localStorage unsupported; falling back to cookie store"), dc = e, e;
	},
	_error(e) {
		U.error("localStorage error: " + e);
	},
	_get(e) {
		try {
			return c?.localStorage.getItem(e);
		} catch (e) {
			Y._error(e);
		}
		return null;
	},
	_parse(e) {
		try {
			return JSON.parse(Y._get(e)) || {};
		} catch {}
		return null;
	},
	_set(e, t) {
		try {
			var n = oc(t);
			return c != null && c.localStorage && (c.localStorage.setItem(e, n), q && q.value === t && (q.writtenValue = n)), !0;
		} catch (e) {
			Y._error(e);
		}
		return !1;
	},
	_remove(e) {
		try {
			c?.localStorage.removeItem(e);
		} catch (e) {
			Y._error(e);
		}
	}
}, fc = [
	k,
	x,
	D,
	S,
	j,
	T,
	w,
	C,
	A
], pc = [
	mi,
	pi,
	na,
	"$session_is_sampled",
	ua,
	la,
	_i,
	H
], mc = (e) => e + "_cpm", hc = [
	"__proto__",
	"constructor",
	"prototype"
], gc = (e) => {
	if (!I(e)) return {};
	var t = {};
	return Object.keys(e).forEach((n) => {
		hc.indexOf(n) === -1 && (t[n] = e[n]);
	}), t;
}, _c = function(e, t) {
	t === void 0 && (t = []);
	var n = {};
	return [...pc, ...t].forEach((t) => {
		var r = e[t];
		R(r) || B(r) || r === "" || (n[t] = r);
	}), n;
}, el = (e) => {
	for (var t = 5381, n = 0x811c9dc5, r = 0; e.length > r; r++) {
		var i = e.charCodeAt(r);
		t = 33 * t ^ i, n = Math.imul(n ^ i, 16777619);
	}
	return e.length.toString(36) + "." + (t >>> 0).toString(36) + "." + (n >>> 0).toString(36);
}, tl = (e, t) => ({
	p: t,
	f: el(JSON.stringify(e))
}), nl = (e, t) => {
	if (!t) return {
		properties: [],
		isValid: !1
	};
	try {
		var n = J._parse(mc(e)), r = n?.f === el(t) && P(n.p);
		return {
			properties: r ? n.p : [],
			isValid: r
		};
	} catch {
		return {
			properties: [],
			isValid: !1
		};
	}
}, rl = (e, t) => t + "|" + (J._get(mc(e)) || ""), il = {}, al = {
	_is_supported: () => !0,
	_error(e) {
		U.error("memoryStorage error: " + e);
	},
	_get: (e) => e in il ? il[e] : null,
	_parse(e) {
		var t = e in il ? il[e] : null;
		return ac(e, t), t;
	},
	_set: (e, t) => (il[e] = t, !0),
	_remove(e) {
		delete il[e];
	}
}, ol = null;
function sl(e, t, n) {
	try {
		var r = oc(t);
		return !(!c || !R(n) && r.length > n || (c.sessionStorage.setItem(e, r), q && q.value === t && (q.writtenValue = r), 0));
	} catch (e) {
		return X._error(e), !1;
	}
}
var X = {
	_is_supported() {
		if (!B(ol)) return ol;
		if (ol = !0, R(c)) ol = !1;
		else try {
			var e = "__support__";
			X._set(e, "xyz"), X._get(e) !== "\"xyz\"" && (ol = !1), X._remove(e);
		} catch {
			ol = !1;
		}
		return ol;
	},
	_error(e) {
		U.error("sessionStorage error: ", e);
	},
	_get(e) {
		try {
			return c?.sessionStorage.getItem(e);
		} catch (e) {
			X._error(e);
		}
		return null;
	},
	_parse(e) {
		try {
			var t = X._get(e);
			return ac(e, t), JSON.parse(t) || null;
		} catch {}
		return null;
	},
	_set: (e, t) => sl(e, t),
	_remove(e) {
		try {
			c?.sessionStorage.removeItem(e);
		} catch (e) {
			X._error(e);
		}
	}
}, cl = "_out_at", ll = (e, t) => e === J ? us(rc(!0), t) : e._get(t), ul = class {
	constructor(e) {
		this._instance = e;
	}
	get _config() {
		return this._instance.config;
	}
	get consent() {
		return this._getDnt() ? 0 : this._storedConsent;
	}
	isOptedOut() {
		if (this._config.cookieless_mode === "always") return !0;
		var e = this.consent;
		return e === 0 || e === -1 && (this._config.opt_out_capturing_by_default || this._config.cookieless_mode === "on_reject");
	}
	isOptedIn() {
		return !this.isOptedOut();
	}
	isExplicitlyOptedOut() {
		return this.consent === 0;
	}
	isRejected() {
		var e = this.consent;
		return e === 0 || e === -1 && this._config.opt_out_capturing_by_default;
	}
	optInOut(e) {
		var t = this._write(this._storageKey, +!!e);
		!e && t && this._write(this._storageKey + cl, Date.now());
	}
	optedOutAt() {
		var e = Number(ll(this._storage, this._storageKey + cl));
		return e > 0 ? e : void 0;
	}
	reset() {
		this._storage._remove(this._storageKey, this._config.cross_subdomain_cookie);
	}
	_write(e, t) {
		return this._storage._set(e, t, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie);
	}
	get _storageKey() {
		var e = this._instance.config, t = e.token, n = e.opt_out_capturing_cookie_prefix;
		return e.consent_persistence_name || (n ? n + t : "__ph_opt_in_out_" + t);
	}
	get _storedConsent() {
		var e = ll(this._storage, this._storageKey);
		return he(e) ? 1 : N(ge, e) ? 0 : -1;
	}
	get _storage() {
		var e = this._config.opt_out_capturing_persistence_type, t = e === "localStorage" ? Y : J, n = t._is_supported() ? t : al;
		if (!this._persistentStore || this._persistentStore !== n) {
			this._persistentStore = n;
			var r = e === "localStorage" ? J : Y, i = ll(r, this._storageKey);
			i && (ll(this._persistentStore, this._storageKey) || this.optInOut(he(i)), r._remove(this._storageKey, this._config.cross_subdomain_cookie));
		}
		return this._persistentStore;
	}
	_getDnt() {
		return !!this._config.respect_dnt && [
			u?.doNotTrack,
			u?.msDoNotTrack,
			y.doNotTrack,
			u?.globalPrivacyControl
		].some((e) => he(e));
	}
}, dl = [
	"next",
	"previous",
	"prev",
	">",
	"<",
	"→",
	"←",
	"›",
	"‹",
	"»",
	"«",
	"▶",
	"◀",
	"❯",
	"❮",
	"+",
	"-",
	"−",
	"–"
], fl = "(?:%[89ab][0-9a-f])";
new RegExp([
	"%[0-7][0-9a-f]",
	"%c[2-9a-f]" + fl,
	"%d[0-9a-f]" + fl,
	"%e0%[ab][0-9a-f]" + fl,
	"%e[1-9a-cef]" + fl + "{2}",
	"%ed%[89][0-9a-f]" + fl,
	"%f0%[9ab][0-9a-f]" + fl + "{2}",
	"%f[1-3]" + fl + "{3}",
	"%f4%8[0-9a-f]" + fl + "{2}"
].join("|"), "gi");
var pl = (e) => {
	var t, n = !((t = e.instance.persistence) == null || !t.get_property("$dead_clicks_enabled_server_side")), r = e.instance.config.capture_dead_clicks;
	return ue(r) ? r : !!I(r) || n;
}, ml = es("[SegmentIntegration]");
function hl(e, t, n) {
	n === void 0 && (n = !0);
	var r = e.config.segment;
	if (!r) return t();
	var i, a = ((e) => F(e.register))(i = r) ? { analytics: i } : i, o = a.analytics, s = a.filterProperties;
	(function(e, t, n, r) {
		var i = (t) => {
			var i = () => t.anonymousId() || hs();
			e.config.get_device_id = i, r && t.id() && (e.register({
				distinct_id: t.id(),
				$device_id: i()
			}), e.persistence.set_property(H, ga)), n(r ? void 0 : t.anonymousId() || void 0);
		}, a = t.user();
		"then" in a && F(a.then) ? a.then(i) : i(a);
	})(e, o, (n) => {
		o.register(function(e, t, n) {
			var r = (n === void 0 ? {} : n).filterProperties;
			typeof Promise < "u" && Promise.resolve || ml.warn("This browser does not have Promise support, and can not use the segment integration");
			var i = (n, i) => {
				if (!i) return n;
				var a = !!t && n.event.anonymousId === t && !n.event.userId;
				a || n.event.userId || n.event.anonymousId === e.get_distinct_id() || (ml.info("No userId set, resetting PostHog"), e.reset()), a || (t = void 0), n.event.userId && n.event.userId !== e.get_distinct_id() && (ml.info("UserId set, identifying with PostHog"), e.identify(n.event.userId));
				var o = e.calculateEventProperties(i, n.event.properties);
				if (!ce(r)) {
					var s = n.event.properties || {}, c = {};
					for (var l of Object.keys(o)) ae.call(s, l) || (c[l] = o[l]);
					var u = ((e, t) => {
						var n = P(e) ? e : [e], r = E({}, t);
						for (var i of n) try {
							if (r = i(r), ce(r)) return null;
						} catch (e) {
							return ml.error("Error in Segment filterProperties:", e), null;
						}
						return r;
					})(r, c);
					if (ce(u)) return n;
					o = u;
				}
				return n.event.properties = Object.assign({}, o, n.event.properties), n;
			};
			return {
				name: "PostHog JS",
				type: "enrichment",
				version: "1.0.0",
				isLoaded() {
					return !0;
				},
				load() {
					return Promise.resolve();
				},
				track(e) {
					return i(e, e.event.event);
				},
				page(e) {
					return i(e, to);
				},
				identify(e) {
					return i(e, ro);
				},
				screen(e) {
					return i(e, "$screen");
				}
			};
		}(e, n, { filterProperties: s })).then(() => {
			t();
		}, (e) => {
			ml.error("Failed to register the Segment integration", e), t();
		});
	}, n);
}
var gl = "posthog-js";
function _l(e, t) {
	var n = t === void 0 ? {} : t, r = n.organization, i = n.projectId, a = n.prefix, o = n.severityAllowList, s = o === void 0 ? ["error"] : o, c = n.sendExceptionsToPostHog, l = c === void 0 || c;
	return (t) => {
		var n;
		if (s !== "*" && !s.includes(t.level) || !e.__loaded) return t;
		t.tags ||= {};
		var o = e.requestRouter.endpointFor("ui", "/project/" + e.config.token + "/person/" + e.get_distinct_id());
		t.tags["PostHog Person URL"] = o, function(e) {
			var t = e.get_property(ra);
			return I(t) && t.sessionId === e.get_session_id() && V(t.size) && t.size > 0;
		}(e) && (t.tags["PostHog Recording URL"] = e.get_session_replay_url({ withTimestamp: !0 }));
		var c = t.exception?.values || [], u = c.map((e) => E({}, e, { stacktrace: e.stacktrace ? E({}, e.stacktrace, {
			type: "raw",
			frames: (e.stacktrace.frames || []).map((e) => E({}, e, { platform: "web:javascript" }))
		}) : void 0 })), d = {
			$exception_message: c[0]?.value || t.message,
			$exception_type: c[0]?.type,
			$exception_level: t.level,
			$exception_list: u,
			$sentry_event_id: t.event_id,
			$sentry_exception: t.exception,
			$sentry_exception_message: c[0]?.value || t.message,
			$sentry_exception_type: c[0]?.type,
			$sentry_tags: t.tags
		};
		return r && i && (d.$sentry_url = (a || "https://sentry.io/organizations/") + r + "/issues/?project=" + i + "&query=" + t.event_id), l && ((n = e.exceptions) == null || n.sendExceptionEvent(d)), t;
	};
}
var eu, tu, nu, ru = class {
	constructor(e, t, n, r, i, a) {
		this.name = gl, this.setupOnce = function(o) {
			o(_l(e, {
				organization: t,
				projectId: n,
				prefix: r,
				severityAllowList: i,
				sendExceptionsToPostHog: a == null || a
			}));
		};
	}
}, iu = class {
	constructor(e) {
		this._onSessionIdChange = (e, t, n) => {
			n && (n.noSessionId || n.activityTimeout || n.sessionPastMaximumLength || n.crossTabAdoption) && (U.info("[PageViewManager] Session rotated, clearing pageview state", {
				sessionId: e,
				changeReason: n
			}), this._currentPageview = void 0, this._instance.scrollManager.resetContext());
		}, this._instance = e, this._setupSessionRotationHandler();
	}
	_setupSessionRotationHandler() {
		this._unsubscribeSessionId = this._instance.sessionManager?.onSessionId(this._onSessionIdChange);
	}
	destroy() {
		var e;
		(e = this._unsubscribeSessionId) == null || e.call(this), this._unsubscribeSessionId = void 0;
	}
	doPageView(e, t) {
		var n = this._previousPageViewProperties(e, t);
		return this._currentPageview = {
			pathname: c?.location.pathname ?? "",
			pageViewId: t,
			timestamp: e
		}, this._instance.scrollManager.resetContext(), n;
	}
	doPageLeave(e) {
		return this._previousPageViewProperties(e, this._currentPageview?.pageViewId);
	}
	doEvent() {
		return { $pageview_id: this._currentPageview?.pageViewId };
	}
	_previousPageViewProperties(e, t) {
		var n = this._currentPageview;
		if (!n) return { $pageview_id: t };
		var r = {
			$pageview_id: t,
			$prev_pageview_id: n.pageViewId
		}, i = this._instance.scrollManager.getContext();
		if (i && !this._instance.config.disable_scroll_properties) {
			var a = i.maxScrollHeight, o = i.lastScrollY, s = i.maxScrollY, c = i.maxContentHeight, l = i.lastContentY, u = i.maxContentY;
			if (!(R(a) || R(o) || R(s) || R(c) || R(l) || R(u))) {
				a = Math.ceil(a), o = Math.ceil(o), s = Math.ceil(s), c = Math.ceil(c), l = Math.ceil(l), u = Math.ceil(u);
				var d = a > 1 ? nt(o / a, 0, 1, U) : 1, f = a > 1 ? nt(s / a, 0, 1, U) : 1, p = c > 1 ? nt(l / c, 0, 1, U) : 1, m = c > 1 ? nt(u / c, 0, 1, U) : 1;
				r = G(r, {
					$prev_pageview_last_scroll: o,
					$prev_pageview_last_scroll_percentage: d,
					$prev_pageview_max_scroll: s,
					$prev_pageview_max_scroll_percentage: f,
					$prev_pageview_last_content: l,
					$prev_pageview_last_content_percentage: p,
					$prev_pageview_max_content: u,
					$prev_pageview_max_content_percentage: m
				});
			}
		}
		return n.pathname && (r.$prev_pageview_pathname = n.pathname), n.timestamp && (r.$prev_pageview_duration = (e.getTime() - n.timestamp.getTime()) / 1e3), r;
	}
}, au = ["flags", "surveys"], ou = { exposure: "hidden" }, su = ((e, t) => {
	var n = {};
	return Object.keys(t).forEach((e) => {
		n[e] = t[e];
	}), e.forEach((e) => {
		var t = e[0];
		e[1].forEach((e) => {
			n[e] = t;
		});
	}), n;
})([
	[ou, [
		"$people_distinct_id",
		gi,
		"__cmpns",
		ta,
		_i,
		ea,
		"$heatmaps_enabled_server_side",
		"$heatmaps_url_allowlist",
		"$logs_capture_enabled_server_side",
		"$error_tracking_suppression_rules",
		"$product_tours_enabled_server_side",
		di,
		"$session_recording_enabled_server_side",
		na,
		ra,
		"$early_access_features",
		"$override_feature_flags",
		"$override_feature_flag_payloads",
		k,
		O,
		"$surveys_activated_session",
		"$surveys_activated_timestamps",
		"ph_product_tours",
		"$product_tours_activated",
		"$product_tours_activated_session",
		A,
		"$flag_call_reported_session_id",
		C,
		H,
		aa,
		oa,
		sa,
		ca,
		la,
		ua,
		"$sdk_debug_recording_script_not_loaded",
		"$sdk_debug_replay_stale_config",
		"$sdk_debug_replay_event_trigger_status",
		"$sdk_debug_replay_linked_flag_trigger_status",
		"$sdk_debug_replay_matched_recording_trigger_groups",
		"$sdk_debug_replay_pending_trigger_conditions",
		"$sdk_debug_replay_remote_trigger_matching_config",
		"$sdk_debug_replay_trigger_groups_count",
		"$sdk_debug_replay_url_trigger_status"
	]],
	[{
		exposure: "hidden",
		storageGroup: "flags"
	}, [
		D,
		x,
		S,
		j,
		r
	]],
	[{
		exposure: "hidden",
		storageGroup: "flags",
		volatile: !0
	}, [T, w]]
], {
	$replay_sample_rate: {
		exposure: "event",
		shouldSkipFromEventProperties: B
	},
	$surveys: {
		exposure: "hidden",
		storageGroup: "surveys"
	},
	[fi]: {
		exposure: "hidden",
		storageGroup: "surveys",
		volatile: !0
	}
}), cu = [
	"$posthog_sr_group_event_trigger_",
	"$posthog_sr_group_url_trigger_",
	"$posthog_sr_group_sampling_"
], Z = (e) => ((e, t) => su[t] || (cu.some((e) => t.indexOf(e) === 0) ? ou : void 0))(0, e), lu = !1;
function uu() {
	try {
		var e;
		if (typeof Intl > "u" || !Intl) return;
		var t = Intl.DateTimeFormat, n = t == null || (e = t.prototype) == null ? void 0 : e.resolvedOptions;
		if (lu && t === eu && n === tu) return nu;
		var r = Intl.DateTimeFormat().resolvedOptions().timeZone;
		return eu = t, tu = n, nu = r, lu = !0, r;
	} catch {}
}
var du = (e) => {
	var t = (typeof document > "u" ? void 0 : document)?.createElement("a");
	return R(t) ? null : (t.href = e, t);
}, fu = "<masked>", pu = [
	"gclid",
	"gclsrc",
	"dclid",
	"gbraid",
	"wbraid",
	"fbclid",
	"msclkid",
	"twclid",
	"li_fat_id",
	"igshid",
	"ttclid",
	"rdt_cid",
	"epik",
	"qclid",
	"sccid",
	"oppref",
	"bfcid",
	"irclid",
	"_kx"
], mu = ["ScCid", "SsCid"], hu = [
	...pu,
	...mu,
	"sscid"
], gu = function(e, t, n) {
	if (!(e && t && t.length && e.includes("?"))) return e;
	var r = e.split(/#(.*)/), i = r[1], a = (r[0] || "").split(/\?(.*)/), o = a[1];
	if (o == null) return e;
	for (var s = new Set(t), c = ((e) => !!s.has(e) || (e.includes("%") || e.includes("+")) && s.has(((e) => {
		var t = e.replace(/\+/g, " ");
		try {
			return decodeURIComponent(t);
		} catch {
			return t.replace(/(?:%[0-9a-fA-F]{2})+/g, (e) => {
				try {
					return decodeURIComponent(e);
				} catch {
					return e.replace(/%[0-7][0-9a-fA-F]/g, (e) => decodeURIComponent(e));
				}
			});
		}
	})(e))), l = a[0], u = o.split("&"), d = [], f = 0; u.length > f; f++) {
		for (var p = u[f].split("?"), m = 0; p.length > m && !c(p[m].split("=")[0]);) m++;
		d.push(p.length > m ? p.slice(0, m).concat(p[m].split("=")[0] + "=" + n).join("?") : u[f]);
	}
	var h = l + "?" + d.join("&");
	return i != null && (h += "#" + i), h;
}, _u = (e, t) => {
	try {
		var n;
		return JSON.stringify(e, (e, t) => pe(t) ? ((n ??= /* @__PURE__ */ new WeakMap()).has(t) || n.set(t, is(t)), n.get(t)) : typeof t == "bigint" ? t.toString() : t, t);
	} catch {
		return i = [], (r = JSON.stringify(e, function(e, t) {
			if (typeof t == "bigint") return t.toString();
			if (typeof t != "function" && typeof t != "symbol") {
				if (t instanceof Error) return {
					name: t.name,
					message: t.message,
					stack: t.stack
				};
				if (t && typeof t == "object") {
					for (; i.length > 0 && i[i.length - 1] !== this;) i.pop();
					if (i.includes(t)) return "[Circular]";
					i.push(t);
				}
				return t;
			}
		})) ?? "null";
	}
	var r, i;
}, ed = function(e, t) {
	for (var n, r = ((e.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&"), i = 0; r.length > i; i++) {
		var a = r[i].split(/=(.*)/);
		if (a[0] === t) {
			n = a;
			break;
		}
	}
	if (!P(n) || 2 > n.length) return "";
	var o = n[1].replace(/\+/g, " ");
	try {
		o = decodeURIComponent(o);
	} catch {
		U.error("Skipping decoding for malformed query param: " + o);
	}
	return o;
}, td = { sccid: mu }, nd = [
	"utm_source",
	"utm_medium",
	"utm_campaign",
	"utm_content",
	"utm_term",
	"gad_source",
	"mc_cid",
	...pu
], rd = ["li_fat_id"];
function id(e, t) {
	var n = nd.concat(t || []), r = {};
	return W(n, function(t) {
		var n = ed(e, t);
		!n && ae.call(td, t) && ts(td[t], function(t) {
			n ||= ed(e, t);
		}), r[t] = n || null;
	}), r;
}
var ad = [
	["google", /^https?:\/\/([^/?#]*\.)?google\.([a-z]{2,3}|co\.[a-z]{2}|com\.[a-z]{2})([/?#:]|$)/i],
	["bing", /^https?:\/\/([^/?#]*\.)?bing\.com([/?#:]|$)/i],
	["yahoo", /^https?:\/\/([^/?#]*\.)?yahoo\.com([/?#:]|$)/i],
	["duckduckgo", /^https?:\/\/([^/?#]*\.)?duckduckgo\.com([/?#:]|$)/i]
];
function od(e) {
	var t = function(e) {
		if (!e) return null;
		for (var t of ad) {
			var n = t[0];
			if (t[1].test(e)) return n;
		}
		return null;
	}(e), n = t == "yahoo" ? "p" : "q", r = {};
	if (!B(t)) {
		r.$search_engine = t;
		var i = ed(e, n);
		i.length && (r.ph_keyword = i);
	}
	return r;
}
function sd() {
	return navigator.language || navigator.userLanguage;
}
var cd, ld = "$direct";
function ud() {
	return d?.referrer || ld;
}
function dd(e, t, n) {
	n === void 0 && (n = !1);
	var r = e ? [...hu, ...t || []] : [], i = (n ? ci(f?.href) : f?.href)?.substring(0, 1e3);
	return {
		r: ud().substring(0, 1e3),
		u: i ? gu(i, r, fu) : void 0
	};
}
function fd(e, t, n, r) {
	t === void 0 && (t = !1);
	var i = e.r, a = e.u, o = t ? ci(a) : a, s = o && n ? gu(o, [...hu, ...r || []], fu) : o, c = {
		$referrer: i,
		$referring_domain: i == null ? void 0 : i == ld ? ld : du(i)?.host
	};
	if (s) {
		c.$current_url = s;
		var l = du(s);
		c.$host = l?.host, c.$pathname = l?.pathname, G(c, id(s));
	}
	return i && G(c, od(i)), c;
}
function pd(e, t, n, r) {
	var i, a, s;
	if (r === void 0 && (r = !1), !_) return {};
	var l, u, d = e ? [...hu, ...t || []] : [], p = "u" > typeof navigator ? navigator : void 0, m = !!((l = "u" > typeof navigator ? navigator : void 0) != null && l.brave ? { brave: !0 } : {}).brave, h = p == null || (i = p.userAgentData) == null ? void 0 : i.platform, g = c == null || (a = c.screen) == null ? void 0 : a.width, v = c == null || (s = c.screen) == null ? void 0 : s.height, y = function(e, t, n, r, i, a, o, s, c) {
		if (cd && cd.userAgent === e && cd.vendor === t && cd.brave === n && cd.detectGoogleSearchApp === r && cd.userAgentDataPlatform === i && cd.maxTouchPoints === a && cd.screenWidth === o && cd.screenHeight === s && cd.devicePixelRatio === c) return cd.properties;
		var l = function(e) {
			for (var t = 0; ti.length > t; t++) {
				var n = ti[t], r = n[1], i = n[0].exec(e), a = i && (F(r) ? r(i, e) : r);
				if (a) return a;
			}
			return ["", ""];
		}(e), u = l[0], d = l[1], f = function(e) {
			for (var t = 0; ii.length > t; t++) {
				var n = ii[t], r = n[1], i = n[2], a = e.match(n[0]);
				if (a) return [r, (i && e.match(i) || a)?.[1] || ""];
			}
			return ["", ""];
		}(e), p = f[0], m = f[1], h = n ? { brave: !0 } : {}, g = {};
		R(r) || (g.detectGoogleSearchApp = r);
		var _ = {};
		R(i) || (_.userAgentDataPlatform = i), R(a) || (_.maxTouchPoints = a), R(o) || (_.screenWidth = o), R(s) || (_.screenHeight = s), R(c) || (_.devicePixelRatio = c);
		var v, y, b, x = G(rs({
			$os: u,
			$os_version: d,
			$browser: gr(e, t, h, g),
			$webview_app: p,
			$webview_app_version: m,
			$device: ni(e),
			$device_type: (v = e, y = _, (b = ni(v)) === st || b === ot || b === "Kobo" || b === "Kindle Fire" || b === fn ? at : b === nn || b === an || b === rn || b === dn ? "Console" : b === ct ? "Wearable" : b ? rt : y?.userAgentDataPlatform === "Android" && (y?.maxTouchPoints ?? 0) > 0 ? 600 > Math.min(y?.screenWidth ?? 0, y?.screenHeight ?? 0) / (y?.devicePixelRatio ?? 1) ? rt : at : "Desktop")
		}), {
			$raw_user_agent: e.length > 1e3 ? e.substring(0, 997) + "..." : e,
			$browser_version: ei(e, t, h, g)
		});
		return cd = {
			userAgent: e,
			vendor: t,
			brave: n,
			detectGoogleSearchApp: r,
			userAgentDataPlatform: i,
			maxTouchPoints: a,
			screenWidth: o,
			screenHeight: s,
			devicePixelRatio: c,
			properties: x
		}, x;
	}(_, p?.vendor, m, n, h, p?.maxTouchPoints, g, v, c?.devicePixelRatio), b = uu(), x = function() {
		try {
			return (/* @__PURE__ */ new Date()).getTimezoneOffset();
		} catch {}
	}(), S = G({}, y, {
		$timezone: z(b) && b.length > 0 ? b : void 0,
		$timezone_offset: V(x) ? x : void 0,
		$current_url: gu(r ? ci(f?.href) : f?.href, d, fu),
		$host: f?.host,
		$pathname: f?.pathname,
		$browser_language: sd(),
		$browser_language_prefix: typeof (u = sd()) == "string" ? u.split("-")[0] : void 0,
		$screen_height: v,
		$screen_width: g,
		$viewport_height: c?.innerHeight,
		$viewport_width: c?.innerWidth,
		$lib: o.LIB_NAME,
		$lib_version: o.LIB_VERSION,
		$insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
		$time: Date.now() / 1e3
	});
	return o.SDK_DIST_CHANNEL && (S.$sdk_dist_channel = o.SDK_DIST_CHANNEL), S;
}
var md = {
	flags: w,
	surveys: fi
}, hd = [
	"cookie",
	"localstorage",
	"localstorage+cookie",
	"sessionstorage",
	"memory"
], gd = (e) => e + "_cookie_identity_change_pending", _d = 1e3, ef = (e) => {
	if (_d >= e.length && encodeURIComponent(JSON.stringify(e).slice(1, -1)).length <= _d) return e;
	var t = "", n = 0;
	for (var r of e) {
		var i = encodeURIComponent(JSON.stringify(r).slice(1, -1)).length;
		if (n + i > _d) break;
		t += r, n += i;
	}
	return t;
}, Q = "main", tf = [
	D,
	x,
	S,
	j,
	T,
	w,
	r,
	k
], nf = (e) => tf.indexOf(e) !== -1, rf = [_i, ea], af = (e) => rf.indexOf(e) !== -1, of = (e, t) => {
	try {
		return JSON.stringify(e) === JSON.stringify(t);
	} catch {
		return e === t;
	}
}, sf = (e) => {
	if (!e) return {};
	var t = JSON.parse(e);
	return I(t) ? t : {};
}, cf = [
	"config_version",
	"rule_type",
	"rule_id",
	"variant_key",
	"forced_variant"
], lf = (e) => {
	var t = e[S];
	if (!I(t)) return e;
	var n = !1;
	for (var r in t) if ({}.hasOwnProperty.call(t, r)) {
		var i = t[r];
		if (I(i) && "value" in i && i.metadata?.config_version === 1) {
			n = !0;
			break;
		}
	}
	if (!n) return e;
	var a = {};
	for (var o in t) if ({}.hasOwnProperty.call(t, o)) {
		var s = t[o], c = s;
		if (I(s) && "value" in s && s.metadata?.config_version === 1) {
			var l = E({}, s, { metadata: E({}, s.metadata) });
			delete l.value;
			for (var u = 0; cf.length > u; u++) delete l.metadata[cf[u]];
			c = l;
		}
		o === "__proto__" ? Object.defineProperty(a, o, {
			value: c,
			writable: !0,
			enumerable: !0,
			configurable: !0
		}) : a[o] = c;
	}
	return E({}, e, { [S]: a });
}, uf = (e, t) => {
	W(e, (n, r) => {
		var i = Z(r);
		i && i.exposure !== "event" || {}.hasOwnProperty.call(t, r) || delete e[r];
	});
}, df = class {
	constructor(e, t, n, r) {
		if (n === void 0 && (n = !0), r === void 0 && (r = !e.cookieless_mode), this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = /* @__PURE__ */ new Map(), this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = /* @__PURE__ */ new Set(), this._crossTabFeatureFlagHandlers = /* @__PURE__ */ new Set(), this._config = e, this._ownsSplitStorage = n, this.props = {}, this._campaign_params_url = void 0, this._name = ((e) => {
			var t = "";
			return e.token && (t = e.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), e.persistence_name ? "ph_" + e.persistence_name : "ph_" + t + "_posthog";
		})(e), this._disabled = e.disable_persistence || !!t, this._storage = this._buildStorage(e), this._splitStorage = this._resolveSplitStorage(e), this.load(r), this._markLoadedCrossTabFeatureFlagChangesPending(), e.debug && U.info("Persistence loaded", e.persistence, E({}, this.props)), this.update_config(e, e, t), this.save(), c) {
			var i = () => this.flush();
			K(c, "beforeunload", i, { capture: !1 }), K(c, "pagehide", i, { capture: !1 }), this._onStorage = (e) => {
				if (this._splitStorageEligible && (!e.storageArea || e.storageArea === c?.localStorage) && e.key) {
					if (e.key !== this._name) {
						if (this._splitStorage) {
							var t = au.find((t) => e.key === this._groupEntryName(t));
							t && this._syncCrossTabFeatureFlagProperties(e.key, t);
						}
					} else this._syncCrossTabFeatureFlagProperties(e.key, Q);
				}
			}, K(c, "storage", this._onStorage);
		}
	}
	reconcileFeatureFlagsBeforeMerge() {
		return !(this._disabled || this._cookieSyncSuppressed || this._storageMigrationInProgress) && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
	}
	markCrossTabFeatureFlagChanges(e) {
		Object.entries(e).forEach((e) => {
			var t = e[0], n = e[1], r = this._pendingCrossTabFeatureFlagChanges.get(t);
			if (nf(t) && !0 !== r) {
				if (!0 !== n) {
					var i = new Set(r || []);
					n.forEach((e) => i.add(e)), i.size && this._setCrossTabFeatureFlagChangesPending(t, i);
				} else this._setCrossTabFeatureFlagChangesPending(t, !0);
			}
		});
	}
	onCrossTabFeatureFlagChange(e) {
		return this._crossTabFeatureFlagHandlers.add(e), () => this._crossTabFeatureFlagHandlers.delete(e);
	}
	destroy() {
		this._onStorage && c && (c.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear();
	}
	_syncCrossTabFeatureFlagProperties(e, t, n) {
		if (n === void 0 && (n = !0), this._disabled) return !1;
		var r, i;
		try {
			if (i = Y._get(e), B(i)) {
				var a = this._slotWriteState(t);
				return a.storageValue = null, t === Q ? (this._mergeMetaIdentifierProperties({}), this._rememberMetaIdentifierStorageSnapshot(null)) : a.persisted = !1, !1;
			}
			r = sf(i);
		} catch {
			return !1;
		}
		t === Q && (this._mergeMetaIdentifierProperties(r), this._rememberMetaIdentifierStorageSnapshot(i));
		var o = t === Q ? r : Y._parse(this._name);
		if (o && this._hasCrossTabFeatureFlagIdentityMismatch(o)) return !1;
		var s = this._mergeCrossTabFeatureFlagProperties(r, t, n);
		return t === Q && this._splitStorage && !of(this._partitionProps().main, r) || this._rememberCrossTabStorageFingerprint(r, t, !0, i), s;
	}
	_hasCrossTabFeatureFlagIdentityMismatch(e) {
		var t = this.props[pi], n = e[pi];
		return !R(t) && !R(n) && t !== n;
	}
	_rememberCrossTabStorageFingerprint(e, t, n, r) {
		var i = this._slotWriteState(t);
		i.storageValue = r, t !== Q && (i.persisted = n);
		try {
			i.fingerprint = this._entryFingerprint(e, t);
		} catch {
			i.fingerprint = void 0;
		}
	}
	_mergeCrossTabFeatureFlagProperties(e, t, n) {
		var r = !1;
		return tf.forEach((n) => {
			var i = Z(n)?.storageGroup;
			if (!(t === Q && this._splitStorage && i || t !== Q && i !== t)) {
				var a = n in e, o = this._mergePendingCrossTabFeatureFlagChanges(n, a ? e[n] : void 0), s = this._pendingCrossTabFeatureFlagChanges.has(n) ? n in this.props : a;
				s === n in this.props && of(o, this.props[n]) || (s ? this._setProp(n, o, !1) : this._deleteProp(n, !1), r = !0);
			}
		}), r && n && this._crossTabFeatureFlagHandlers.forEach((e) => e()), r;
	}
	_mergeMetaIdentifierProperties(e) {
		var t = this._storesIdentityInCookie && this._config.cookieWinsOnConflict ? [...pc, ...this._config.cookie_persisted_properties || []] : [];
		rf.forEach((n) => {
			this._metaIdentifierChangePending.has(n) || t.indexOf(n) !== -1 || (n in e ? of(e[n], this.props[n]) || this._setProp(n, e[n], !1) : n in this.props && this._deleteProp(n, !1));
		});
	}
	_metaIdentifierCookieSyncEnabled() {
		return this._storesIdentityInCookie && this._splitStorageEligible && !this._config.cookieWinsOnConflict;
	}
	_adoptMetaIdentifiersFromCookie() {
		if (!this._metaIdentifierCookieSyncEnabled()) return { observed: !1 };
		var e, t;
		try {
			e = J._get(this._name) || void 0;
		} catch {
			return { observed: !1 };
		}
		if (!e || e === this._lastSeenMetaIdentifierCookieValue) return {
			observed: !0,
			value: e
		};
		this._lastSeenMetaIdentifierCookieValue = e;
		try {
			t = gc(JSON.parse(e));
		} catch {
			return {
				observed: !0,
				value: e
			};
		}
		return rf.forEach((e) => {
			!(e in t) || e in this.props || this._metaIdentifierChangePending.has(e) || this._setProp(e, t[e], !1);
		}), {
			observed: !0,
			value: e
		};
	}
	_rememberMetaIdentifierCookieValue(e, t) {
		if (this._metaIdentifierCookieSyncEnabled() && t !== "") try {
			var n;
			if (R(t)) {
				var r = _c(e, this._config.cookie_persisted_properties || []);
				if (L(r)) return;
				n = JSON.stringify(r);
			} else n = t;
			if (n === this._lastSeenMetaIdentifierCookieValue) return;
			var i = J._get(this._name) || void 0;
			i === n && (this._lastSeenMetaIdentifierCookieValue = i);
		} catch {}
	}
	_reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
		if (!this._splitStorageEligible) return !1;
		try {
			this._crossTabFeatureFlagIdentityMismatch = !1;
			var e, t = Y._get(this._name), n = this._slotWriteState(Q), r = !1, i = !1;
			if (t !== n.storageValue) {
				if (B(t)) z(n.storageValue) && this._mergeMetaIdentifierProperties({}), n.storageValue = null;
				else {
					if (e = sf(t), this._mergeMetaIdentifierProperties(e), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(e), this._crossTabFeatureFlagIdentityMismatch) return !1;
					i = this._mergeCrossTabFeatureFlagProperties(e, Q, !1), !this._splitStorage || of(this._partitionProps().main, e) ? this._rememberCrossTabStorageFingerprint(e, Q, !0, t) : n.storageValue = t, r = !0;
				}
			}
			return this._splitStorage && au.forEach((t) => {
				var n = Y._get(this._groupEntryName(t)), a = this._slotWriteState(t), o = e || {}, s = r && tf.some((e) => Z(e)?.storageGroup === t && e in o);
				if (n !== a.storageValue || s) {
					if (B(n)) return a.storageValue = null, a.persisted = !1, void (s && (i = this._mergeCrossTabFeatureFlagProperties(o, t, !1) || i));
					var c = sf(n);
					i = this._mergeCrossTabFeatureFlagProperties(c, t, !1) || i, this._rememberCrossTabStorageFingerprint(c, t, !0, n);
				}
			}), i;
		} catch {
			return !1;
		}
	}
	_setCrossTabFeatureFlagChangesPending(e, t) {
		this._pendingCrossTabFeatureFlagChanges.set(e, t);
		var n = Z(e);
		n != null && n.volatile || (this._slotWriteState((this._splitStorage ? n?.storageGroup : void 0) || Q).fingerprint = void 0, this._markGroupDirty(e));
	}
	_markAllCrossTabFeatureFlagChangesPending() {
		tf.forEach((e) => this._pendingCrossTabFeatureFlagChanges.set(e, !0));
	}
	_markLoadedCrossTabFeatureFlagChangesPending() {
		if (this._splitStorageEligible) try {
			var e = Y._get(this._name), t = sf(e);
			this._slotWriteState(Q).storageValue = e, this._disabled || this._rememberMetaIdentifierStorageSnapshot(e), tf.forEach((e) => {
				var n = this._splitStorage ? Z(e)?.storageGroup : void 0, r = n ? Y._get(this._groupEntryName(n)) : null;
				if (n) {
					var i = this._slotWriteState(n);
					i.storageValue = r, i.persisted = !B(r);
				}
				var a = n && !B(r) ? sf(r) : t;
				e in this.props ? this._markPendingCrossTabFeatureFlagChanges(e, a[e], this.props[e]) : e in a && this._setCrossTabFeatureFlagChangesPending(e, !0);
			});
		} catch {}
	}
	_mergePendingCrossTabFeatureFlagChanges(e, t) {
		var n = this._pendingCrossTabFeatureFlagChanges.get(e);
		if (!n) return t;
		if (!0 === n) return this.props[e];
		if (e === "$active_feature_flags") {
			var r = new Set(P(t) ? t : []), i = new Set(P(this.props[e]) ? this.props[e] : []);
			return n.forEach((e) => i.has(e) ? r.add(e) : r.delete(e)), Array.from(r);
		}
		var a = I(t) ? E({}, t) : {}, o = I(this.props[e]) ? this.props[e] : {};
		return n.forEach((e) => {
			e in o ? a[e] = o[e] : delete a[e];
		}), a;
	}
	_markPendingCrossTabFeatureFlagChanges(e, t, n) {
		if (nf(e)) {
			var r = this._pendingCrossTabFeatureFlagChanges.get(e);
			if (!0 !== r) {
				var i = t;
				if (this._splitStorageEligible) try {
					var a = this._splitStorage ? Z(e)?.storageGroup : void 0, o = a ? this._groupEntryName(a) : this._name;
					i = sf(Y._get(o))[e];
				} catch {}
				var s = new Set(r || []);
				if (e === "$active_feature_flags") {
					if (!R(t) && !P(t) || !R(i) && !P(i) || !P(n)) return void this._setCrossTabFeatureFlagChangesPending(e, !0);
					var c = new Set(t || []), l = new Set(i || []), u = new Set(n);
					(/* @__PURE__ */ new Set([...c, ...u])).forEach((e) => {
						c.has(e) !== u.has(e) && s.add(e);
					}), s.forEach((e) => {
						l.has(e) === u.has(e) && s.delete(e);
					});
				} else {
					if (!I(n)) return void (of(i, n) ? this._pendingCrossTabFeatureFlagChanges.delete(e) : this._setCrossTabFeatureFlagChangesPending(e, !0));
					if (!R(t) && !I(t) || R(t) && L(n) && R(i)) return void this._setCrossTabFeatureFlagChangesPending(e, !0);
					var d = I(t) ? t : {}, f = I(i) ? i : {};
					(/* @__PURE__ */ new Set([...Object.keys(d), ...Object.keys(n)])).forEach((e) => {
						e in d == e in n && of(d[e], n[e]) || s.add(e);
					}), s.forEach((e) => {
						e in f == e in n && of(f[e], n[e]) && s.delete(e);
					});
				}
				s.size ? this._setCrossTabFeatureFlagChangesPending(e, s) : this._pendingCrossTabFeatureFlagChanges.delete(e);
			}
		}
	}
	_saveDebounceMs() {
		var e = this._config?.persistence_save_debounce_ms;
		return V(e) && e > 0 ? e : 0;
	}
	_rememberCurrentCookieProperties(e) {
		if (this._config.cookieWinsOnConflict && this._config.persistence.toLowerCase() === "localstorage+cookie") {
			if (e) try {
				var t = _c(e, this._config.cookie_persisted_properties || []), n = tl(t, this._config.cookie_persisted_properties || []), r = JSON.stringify(t) + "|" + JSON.stringify(n);
				if (r === this._lastSeenCookiePropertiesFingerprint) return;
				var i = J._get(this._name) || void 0;
				i && rl(this._name, i) === r && (this._lastSeenCookiePropertiesFingerprint = r, this._lastSeenMainCookieValue = i);
			} catch {}
			else try {
				var a = J._get(this._name) || void 0;
				this._lastSeenCookiePropertiesFingerprint = a ? rl(this._name, a) : void 0, this._lastSeenMainCookieValue = a;
			} catch {}
		}
	}
	syncCookieProperties() {
		return this._syncCookieProperties(this._config).changed;
	}
	_syncCookieProperties(e, t) {
		if (t === void 0 && (t = !1), this._disabled && !t || this._cookieSyncSuppressed || !e.cookieWinsOnConflict || e.persistence.toLowerCase() !== "localstorage+cookie") return {
			changed: !1,
			observed: !1
		};
		var n, r, i = !1;
		try {
			var a = rc();
			B(a) || R(a) || (n = us(a, this._name) || void 0, r = us(a, mc(this._name)) || void 0, i = !0);
		} catch {}
		if (!n || n === this._lastSeenMainCookieValue) return {
			changed: !1,
			observed: i,
			cookieValue: n,
			metadataValue: r
		};
		var o, s = rl(this._name, n);
		try {
			o = gc(JSON.parse(n));
		} catch {
			return {
				changed: !1,
				observed: !1
			};
		}
		if ((us(rc(!0), this._name) || void 0) !== n) return {
			changed: !1,
			observed: !1
		};
		this._lastSeenCookiePropertiesFingerprint = s, this._lastSeenMainCookieValue = n;
		var c = nl(this._name, n), l = [...pc, ...c.properties], u = {};
		if (Object.keys(o).forEach((e) => {
			var t = o[e];
			(R(t) || B(t) || t === "" || e === "$user_state" && t !== "anonymous" && t !== "identified") && (u[e] = !0, delete o[e]);
		}), L(o)) return {
			changed: !1,
			observed: !1
		};
		var d = "distinct_id" in o || o.$user_state === "anonymous" || o.$user_state === "identified", f = this.props, p = f[pi], m = f[H], h = G({}, f);
		[...pc, ...e.cookie_persisted_properties || []].forEach((e) => {
			if (l.indexOf(e) !== -1 && !(e in o) && !u[e] && (d || e !== "distinct_id" && e !== "$user_state")) {
				var t = h[e];
				(c.isValid || pc.indexOf(e) === -1 || !1 !== t && t !== 0) && delete h[e];
			}
		}), this.props = G(h, o), tf.forEach((e) => {
			var t = e in this.props;
			e in f === t && of(f[e], this.props[e]) || (t ? this._markPendingCrossTabFeatureFlagChanges(e, f[e], this.props[e]) : this._setCrossTabFeatureFlagChangesPending(e, !0));
		}), !d || "$user_state" in o || "$user_state" in this.props || this._setProp(H, ha);
		var g = this.props[pi], _ = this.props[H];
		return !d || g === p && _ === m || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, X._set(gd(this._name), !0), this._deleteProp(k), this._deleteProp(x), this._deleteProp(D), this._deleteProp(S), this._deleteProp(j), this._deleteProp(T), this._deleteProp(w), this._deleteProp(C), this._deleteProp(A), _ !== "anonymous" || m !== "identified" && o.$user_state !== "anonymous" && (R(p) || g === p) || (uf(this.props, o), this._deleteProp(O)), _ === "identified" ? this.props.$user_id = g : delete this.props.$user_id, this._deleteProp(gi)), {
			changed: !0,
			observed: !1
		};
	}
	consumeCookieIdentityChange() {
		if (!this._cookieIdentityChangePending && !this._config.cookieWinsOnConflict) return !1;
		var e = gd(this._name), t = this._cookieIdentityChangePending || !!X._get(e);
		return this._cookieIdentityChangePending = !1, t && X._remove(e), t;
	}
	_beginCookieSyncSuppression(e) {
		return e === void 0 && (e = !1), !(this._cookieSyncSuppressed || this._disabled && !e || !this._config.cookieWinsOnConflict || this._config.persistence.toLowerCase() !== "localstorage+cookie" || (this._cookieSyncSuppressed = !0, 0));
	}
	_publishSuppressedCookieSnapshot() {
		this._cookieSyncSuppressed && (R(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[Q], this._writeNow(!0));
	}
	_endCookieSyncSuppression(e) {
		if (e === void 0 && (e = !0), this._cookieSyncSuppressed) try {
			e ? this._publishSuppressedCookieSnapshot() : R(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0);
		} finally {
			this._cookieSyncSuppressed = !1;
		}
	}
	isDisabled() {
		return !!this._disabled;
	}
	_buildStorage(e) {
		hd.indexOf(e.persistence.toLowerCase()) === -1 && (U.critical("Unknown persistence type " + e.persistence + "; falling back to localStorage+cookie"), e.persistence = "localStorage+cookie");
		var t, n = function(e, t, n) {
			e === void 0 && (e = []), t === void 0 && (t = !1), n === void 0 && (n = () => !1);
			var r, i = [...pc, ...e];
			return E({}, Y, {
				_parse(e) {
					try {
						var r, a = {};
						try {
							r = J._get(e) || void 0, a = r ? gc(JSON.parse(r)) : {};
						} catch {}
						var o, s = JSON.parse(Y._get(e) || "{}");
						if (t) {
							var c = nl(e, r), l = [...pc, ...c.properties], u = {};
							Object.keys(a).forEach((e) => {
								var t = a[e];
								B(t) || t === "" || e === "$user_state" && t !== "anonymous" && t !== "identified" || (u[e] = t);
							});
							var d = "distinct_id" in u || u.$user_state === "anonymous" || u.$user_state === "identified";
							if (Object.keys(u).length > 0) {
								var f = s[pi], p = s.$user_state ?? "anonymous";
								i.forEach((e) => {
									if (l.indexOf(e) !== -1 && !(e in a) && (d || e !== "distinct_id" && e !== "$user_state")) {
										var t = s[e];
										(c.isValid || pc.indexOf(e) === -1 || !1 !== t && t !== 0) && delete s[e];
									}
								}), !d || "$user_state" in a || "$user_state" in s || (s[H] = ha), !d || ("distinct_id" in u ? u[pi] : s[pi]) === f && ("$user_state" in u ? u[H] : s[H]) === p || (fc.forEach((e) => delete s[e]), u.$user_state === "identified" && "distinct_id" in u ? s.$user_id = u[pi] : delete s.$user_id, u.$user_state !== "identified" && (delete s[ia], delete s[O]), delete s.__alias);
							}
							o = G(s, u);
						} else o = G(a, s);
						return n() || Y._set(e, o), o;
					} catch {}
					return null;
				},
				_set(n, i, a, o, s, c) {
					var l = Y._set(n, i, void 0, void 0, void 0, c);
					try {
						var u = _c(i, e);
						if (Object.keys(u).length) {
							var d, f, p = JSON.stringify(u);
							if (r && r.name === n && r.serialized === p && r.days === a && r.cross_subdomain === o && r.is_secure === s && (d = q) != null && d.hasObservedCookie && q.observedCookieName === n && q.observedCookieValue === p && (!t || q.observedCookieMetadataValue === r?.serializedMetadata)) return q && q.value === i && (q.serializedCookie = p), l;
							if (t) {
								var m = mc(n), h = tl(u, e);
								if (f = JSON.stringify(h), sc({
									value: h,
									serialized: f,
									writtenValue: void 0
								}, () => J._set(m, h, a, o, s, c)), J._get(m) !== f) {
									r = void 0, J._remove(m, o);
									var g = _c(i);
									return J._set(n, g, a, o, s, c), l;
								}
							}
							sc({
								value: u,
								serialized: p,
								writtenValue: void 0
							}, () => J._set(n, u, a, o, s, c)) ? (q && q.value === i && (q.serializedCookie = p), r = {
								name: n,
								serialized: p,
								serializedMetadata: f,
								days: a,
								cross_subdomain: o,
								is_secure: s
							}) : r = void 0;
						} else q && q.value === i && (q.serializedCookie = "");
					} catch (e) {
						r = void 0, Y._error(e);
					}
					return l;
				},
				_remove(e, t) {
					r?.name === e && (r = void 0);
					try {
						c?.localStorage.removeItem(e), J._remove(e, t), J._remove(mc(e), t);
					} catch (e) {
						Y._error(e);
					}
				}
			});
		}(e.cookie_persisted_properties || [], e.cookieWinsOnConflict, () => !!this._disabled), r = !1, i = !1, a = e.persistence.toLowerCase();
		return a === "localstorage" && Y._is_supported() ? (t = Y, i = !0) : a === "localstorage+cookie" && n._is_supported() ? (t = n, r = i = !0) : a === "sessionstorage" && X._is_supported() ? t = X : a === "memory" ? t = al : a === "cookie" && J._is_supported() ? (t = J, r = !0) : n._is_supported() ? (t = n, r = i = !0) : J._is_supported() ? (t = J, r = !0) : t = al, this._splitStorageEligible = i, this._storesIdentityInCookie = r, t;
	}
	_groupEntryName(e) {
		return this._name + "__" + e;
	}
	_resolveSplitStorage(e) {
		return this._splitStorageEligible && !!e.split_storage;
	}
	_isCookieOnly() {
		return this._storage === J;
	}
	properties() {
		var e = {};
		return W(this.props, (t, n) => {
			var r = Z(n);
			if (!r || r.exposure === "event") {
				if (r != null && r.shouldSkipFromEventProperties != null && r.shouldSkipFromEventProperties(t)) return;
				e[n] = t;
			}
		}), e;
	}
	load(e) {
		if (e === void 0 && (e = !1), !this._disabled || e) {
			var t = this._config.cookieWinsOnConflict && this._config.persistence.toLowerCase() === "localstorage+cookie", n = t ? Y._parse(this._name) : null, r = {};
			if (t) try {
				W(r = gc(J._parse(this._name)), (e, t) => {
					(R(e) || B(e) || e === "") && delete r[t];
				});
			} catch {}
			var i = this._disabled || this._splitStorageEligible ? void 0 : {
				name: this._name,
				rawValue: void 0,
				hasValue: !1
			}, a = i ? ((e, t) => {
				var n = ls;
				ls = e;
				try {
					return t();
				} finally {
					ls = n;
				}
			})(i, () => this._storage._parse(this._name)) : this._storage._parse(this._name);
			if (a && (this.props = G({}, a)), this._splitStorage && this._loadGroupEntries(), t && a) {
				var o = n?.[pi], s = n?.$user_state ?? "anonymous", c = a[pi], l = a.$user_state ?? "anonymous", u = X._parse(this._name), d = !R(o) || !R(n?.$user_state) || !!u && !L(u);
				if (c !== o || l !== s) {
					d && (this._cookieIdentityChangePending = !0, this._disabled || X._set(gd(this._name), !0));
					var f = G({}, this.props);
					fc.forEach((e) => delete f[e]), d && l === "anonymous" && (s === "identified" || r.$user_state === "anonymous" || !R(o) && c !== o) && (uf(f, r), delete f[O]), this.props = f;
					var p = /* @__PURE__ */ new Set();
					fc.forEach((e) => {
						var t = Z(e)?.storageGroup;
						t && p.add(t);
					}), p.forEach((e) => {
						if (!this._disabled) {
							var t = {};
							W(this.props, (n, r) => {
								Z(r)?.storageGroup === e && (t[r] = n);
							});
							var n = lf(t);
							L(t) ? (Y._remove(this._groupEntryName(e)), this._slotState[e] = {}) : Y._set(this._groupEntryName(e), n) && (this._slotState[e] = {
								persisted: !0,
								fingerprint: this._entryFingerprint(n, e)
							});
						}
					});
				}
			}
			this._ownsSplitStorage && X._get(gd(this._name)) && (this._cookieIdentityChangePending = !0), i && ((a || rf.every((e) => !(e in this.props))) && i.hasValue && !R(i.rawValue) ? this._rememberMetaIdentifierStorageSnapshot(i.rawValue) : this._metaIdentifierStorageSnapshot = void 0);
		}
	}
	_loadGroupEntries() {
		for (var e of au) {
			var t = Y._parse(this._groupEntryName(e));
			if (t && !L(t)) {
				var n = this._slotWriteState(e);
				n.persisted = !0, this._mainCarriesGroupKey(e) || (n.fingerprint = this._entryFingerprint(t, e)), this._groupEntryIsStale(e, t) || G(this.props, t);
			}
		}
	}
	_mainCarriesGroupKey(e) {
		return Object.keys(this.props).some((t) => Z(t)?.storageGroup === e);
	}
	_groupEntryIsStale(e, t) {
		var n = md[e];
		if (!n) return !1;
		var r = t[n], i = this.props[n];
		return V(r) && V(i) && i > r;
	}
	refreshKey(e) {
		this._refreshKeys([e]);
	}
	_refreshKeys(e) {
		if (!this._disabled) {
			var t, n = !1, r = () => (n ||= (t = this._storage._parse(this._name), !0), t);
			e.forEach((e) => {
				if (!this._metaIdentifierChangePending.has(e)) {
					var t = this._splitStorage ? Z(e)?.storageGroup : void 0, n = t ? Y._parse(this._groupEntryName(t)) : r();
					if (n && e in n) this._setProp(e, n[e], !1);
					else {
						if (t) {
							var i = r();
							if (i && e in i) return void this._setProp(e, i[e], !1);
						}
						this._deleteProp(e, !1);
					}
				}
			});
		}
	}
	refreshMetaIdentifiers() {
		this._disabled || (this._usesMetaIdentifierSnapshotRefresh() ? this._refreshMetaIdentifiersIfStorageChanged() : this._refreshKeys(rf));
	}
	_refreshMetaIdentifiersIfStorageChanged() {
		var e = this._storageSnapshot();
		(R(e) || e !== this._metaIdentifierStorageSnapshot) && (this._refreshKeys(rf), this._rememberMetaIdentifierStorageSnapshot(e));
	}
	_rememberMetaIdentifierStorageSnapshot(e) {
		e === void 0 && (e = this._storageSnapshot()), this._metaIdentifierStorageSnapshot = this._metaIdentifierChangePending.size === 0 ? e : void 0;
	}
	_rememberMainSlotMetaIdentifierSnapshot(e) {
		if (z(e)) this._rememberMetaIdentifierStorageSnapshot(e);
		else {
			if (this._splitStorageEligible) {
				var t = this._slotState[Q]?.storageValue;
				if (z(t) || B(t)) return void this._rememberMetaIdentifierStorageSnapshot(t);
			}
			this._rememberMetaIdentifierStorageSnapshot();
		}
	}
	refreshMetaIdentifiersBeforeCapture() {
		this._disabled || this._cookieSyncSuppressed || (this._usesMetaIdentifierSnapshotRefresh() || this._adoptMetaIdentifiersFromCookie(), this._refreshMetaIdentifiersIfStorageChanged());
	}
	_usesMetaIdentifierSnapshotRefresh() {
		return this._ownsSplitStorage && (this._storage === J || this._storage === X || this._storage === al);
	}
	_storageSnapshot() {
		var e = this._storage._get(this._name);
		return z(e) || B(e) ? e : void 0;
	}
	save() {
		if (!this._disabled) {
			var e = this._saveDebounceMs();
			e > 0 ? R(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout(() => {
				this._pendingSaveTimer = void 0, this._writeNow();
			}, e)) : this._writeNow();
		}
	}
	flush() {
		R(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow());
	}
	_writeNow(e) {
		if (e === void 0 && (e = !1), !(this._disabled || this._cookieSyncSuppressed && !e)) {
			var t = { observed: !1 };
			if (!e) {
				var n = this._syncCookieProperties(this._config);
				n.observed && (t = {
					observed: !0,
					value: n.cookieValue,
					metadataValue: n.metadataValue
				}), this._usesMetaIdentifierSnapshotRefresh() && this.refreshMetaIdentifiers();
			}
			var r = !e && !this._storageMigrationInProgress;
			r || (this._crossTabFeatureFlagIdentityMismatch = !1);
			var i = !!r && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
			if (this._crossTabFeatureFlagIdentityMismatch) this._config.debug && U.warn("skipping persistence write because storage belongs to a different distinct ID");
			else {
				if (!e) {
					var a = this._adoptMetaIdentifiersFromCookie();
					a.observed && (t = a);
				}
				if (this._splitStorage) return this._writeNowSplit(t), void (i && this._crossTabFeatureFlagHandlers.forEach((e) => e()));
				var o = this._writeEntry(this._storage, this._name, this.props, Q, t);
				o.result === "written" && (this._rememberCurrentCookieProperties(this.props), this._rememberMetaIdentifierCookieValue(this.props, o.serializedCookie)), o.result !== "failed" && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), o.result === "written" && this._rememberMainSlotMetaIdentifierSnapshot(o.writtenValue), i && this._crossTabFeatureFlagHandlers.forEach((e) => e());
			}
		}
	}
	_writeNowSplit(e) {
		var t = this, n = this._partitionProps(), r = n.main, i = n.groups, a = this._writeEntry(this._storage, this._name, r, Q, e);
		a.result === "written" && (this._rememberCurrentCookieProperties(r), this._rememberMetaIdentifierCookieValue(r, a.serializedCookie)), a.result !== "failed" && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), tf.forEach((e) => {
			var t;
			(t = Z(e)) != null && t.storageGroup || this._pendingCrossTabFeatureFlagChanges.delete(e);
		})), a.result === "written" && this._rememberMainSlotMetaIdentifierSnapshot(a.writtenValue);
		var o = function(e) {
			var n, r = i[e];
			if (L(r) && ((n = t._slotState[e]) == null || !n.persisted)) return tf.forEach((n) => {
				Z(n)?.storageGroup === e && t._pendingCrossTabFeatureFlagChanges.delete(n);
			}), 1;
			var a = t._writeEntry(Y, t._groupEntryName(e), r, e);
			a.result !== "failed" && tf.forEach((n) => {
				var r = Z(n);
				r?.storageGroup !== e || a.result !== "written" && r.volatile || t._pendingCrossTabFeatureFlagChanges.delete(n);
			});
		};
		for (var s of au) o(s);
	}
	_partitionProps() {
		var e = {}, t = {
			flags: {},
			surveys: {}
		};
		return W(this.props, (n, r) => {
			var i = Z(r)?.storageGroup;
			i ? t[i][r] = n : e[r] = n;
		}), {
			main: e,
			groups: t
		};
	}
	_entryFingerprintAndSerialized(e, t) {
		if (t === Q) {
			var n = JSON.stringify(e);
			return {
				fingerprint: n + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure,
				serialized: n
			};
		}
		var r = !1, i = {};
		W(e, (e, t) => {
			var n;
			(n = Z(t)) != null && n.volatile ? (r = !0, i[t] = "__volatile__") : i[t] = e;
		});
		var a = JSON.stringify(i);
		return {
			fingerprint: a,
			serialized: r ? void 0 : a
		};
	}
	_entryFingerprint(e, t) {
		return this._entryFingerprintAndSerialized(e, t).fingerprint;
	}
	_writeEntry(e, t, n, r, i) {
		var a = this._slotWriteState(r);
		if (r !== Q && !a.dirty && !R(a.fingerprint)) return { result: "skipped" };
		var o, s, c = n;
		try {
			c = lf(n);
			var l = this._entryFingerprintAndSerialized(c, r);
			if (s = l.serialized, (o = l.fingerprint) === a.fingerprint) return a.dirty = !1, { result: "skipped" };
		} catch {
			s = o = void 0;
		}
		var u = {
			value: c,
			serialized: s,
			writtenValue: void 0,
			observedCookieName: r === Q ? t : void 0,
			observedCookieValue: r === Q ? i?.value : void 0,
			observedCookieMetadataValue: r === Q ? i?.metadataValue : void 0,
			hasObservedCookie: r === Q && !(i == null || !i.observed)
		};
		return sc(u, () => e._set(t, c, this._expire_days, this._cross_subdomain, this._secure, this._config.debug)) ? (a.dirty = !1, r !== Q && (a.persisted = !0), R(o) || (a.fingerprint = o), this._splitStorageEligible && (a.storageValue = R(u.writtenValue) ? Y._get(t) : u.writtenValue), {
			result: "written",
			serializedCookie: u.serializedCookie,
			writtenValue: u.writtenValue
		}) : (this._config.debug && U.warn("failed to persist storage entry \"" + t + "\"; will retry on next save"), { result: "failed" });
	}
	remove(e) {
		var t = (e === void 0 ? {} : e).keepGroupEntries, n = t !== void 0 && t;
		if (this._markAllCrossTabFeatureFlagChangesPending(), R(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this._storage._remove(this._name, !1), this._storage._remove(this._name, !0), !n && this._ownsSplitStorage) for (var r of au) Y._remove(this._groupEntryName(r));
		n ? delete this._slotState[Q] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._lastSeenMetaIdentifierCookieValue = void 0, this._disabled ? this._metaIdentifierStorageSnapshot = void 0 : this._rememberMetaIdentifierStorageSnapshot(null);
	}
	clear() {
		this.remove(), this.props = {}, this._campaign_params_url = void 0;
	}
	register_once(e, t, n) {
		if (I(e)) {
			this.syncCookieProperties(), R(t) && (t = "None"), this._expire_days = R(n) ? this._default_expiry : n;
			var r = !1;
			if (W(e, (e, n) => {
				this.props.hasOwnProperty(n) && this.props[n] !== t || (this._setProp(n, e), r = !0);
			}), r) return this.save(), !0;
		}
		return !1;
	}
	register(e, t) {
		if (I(e)) {
			this.syncCookieProperties(), this._expire_days = R(t) ? this._default_expiry : t;
			var n = !1;
			if (W(e, (t, r) => {
				e.hasOwnProperty(r) && (this.props[r] !== t || I(t) || P(t)) && (this._setProp(r, t), n = !0);
			}), n) return this.save(), !0;
		}
		return !1;
	}
	unregister(e) {
		this.syncCookieProperties();
		var t = typeof e == "string" ? [e] : e, n = !1;
		for (var r of t) r in this.props && (this._deleteProp(r), n = !0);
		n && this.save();
	}
	update_campaign_params() {
		var e = d?.URL;
		if (e !== this._campaign_params_url) {
			var t = function(e, t, n) {
				if (!d) return {};
				var r, i = t ? [...hu, ...n || []] : [], a = id(gu(d.URL, i, fu), e);
				return G((r = {}, W(rd, function(e) {
					var t = ((e) => {
						if (d) {
							var t;
							try {
								t = d.cookie;
							} catch {
								return null;
							}
							return us(t, e);
						}
					})(e);
					r[e] = t || null;
				}), r), a);
			}(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties), n = !L(rs(t));
			return n && this.register(t), this._campaign_params_url = e, n ? t : void 0;
		}
	}
	update_search_keyword() {
		var e;
		this.register((e = d?.referrer) ? od(e) : {});
	}
	update_referrer_info() {
		this.register_once({
			$referrer: ud(),
			$referring_domain: d != null && d.referrer && du(d.referrer)?.host || ld
		}, void 0);
	}
	set_initial_person_info() {
		if (!this.props.$initial_campaign_params && !this.props.$initial_referrer_info && (this.syncCookieProperties(), !{}.hasOwnProperty.call(this.props, "$initial_person_info") || this.props.$initial_person_info === "None")) {
			var e = dd(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
			this.register_once({ [la]: this._storesIdentityInCookie ? {
				r: ef(e.r),
				u: e.u ? ef(e.u) : void 0
			} : e }, void 0);
		}
	}
	get_initial_props() {
		var e = {};
		W([ca, sa], (t) => {
			var n = this.props[t];
			n && W(n, function(t, n) {
				e["$initial_" + re(n)] = t;
			});
		});
		var t = this.props[la];
		return t && G(e, function(e, t, n, r) {
			t === void 0 && (t = !1);
			var i = fd(e, t, n, r), a = {};
			return W(i, function(e, t) {
				a["$initial_" + re(t)] = e;
			}), a;
		}(t, this._config.disable_capture_url_hashes, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties)), e;
	}
	safe_merge(e) {
		return W(this.props, function(t, n) {
			n in e || (e[n] = t);
		}), e;
	}
	update_config(e, t, n) {
		var r = e.persistence !== t.persistence, i = !((e, t) => {
			if (e.length !== t.length) return !1;
			var n = [...e].sort(), r = [...t].sort();
			return n.every((e, t) => e === r[t]);
		})(e.cookie_persisted_properties || [], t.cookie_persisted_properties || []), a = r || i, o = e.cookieWinsOnConflict !== t.cookieWinsOnConflict, s = e.disable_persistence || !!n, c = !!this._disabled && !s;
		s || this._syncCookieProperties(t, c), this._config = e, !s && (r || i || o) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._lastSeenMetaIdentifierCookieValue = void 0, this._syncCookieProperties(E({}, e, { cookie_persisted_properties: t.cookie_persisted_properties }), c));
		var l = a || o ? this._buildStorage(e) : this._storage;
		this._truncateExistingPersonInfoForCookie();
		var u = this._resolveSplitStorage(e), d = a || u !== this._splitStorage, f = !s && (d || e.cross_subdomain_cookie !== this._cross_subdomain || e.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(c);
		this._storageMigrationInProgress = d;
		try {
			if (this._default_expiry = this._expire_days = e.cookie_expiration, this.set_disabled(s), this.set_cross_subdomain(e.cross_subdomain_cookie), this.set_secure(e.secure_cookie), d) {
				var p = this.props;
				this.clear(), this._storage = l, this._splitStorage = u, this.props = p, this.save();
			} else o && (this._storage = l, s || (delete this._slotState[Q], this._writeNow()));
		} finally {
			this._storageMigrationInProgress = !1, f && this._endCookieSyncSuppression();
		}
	}
	_truncateExistingPersonInfoForCookie() {
		var e = this.props[la];
		if (this._storesIdentityInCookie && I(e) && typeof e.r == "string") {
			var t = ef(e.r), n = typeof e.u == "string" ? ef(e.u) : e.u;
			t === e.r && n === e.u || this._setProp(la, E({}, e, {
				r: t,
				u: n
			}));
		}
	}
	set_disabled(e) {
		this._disabled = e, this._disabled ? this.remove() : this.save();
	}
	set_cross_subdomain(e) {
		e !== this._cross_subdomain && (this._cross_subdomain = e, this.remove({ keepGroupEntries: !0 }), this.save());
	}
	set_secure(e) {
		e !== this._secure && (this._secure = e, this.remove({ keepGroupEntries: !0 }), this.save());
	}
	set_event_timer(e, t) {
		var n = this.props.__timers || {};
		n[e] = t, this._setProp(ta, n), this.save();
	}
	remove_event_timer(e) {
		var t = this.props.__timers || {}, n = t[e];
		return R(n) || (delete t[e], this._setProp(ta, t), this.save()), n;
	}
	get_property(e) {
		return this.props[e];
	}
	set_property(e, t) {
		this._setProp(e, t), this.save();
	}
	_setProp(e, t, n) {
		var r;
		n === void 0 && (n = !0);
		var i = this.props[e];
		this.props[e] = t, n && (e !== "distinct_id" && e !== "$user_state" || i === t || (this._localIdentityChangePending = !0), af(e) && !of(i, t) && this._metaIdentifierChangePending.add(e), this._markPendingCrossTabFeatureFlagChanges(e, i, t), (r = Z(e)) != null && r.volatile || this._markGroupDirty(e));
	}
	_deleteProp(e, t) {
		t === void 0 && (t = !0), delete this.props[e], t && (nf(e) && this._setCrossTabFeatureFlagChangesPending(e, !0), af(e) && this._metaIdentifierChangePending.add(e), this._markGroupDirty(e));
	}
	_markGroupDirty(e) {
		var t = Z(e)?.storageGroup;
		t && (this._slotWriteState(t).dirty = !0);
	}
	_slotWriteState(e) {
		return this._slotState[e] || (this._slotState[e] = {});
	}
}, ff = {
	SHOWN: "survey shown",
	DISMISSED: "survey dismissed",
	SENT: "survey sent",
	ABANDONED: "survey abandoned"
}, pf = {
	SURVEY_ID: "$survey_id",
	SURVEY_NAME: "$survey_name",
	SURVEY_RESPONSE: "$survey_response",
	SURVEY_ITERATION: "$survey_iteration",
	SURVEY_ITERATION_START_DATE: "$survey_iteration_start_date",
	SURVEY_PARTIALLY_COMPLETED: "$survey_partially_completed",
	SURVEY_SUBMISSION_ID: "$survey_submission_id",
	SURVEY_QUESTIONS: "$survey_questions",
	SURVEY_COMPLETED: "$survey_completed",
	PRODUCT_TOUR_ID: "$product_tour_id",
	SURVEY_LAST_SEEN_DATE: "$survey_last_seen_date",
	SURVEY_LANGUAGE: "$survey_language"
};
function mf(e) {
	var t = !0;
	return { dispose() {
		if (t) {
			t = !1;
			var n = e();
			n && F(n.then) && n.then(void 0, () => {});
		}
	} };
}
var hf = es("[RateLimiter]"), gf = class {
	constructor(e) {
		this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = (e) => {
			var t = e.text;
			if (t && t.length) try {
				(JSON.parse(t).quota_limited || []).forEach((e) => {
					hf.info((e || "events") + " is quota limited."), this.serverLimits[e] = (/* @__PURE__ */ new Date()).getTime() + 6e4;
				});
			} catch (e) {
				hf.warn("could not rate limit - continuing. Error: \"" + e?.message + "\"", { text: t });
			}
		}, this.instance = e, this.lastEventRateLimited = this.clientRateLimitContext(!0).isRateLimited;
	}
	get captureEventsPerSecond() {
		return this.instance.config.rate_limiting?.events_per_second || 10;
	}
	get captureEventsBurstLimit() {
		return Math.max(this.instance.config.rate_limiting?.events_burst_limit || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond);
	}
	get isClientRateLimited() {
		return 1 > this._refilledBucket().tokens;
	}
	clientRateLimitContext(e) {
		var t;
		e === void 0 && (e = !1);
		var n = this._refilledBucket(), r = 1 > n.tokens;
		if (r || e || (n.tokens = Math.max(0, n.tokens - 1)), r && !e) {
			var i = (V(n.dropped) ? n.dropped : 0) + 1;
			n.dropped = i, !this.lastEventRateLimited && this._captureWarning(i) && (n.dropped = 0);
		}
		return this.lastEventRateLimited = r, (t = this.instance.persistence) == null || t.set_property(oa, n), {
			isRateLimited: r,
			remainingTokens: n.tokens
		};
	}
	_refilledBucket() {
		var e = this.captureEventsBurstLimit, t = this.captureEventsPerSecond, n = (/* @__PURE__ */ new Date()).getTime(), r = this.instance.persistence?.get_property(oa), i = r ? E({}, r) : {
			tokens: e,
			last: n
		};
		return i.tokens += Math.max(0, n - i.last) / 1e3 * t, i.last = Math.max(i.last, n), i.tokens > e && (i.tokens = e), i;
	}
	_isPropertyAllowed(e) {
		var t = this.instance.config.property_denylist;
		return !P(t) || !t.includes(e);
	}
	_triggeringPage() {
		if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && f != null && f.pathname) return "" + (f.origin ?? "") + f.pathname;
	}
	_captureWarning(e) {
		var t, n = this.captureEventsBurstLimit, r = this.captureEventsPerSecond, i = this._triggeringPage(), a = this._isPropertyAllowed("$session_id") ? (t = this.instance).get_session_id?.call(t) : void 0, o = [
			e + " event(s) dropped since the last warning",
			i ? "triggered on " + i : void 0,
			a ? "session " + a : void 0
		].filter(Boolean).join(", ");
		return !!this.instance.capture("$$client_ingestion_warning", { $$client_ingestion_warning_message: "posthog-js client rate limited: " + o + ". Config is set to " + r + " events per second and " + n + " events burst limit." }, { skip_client_rate_limiting: !0 });
	}
	isServerRateLimited(e) {
		var t = this.serverLimits[e || "events"] || !1;
		return !1 !== t && (/* @__PURE__ */ new Date()).getTime() < t;
	}
}, _f = es("[RemoteConfig]"), ep = class {
	constructor(e) {
		this._instance = e;
	}
	get remoteConfig() {
		var e;
		return (e = y._POSTHOG_REMOTE_CONFIG) == null || (e = e[this._instance.config.token]) == null ? void 0 : e.config;
	}
	_loadRemoteConfigJs(e) {
		var t = b(this._instance);
		t ? t(this._instance, "remote-config", () => e(this.remoteConfig)) : e();
	}
	_loadRemoteConfigJSON(e) {
		var t = this._instance.__pending_remote_config_callbacks;
		if (t) t.push(e);
		else {
			var n = [e];
			this._instance.__pending_remote_config_callbacks = n;
			try {
				this._instance._send_request({
					method: "GET",
					url: this._instance.requestRouter.endpointFor("assets", "/array/" + this._instance.config.token + "/config"),
					batchKey: "remote_config",
					fireCallbackOnDrop: !0,
					callback: (e) => {
						this._instance.__pending_remote_config_callbacks = void 0, n.forEach((t) => t(e));
					}
				});
			} catch (e) {
				throw this._instance.__pending_remote_config_callbacks = void 0, e;
			}
		}
	}
	load() {
		try {
			if (this.remoteConfig) return _f.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
			if (this._instance._shouldDisableFlags()) return void _f.warn("Remote config is disabled. Falling back to local config.");
			if (!this._instance.config.opt_in_site_apps) return void this._loadRemoteConfigJSON((e) => {
				this._onRemoteConfig(e.json, e);
			});
			this._loadRemoteConfigJs((e) => {
				if (!e) return _f.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((e) => {
					this._onRemoteConfig(e.json, e);
				});
				this._onRemoteConfig(e);
			});
		} catch (e) {
			_f.error("Error loading remote config", e), this._onRemoteConfig();
		}
	}
	_onRemoteConfig(e, t) {
		!e && t && (t.statusCode === 0 ? t.error || _f.warn("Failed to fetch remote config from PostHog.") : _f.error("Failed to fetch remote config from PostHog."));
		try {
			this._instance._onRemoteConfig(e ? {
				ok: !0,
				config: e
			} : { ok: !1 });
		} catch (e) {
			_f.error("Error applying remote config", e);
		}
		if (!1 !== e?.hasFeatureFlags && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
			var n;
			(n = this._instance.featureFlags) == null || n.ensureFlagsLoaded();
		} catch (e) {
			_f.error("Error loading feature flags", e);
		}
	}
}, tp = Uint8Array, np = Uint16Array, rp = Uint32Array, ip = new tp([
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	1,
	1,
	1,
	1,
	2,
	2,
	2,
	2,
	3,
	3,
	3,
	3,
	4,
	4,
	4,
	4,
	5,
	5,
	5,
	5,
	0,
	0,
	0,
	0
]), ap = new tp([
	0,
	0,
	0,
	0,
	1,
	1,
	2,
	2,
	3,
	3,
	4,
	4,
	5,
	5,
	6,
	6,
	7,
	7,
	8,
	8,
	9,
	9,
	10,
	10,
	11,
	11,
	12,
	12,
	13,
	13,
	0,
	0
]), op = new tp([
	16,
	17,
	18,
	0,
	8,
	7,
	9,
	6,
	10,
	5,
	11,
	4,
	12,
	3,
	13,
	2,
	14,
	1,
	15
]), sp = function(e, t) {
	for (var n = new np(31), r = 0; 31 > r; ++r) n[r] = t += 1 << e[r - 1];
	var i = new rp(n[30]);
	for (r = 1; 30 > r; ++r) for (var a = n[r]; n[r + 1] > a; ++a) i[a] = a - n[r] << 5 | r;
	return [n, i];
}, cp = sp(ip, 2), lp = cp[1];
cp[0][28] = 258, lp[258] = 28;
for (var up = sp(ap, 0)[1], dp = new np(32768), $ = 0; 32768 > $; ++$) {
	var fp = (43690 & $) >>> 1 | (21845 & $) << 1;
	dp[$] = ((65280 & (fp = (61680 & (fp = (52428 & fp) >>> 2 | (13107 & fp) << 2)) >>> 4 | (3855 & fp) << 4)) >>> 8 | (255 & fp) << 8) >>> 1;
}
var pp = function(e, t, n) {
	for (var r = e.length, i = 0, a = new np(t); r > i; ++i) ++a[e[i] - 1];
	var o, s = new np(t);
	for (i = 0; t > i; ++i) s[i] = s[i - 1] + a[i - 1] << 1;
	if (n) {
		o = new np(1 << t);
		var c = 15 - t;
		for (i = 0; r > i; ++i) if (e[i]) for (var l = i << 4 | e[i], u = t - e[i], d = s[e[i] - 1]++ << u, f = d | (1 << u) - 1; f >= d; ++d) o[dp[d] >>> c] = l;
	} else for (o = new np(r), i = 0; r > i; ++i) o[i] = dp[s[e[i] - 1]++] >>> 15 - e[i];
	return o;
}, mp = new tp(288);
for ($ = 0; 144 > $; ++$) mp[$] = 8;
for ($ = 144; 256 > $; ++$) mp[$] = 9;
for ($ = 256; 280 > $; ++$) mp[$] = 7;
for ($ = 280; 288 > $; ++$) mp[$] = 8;
var hp = new tp(32);
for ($ = 0; 32 > $; ++$) hp[$] = 5;
var gp = pp(mp, 9, 0), _p = pp(hp, 5, 0), em = function(e) {
	return (e / 8 | 0) + (7 & e && 1);
}, tm = function(e, t, n) {
	(t == null || 0 > t) && (t = 0), (n == null || n > e.length) && (n = e.length);
	var r = new (e instanceof np ? np : e instanceof rp ? rp : tp)(n - t);
	return r.set(e.subarray(t, n)), r;
}, nm = function(e, t, n) {
	var r = t / 8 | 0;
	e[r] |= n <<= 7 & t, e[r + 1] |= n >>> 8;
}, rm = function(e, t, n) {
	var r = t / 8 | 0;
	e[r] |= n <<= 7 & t, e[r + 1] |= n >>> 8, e[r + 2] |= n >>> 16;
}, im = function(e, t) {
	for (var n = [], r = 0; e.length > r; ++r) e[r] && n.push({
		s: r,
		f: e[r]
	});
	var i = n.length, a = n.slice();
	if (!i) return [new tp(0), 0];
	if (i == 1) {
		var o = new tp(n[0].s + 1);
		return o[n[0].s] = 1, [o, 1];
	}
	n.sort(function(e, t) {
		return e.f - t.f;
	}), n.push({
		s: -1,
		f: 25001
	});
	var s = n[0], c = n[1], l = 0, u = 1, d = 2;
	for (n[0] = {
		s: -1,
		f: s.f + c.f,
		l: s,
		r: c
	}; u != i - 1;) s = n[n[d].f > n[l].f ? l++ : d++], c = n[l != u && n[d].f > n[l].f ? l++ : d++], n[u++] = {
		s: -1,
		f: s.f + c.f,
		l: s,
		r: c
	};
	var f = a[0].s;
	for (r = 1; i > r; ++r) a[r].s > f && (f = a[r].s);
	var p = new np(f + 1), m = am(n[u - 1], p, 0);
	if (m > t) {
		r = 0;
		var h = 0, g = m - t, _ = 1 << g;
		for (a.sort(function(e, t) {
			return p[t.s] - p[e.s] || e.f - t.f;
		}); i > r; ++r) {
			var v = a[r].s;
			if (t >= p[v]) break;
			h += _ - (1 << m - p[v]), p[v] = t;
		}
		for (h >>>= g; h > 0;) {
			var y = a[r].s;
			t > p[y] ? h -= 1 << t - p[y]++ - 1 : ++r;
		}
		for (; r >= 0 && h; --r) {
			var b = a[r].s;
			p[b] == t && (--p[b], ++h);
		}
		m = t;
	}
	return [new tp(p), m];
}, am = function(e, t, n) {
	return e.s == -1 ? Math.max(am(e.l, t, n + 1), am(e.r, t, n + 1)) : t[e.s] = n;
}, om = function(e) {
	for (var t = e.length; t && !e[--t];);
	for (var n = new np(++t), r = 0, i = e[0], a = 1, o = function(e) {
		n[r++] = e;
	}, s = 1; t >= s; ++s) if (e[s] == i && s != t) ++a;
	else {
		if (!i && a > 2) {
			for (; a > 138; a -= 138) o(32754);
			a > 2 && (o(a > 10 ? a - 11 << 5 | 28690 : a - 3 << 5 | 12305), a = 0);
		} else if (a > 3) {
			for (o(i), --a; a > 6; a -= 6) o(8304);
			a > 2 && (o(a - 3 << 5 | 8208), a = 0);
		}
		for (; a--;) o(i);
		a = 1, i = e[s];
	}
	return [n.subarray(0, r), t];
}, sm = function(e, t) {
	for (var n = 0, r = 0; t.length > r; ++r) n += e[r] * t[r];
	return n;
}, cm = function(e, t, n) {
	var r = n.length, i = em(t + 2);
	e[i] = 255 & r, e[i + 1] = r >>> 8, e[i + 2] = 255 ^ e[i], e[i + 3] = 255 ^ e[i + 1];
	for (var a = 0; r > a; ++a) e[i + a + 4] = n[a];
	return 8 * (i + 4 + r);
}, lm = function(e, t, n, r, i, a, o, s, c, l, u) {
	nm(t, u++, n), ++i[256];
	for (var d = im(i, 15), f = d[0], p = d[1], m = im(a, 15), h = m[0], g = m[1], _ = om(f), v = _[0], y = _[1], b = om(h), x = b[0], S = b[1], C = new np(19), w = 0; v.length > w; ++w) C[31 & v[w]]++;
	for (w = 0; x.length > w; ++w) C[31 & x[w]]++;
	for (var T = im(C, 7), E = T[0], D = T[1], O = 19; O > 4 && !E[op[O - 1]]; --O);
	var k, A, j, ee, M = l + 5 << 3, te = sm(i, mp) + sm(a, hp) + o, ne = sm(i, f) + sm(a, h) + o + 14 + 3 * O + sm(C, E) + (2 * C[16] + 3 * C[17] + 7 * C[18]);
	if (te >= M && ne >= M) return cm(t, u, e.subarray(c, c + l));
	if (nm(t, u, 1 + (te > ne)), u += 2, te > ne) {
		k = pp(f, p, 0), A = f, j = pp(h, g, 0), ee = h;
		var N = pp(E, D, 0);
		for (nm(t, u, y - 257), nm(t, u + 5, S - 1), nm(t, u + 10, O - 4), u += 14, w = 0; O > w; ++w) nm(t, u + 3 * w, E[op[w]]);
		u += 3 * O;
		for (var re = [v, x], ie = 0; 2 > ie; ++ie) {
			var ae = re[ie];
			for (w = 0; ae.length > w; ++w) nm(t, u, N[oe = 31 & ae[w]]), u += E[oe], oe > 15 && (nm(t, u, ae[w] >>> 5 & 127), u += ae[w] >>> 12);
		}
	} else k = gp, A = mp, j = _p, ee = hp;
	for (w = 0; s > w; ++w) if (r[w] > 255) {
		var oe;
		rm(t, u, k[257 + (oe = r[w] >>> 18 & 31)]), u += A[oe + 257], oe > 7 && (nm(t, u, r[w] >>> 23 & 31), u += ip[oe]);
		var P = 31 & r[w];
		rm(t, u, j[P]), u += ee[P], P > 3 && (rm(t, u, r[w] >>> 5 & 8191), u += ap[P]);
	} else rm(t, u, k[r[w]]), u += A[r[w]];
	return rm(t, u, k[256]), u + A[256];
}, um = new rp([
	65540,
	131080,
	131088,
	131104,
	262176,
	1048704,
	1048832,
	2114560,
	2117632
]), dm = new tp(0), fm = function() {
	for (var e = new rp(256), t = 0; 256 > t; ++t) {
		for (var n = t, r = 9; --r;) n = (1 & n && 0xedb88320) ^ n >>> 1;
		e[t] = n;
	}
	return e;
}(), pm = function(e, t, n) {
	for (; n; ++t) e[t] = n, n >>>= 8;
}, mm = !!m || !!p, hm = /* @__PURE__ */ new WeakMap(), gm = "text/plain", _m = 0, eh = !1, th = (e, t) => {
	var n = e.split("#"), r = n[1], i = n[0].split("?"), a = i[0], o = i[1];
	if (!o) return e;
	var s = o.split("&").filter((e) => e.split("=")[0] !== t).join("&");
	return a + (s ? "?" + s : "") + (r ? "#" + r : "");
}, nh = function(e, t, n) {
	n === void 0 && (n = !0);
	var r = e.indexOf("#"), i = r === -1 ? "" : e.slice(r), a = r === -1 ? e : e.slice(0, r), o = a.indexOf("?"), s = o === -1 ? a : a.slice(0, o), c = o === -1 ? "" : a.slice(o + 1), l = E({}, t), u = c.split("&").filter((e) => e !== "").map((e) => {
		var t = e.indexOf("="), r = t === -1 ? e : e.slice(0, t), i = n ? l[r] : void 0;
		return delete l[r], ce(i) ? e : r + "=" + i;
	}), d = function(e, t) {
		var n, r;
		t === void 0 && (t = "&");
		var i = [];
		return W(e, function(e, t) {
			R(e) || R(t) || t === "undefined" || (n = encodeURIComponent(e instanceof File ? e.name : e.toString()), r = encodeURIComponent(t), i[i.length] = r + "=" + n);
		}), i.join(t);
	}(l);
	return d && u.push(d), "" + (u.length > 0 ? s + "?" + u.join("&") : s) + i;
}, rh = (e) => {
	if (e._encodedBody) return e._encodedBody;
	var t = e.data, n = e.compression;
	if (t) {
		if (n === M.GZipJS) {
			var r = function(e, t) {
				t === void 0 && (t = {});
				var n = function() {
					var e = 0xffffffff;
					return {
						p(t) {
							for (var n = e, r = 0; t.length > r; ++r) n = fm[255 & n ^ t[r]] ^ n >>> 8;
							e = n;
						},
						d() {
							return 0xffffffff ^ e;
						}
					};
				}(), r = e.length;
				n.p(e);
				var i, a, o, s, c, l, u = (s = 10 + ((i = t).filename && i.filename.length + 1 || 0), c = 8, function(e, t, n, r, i, a) {
					var o = e.length, s = new tp(r + o + 5 * (1 + Math.floor(o / 7e3)) + i), c = s.subarray(r, s.length - i), l = 0;
					if (!t || 8 > o) for (var u = 0; o >= u; u += 65535) {
						var d = u + 65535;
						o > d ? l = cm(c, l, e.subarray(u, d)) : (c[u] = a, l = cm(c, l, e.subarray(u, o)));
					}
					else {
						for (var f = um[t - 1], p = f >>> 13, m = 8191 & f, h = (1 << n) - 1, g = new np(32768), _ = new np(h + 1), v = Math.ceil(n / 3), y = 2 * v, b = function(t) {
							return (e[t] ^ e[t + 1] << v ^ e[t + 2] << y) & h;
						}, x = new rp(25e3), S = new np(288), C = new np(32), w = 0, T = 0, E = (u = 0, 0), D = 0, O = 0; o > u; ++u) {
							var k = b(u), A = 32767 & u, j = _[k];
							if (g[A] = j, _[k] = A, u >= D) {
								var ee = o - u;
								if ((w > 7e3 || E > 24576) && ee > 423) {
									l = lm(e, c, 0, x, S, C, T, E, O, u - O, l), E = w = T = 0, O = u;
									for (var M = 0; 286 > M; ++M) S[M] = 0;
									for (M = 0; 30 > M; ++M) C[M] = 0;
								}
								var te = 2, ne = 0, N = m, re = A - j & 32767;
								if (ee > 2 && k == b(u - re)) for (var ie = Math.min(p, ee) - 1, ae = Math.min(32767, u), oe = Math.min(258, ee); ae >= re && --N && A != j;) {
									if (e[u + te] == e[u + te - re]) {
										for (var P = 0; oe > P && e[u + P] == e[u + P - re]; ++P);
										if (P > te) {
											if (te = P, ne = re, P > ie) break;
											var F = Math.min(re, P - 2), I = 0;
											for (M = 0; F > M; ++M) {
												var L = u - re + M + 32768 & 32767, R = L - g[L] + 32768 & 32767;
												R > I && (I = R, j = L);
											}
										}
									}
									re += (A = j) - (j = g[A]) + 32768 & 32767;
								}
								if (ne) {
									x[E++] = 268435456 | lp[te] << 18 | up[ne];
									var z = 31 & lp[te], se = 31 & up[ne];
									T += ip[z] + ap[se], ++S[257 + z], ++C[se], D = u + te, ++w;
								} else x[E++] = e[u], ++S[e[u]];
							}
						}
						l = lm(e, c, a, x, S, C, T, E, O, u - O, l), a || (l = cm(c, l, dm));
					}
					return tm(s, 0, r + em(l) + i);
				}(a = e, (o = t).level == null ? 6 : o.level, o.mem == null ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(a.length)))) : 12 + o.mem, s, c, !l)), d = u.length;
				return function(e, t) {
					var n = t.filename;
					if (e[0] = 31, e[1] = 139, e[2] = 8, e[8] = 2 > t.level ? 4 : t.level == 9 ? 2 : 0, e[9] = 3, t.mtime != 0 && pm(e, 4, Math.floor(new Date(t.mtime || Date.now()) / 1e3)), n) {
						e[3] = 8;
						for (var r = 0; n.length >= r; ++r) e[r + 10] = n.charCodeAt(r);
					}
				}(u, t), pm(u, d - 8, n.d()), pm(u, d - 4, r), u;
			}(function(e) {
				var t = e.length;
				if (typeof TextEncoder < "u") return new TextEncoder().encode(e);
				for (var n = new tp(e.length + (e.length >>> 1)), r = 0, i = function(e) {
					n[r++] = e;
				}, a = 0; t > a; ++a) {
					if (r + 5 > n.length) {
						var o = new tp(r + 8 + (t - a << 1));
						o.set(n), n = o;
					}
					var s = e.charCodeAt(a);
					128 > s ? i(s) : (2048 > s ? i(192 | s >>> 6) : (s > 55295 && 57344 > s ? (i(240 | (s = 65536 + (0xffc00 & s) | 1023 & e.charCodeAt(++a)) >>> 18), i(128 | s >>> 12 & 63)) : i(224 | s >>> 12), i(128 | s >>> 6 & 63)), i(128 | 63 & s));
				}
				return tm(n, 0, r);
			}(_u(t)), { mtime: 0 });
			return {
				contentType: gm,
				body: r.buffer.slice(r.byteOffset, r.byteOffset + r.byteLength),
				estimatedSize: r.byteLength
			};
		}
		if (n === M.Base64) {
			var i = function(e) {
				return e && btoa(encodeURIComponent(e).replace(/%([0-9A-F]{2})/g, (e, t) => String.fromCharCode(parseInt(t, 16))));
			}(_u(t)), a = e.transport === "sendBeacon", o = a ? i : ((e) => "data=" + encodeURIComponent(typeof e == "string" ? e : _u(e)))(i);
			return {
				contentType: a ? gm : "application/x-www-form-urlencoded",
				body: o,
				estimatedSize: new Blob([o]).size
			};
		}
		var s = _u(t);
		return {
			contentType: "application/json",
			body: s,
			estimatedSize: new Blob([s]).size
		};
	}
}, ih = (e) => {
	var t, n, r = () => e.transport === "sendBeacon" ? {
		url: nh(e.url, { compression: M.Base64 }),
		encodedBody: rh(E({}, e, {
			compression: M.Base64,
			_encodedBody: void 0
		}))
	} : {
		url: th(e.url, "compression"),
		encodedBody: rh(E({}, e, {
			compression: void 0,
			_encodedBody: void 0
		}))
	};
	try {
		t = rh(e);
	} catch (t) {
		if (lo(e.compression, ed(e.url, "compression"))) return U.error("Failed to gzip request body, sending uncompressed payload", t), r();
		throw t;
	}
	return t && lo(e.compression, ed(e.url, "compression")) && !((n = t.body) instanceof ArrayBuffer ? co(new Uint8Array(n)) : ArrayBuffer.isView(n) && co(new Uint8Array(n.buffer, n.byteOffset, n.byteLength))) ? (eh = !0, r()) : {
		url: e.url,
		encodedBody: t
	};
}, ah = (e) => {
	try {
		return ih(e);
	} catch (t) {
		U.error(t), e.callback == null || e.callback({
			statusCode: 0,
			error: t
		});
	}
}, oh = function() {
	var e = a(function* (e) {
		var t = yield function(e, t, n) {
			return go.apply(this, arguments);
		}(_u(e.data), s.DEBUG, { rethrow: !0 });
		if (!t) return e;
		var n = yield t.arrayBuffer();
		return E({}, e, { _encodedBody: {
			contentType: gm,
			body: n,
			estimatedSize: n.byteLength
		} });
	});
	return function(t) {
		return e.apply(this, arguments);
	};
}(), sh = (e) => si("AbortError", "PostHog request timed out" + (e ? " after " + e + "ms" : "")), ch = /Failed to fetch|NetworkError|Load failed/i, lh = (e) => e?.name === "TypeError" && ch.test(e?.message || ""), uh = (e) => {
	try {
		var t = function(e, t, n) {
			if (t === void 0 && (t = Date.now()), n === void 0 && (n = 3e5), typeof e == "string" && e) {
				var r = e.trim(), i = /^\d+\s*,/.test(r) ? r.slice(0, r.indexOf(",")).trim() : r;
				if (/^\d+$/.test(i)) {
					var a = 1e3 * Math.min(Number(i), n / 1e3);
					return a > 0 ? a : void 0;
				}
				if (/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(i)) {
					var o = /^\w{3} \w{3} /.test(i) ? i + " GMT" : i, s = Date.parse(o) - t;
					if (Number.isFinite(s) && s > 0) return Math.min(s, n);
				}
			}
		}(e());
		return R(t) ? void 0 : Math.min(t, 3e4);
	} catch {}
}, dh = (e) => {
	var t = ah(e);
	if (t) {
		var n = new m();
		hm.set(n, !0);
		var r = t.url, i = t.encodedBody;
		n.open(e.method || "GET", r, !0);
		var a = i ?? {}, o = a.contentType, s = a.body;
		W(e.headers, function(e, t) {
			n.setRequestHeader(t, e);
		}), o && n.setRequestHeader("Content-Type", o), e.timeout && (n.timeout = e.timeout);
		var c = !1;
		n.ontimeout = () => {
			c = !0;
		}, n.onloadend = () => {
			if (c) {
				var t = sh(e.timeout);
				U.warn(t), e.callback == null || e.callback({
					statusCode: 0,
					error: t
				});
			} else {
				var r = {
					statusCode: n.status,
					text: n.responseText
				};
				if (n.status === 200) try {
					r.json = JSON.parse(n.responseText);
				} catch {}
				e.callback == null || e.callback(r, uh(() => n.getResponseHeader("Retry-After")));
			}
		}, e.onSend == null || e.onSend(r), n.send(s);
	}
}, fh = (e) => {
	var t = ah(e);
	if (t) {
		var n = t.url, r = t.encodedBody ?? {}, i = r.contentType, a = r.body, o = r.estimatedSize, s = new Headers();
		W(e.headers, function(e, t) {
			s.append(t, e);
		}), i && s.append("Content-Type", i);
		var l = null, u = !1;
		if (h) {
			var d = new h();
			l = {
				signal: d.signal,
				timeout: setTimeout(() => {
					u = !0;
					try {
						d.abort(sh(e.timeout));
					} catch (e) {
						_(e);
					}
				}, e.timeout)
			};
		}
		var m, g = !1, _ = (t) => {
			g || (g = !0, u && t?.name === "AbortError" || lh(t) ? U.warn(t) : U.error(t), e.callback == null || e.callback({
				statusCode: 0,
				error: t
			}));
		}, v = 0, y = () => {
			_m -= v, v = 0, l && clearTimeout(l.timeout);
		};
		try {
			var b = E({
				method: e?.method || "GET",
				headers: s
			}, (m = f?.origin) && m !== "null" && m === c?.origin ? { referrer: m + "/" } : { referrerPolicy: "strict-origin" }, {
				body: a,
				signal: l?.signal
			}, e.fetchOptions);
			e.onSend == null || e.onSend(n);
			var x = o ?? (R(a) ? 0 : void 0);
			b.keepalive = b.method === "POST" && !e._keepaliveDisabled && !1 !== b.keepalive && b.body === a && !R(x) && x >= 0 && 52428.8 > _m + x, b.keepalive && (_m += v = x), p(n, b).then((t) => t.text().then((n) => {
				if (!g) {
					var r = {
						statusCode: t.status,
						text: n
					};
					if (t.status === 200) try {
						r.json = JSON.parse(n);
					} catch (e) {
						U.error(e);
					}
					g = !0, y(), e.callback == null || e.callback(r, uh(() => t.headers.get("Retry-After")));
				}
			})).catch((e) => {
				y(), _(e);
			}).finally(y);
		} catch (e) {
			y(), _(e);
		}
	}
}, ph = (e) => {
	try {
		var t = ih(e), n = t.url, r = t.encodedBody ?? {}, i = r.body, a = r.estimatedSize;
		if (!i) return;
		var o = i instanceof Blob ? i : new Blob([i], { type: r.contentType });
		if (u.sendBeacon(n, o)) return;
		var s = P(e.data) ? e.data : e.data?.batch;
		if (P(s) && s.length > 1 && (a ?? 0) > 16384) {
			var c = Math.ceil(s.length / 2), l = (t) => P(e.data) ? t : E({}, e.data, { batch: t });
			ph(E({}, e, { data: l(s.slice(0, c)) })), ph(E({}, e, { data: l(s.slice(c)) }));
			return;
		}
		U.warn("Beacon of ~" + (a ?? 0) + " bytes was rejected by the browser, falling back to " + (p ? "fetch" : "XHR")), p ? fh(E({}, e, { _keepaliveDisabled: !0 })) : dh(e);
	} catch (e) {
		U.warn("Beacon send failed", e);
	}
}, mh = (e, t, n, r) => {
	var i = r === "query" ? t === "POST" ? "sent_at" : "_" : void 0;
	return nh(n === M.GZipJS ? th(e, "compression") : e, E({}, i ? { [i]: Date.now().toString() } : {}, n === M.GZipJS ? {} : { compression: n }));
}, hh = (() => {
	var e = [];
	return p && e.push({
		transport: "fetch",
		method: fh
	}), m && e.push({
		transport: "XHR",
		method: dh
	}), u != null && u.sendBeacon && e.push({
		transport: "sendBeacon",
		method: ph
	}), e;
})(), gh = !mm && _?.indexOf("MSIE") === -1 && _?.indexOf("Mozilla") === -1;
function _h(e, t, n) {
	n && (t = E({}, t, { callback: (e) => n(e) })), e.__loaded ? gh ? e.__request_queue.push(t) : e.rateLimiter.isServerRateLimited(t.batchKey) ? t.fireCallbackOnDrop && (t.callback == null || t.callback({ statusCode: 429 })) : (t.transport = t.transport || e.config.api_transport, t.headers = E({}, e.config.request_headers, t.headers), t.compression = t.compression === "best-available" ? e.compression ?? t.compressionFallback : t.compression, (R(e.config.disable_beacon) ? e.config.__preview_disable_beacon : e.config.disable_beacon) && (t.disableTransport = ["sendBeacon"]), t.fetchOptions = t.fetchOptions || e.config.fetch_options, t.onDispatch == null || t.onDispatch(), ((e, t) => {
		var n = E({}, e, { callback: t ?? ((t) => e.callback == null ? void 0 : e.callback(t)) });
		n.timeout = n.timeout || 6e4;
		var r, i, a, o, s = n.transport ?? "fetch";
		s === "sendBeacon" && R(n.compression) && n.data && (n.compression = M.Base64), n.method === "POST" && n.data && (n.timestampMode === "capture-body" ? n.data = {
			api_key: ((o = (a = (P(r = n.data) ? r : [r]).map((e) => E({}, e, e.timestamp instanceof Date && !isNaN(e.timestamp.getTime()) ? { timestamp: e.timestamp.toISOString() } : {})))[0]) == null || (i = o.properties) == null ? void 0 : i.token) ?? o?.token,
			batch: a,
			sent_at: (/* @__PURE__ */ new Date()).toISOString()
		} : n.timestampMode === "body" && (n.data = function(e, t) {
			return t === void 0 && (t = (/* @__PURE__ */ new Date()).toISOString()), P(e) ? e.map((e) => E({}, e, { sent_at: t })) : E({}, e, { sent_at: t });
		}(n.data))), n.url = mh(n.url, n.method, n.compression, n.timestampMode);
		var c = hh.filter((e) => !n.disableTransport || !e.transport || !n.disableTransport.includes(e.transport)), l = function(e, t) {
			for (var n = 0; e.length > n; n++) if (t(e[n])) return e[n];
		}(c, (e) => e.transport === s)?.method ?? c[0].method;
		if (!l) throw Error("No available transport method");
		var u = (e) => {
			try {
				l(e);
			} catch (e) {
				lh(e) ? U.warn(e) : U.error(e), n.callback == null || n.callback({
					statusCode: 0,
					error: e
				});
			}
		};
		s !== "sendBeacon" && !n.preferSyncCompression && n.data && n.compression === M.GZipJS && g && typeof Promise < "u" && !eh ? oh(n).then((e) => {
			u(e);
		}).catch((t) => {
			if (uo(t)) return eh = !0, void u(E({}, n, {
				compression: void 0,
				url: mh(e.url, e.method, void 0, e.timestampMode)
			}));
			((e) => {
				if (!e || typeof e != "object") return !1;
				var t = "name" in e ? String(e.name) : "";
				return uo(e) || t === so;
			})(t) && (eh = !0), u(n);
		}) : u(n);
	})(t, (r, i) => {
		e.rateLimiter.checkForLimiting(r), 400 > r.statusCode && r.statusCode !== 0 || e.config.on_request_error == null || e.config.on_request_error(r), n ? n(r, i) : t.callback == null || t.callback(r);
	})) : t.fireCallbackOnDrop && (t.callback == null || t.callback({ statusCode: 0 }));
}
var eg = class {
	constructor(e, t) {
		this._isPaused = !0, this._queue = [], this._flushTimeoutMs = nt(t?.flush_interval_ms || 3e3, 250, 5e3, U.createLogger("flush interval"), 3e3), this._sendRequest = e;
	}
	enqueue(e) {
		this._queue.push(e), this._flushTimeout || this._setFlushTimeout();
	}
	unload() {
		this._clearFlushTimeout(), this._takeEventsFirst().forEach((e) => {
			this._sendRequestSafely(E({}, e, { callback: void 0 }), "sendBeacon");
		});
	}
	flush() {
		this._isPaused || (this._clearFlushTimeout(), this._takeEventsFirst().forEach((e) => {
			this._sendRequestSafely(e.timestampMode === "capture-body" ? E({}, e, { preferSyncCompression: !0 }) : e);
		}));
	}
	enable() {
		this._isPaused = !1, this._setFlushTimeout();
	}
	_setFlushTimeout() {
		this._isPaused || (this._flushTimeout = setTimeout(() => {
			this._clearFlushTimeout(), this._flush();
		}, this._flushTimeoutMs));
	}
	_flush() {
		if (this._queue.length > 0) {
			var e = this._formatQueue();
			for (var t in e) this._sendRequestSafely(e[t]);
		}
	}
	_takeEventsFirst() {
		var e = Object.values(this._formatQueue());
		return [...e.filter((e) => e.timestampMode === "capture-body"), ...e.filter((e) => e.timestampMode !== "capture-body")];
	}
	_sendRequestSafely(e, t) {
		try {
			this._sendRequest(e, t);
		} catch (e) {
			U.error(e);
		}
	}
	_clearFlushTimeout() {
		clearTimeout(this._flushTimeout), this._flushTimeout = void 0;
	}
	_formatQueue() {
		var e = {}, t = {};
		W(this._queue, (n) => {
			var r, i = ((n ? n.batchKey : null) || n.url) + (n.batchGroup ? ":" + n.batchGroup : "");
			R(e[i]) && (e[i] = E({}, n, {
				data: [],
				callback: void 0,
				fireCallbackOnDrop: void 0
			}), t[i] = []), (r = e[i].data) == null || r.push(n.data), n.callback && t[i].push(n.callback);
		});
		var n = function() {
			var n = t[r];
			n.length && (e[r].callback = (e) => {
				for (var t of n) t(e);
			});
		};
		for (var r in t) n();
		return this._queue = [], e;
	}
}, tg = (e, t, n) => {
	try {
		t(...n);
	} catch (t) {
		U.critical("Error in \"" + e + "\" event listener", t);
	}
}, ng = class {
	on(e, t) {
		return this._events[e] || (this._events[e] = []), this._events[e].push(t), () => {
			this._events[e] = this._events[e].filter((e) => e !== t);
		};
	}
	emit(e, t) {
		for (var n of this._events[e] || []) tg(e, n, [t]);
		for (var r of this._events["*"] || []) tg(e, r, [e, t]);
	}
	constructor() {
		this._events = {};
	}
}, rg = es("[SessionId]"), ig = 864e5;
function ag(e) {
	return e.activation?.navigationType === "reload";
}
var og = class {
	on(e, t) {
		return this._eventEmitter.on(e, t);
	}
	constructor(e, t, n) {
		var r;
		if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new ng(), this._sessionHasBeenIdleTooLong = (e, t) => !(!le(e) || !le(t)) && Math.abs(e - t) > this.sessionTimeoutMs, !e.persistence) throw Error("SessionIdManager requires a PostHogPersistence instance");
		if (e.config.cookieless_mode === "always") throw Error("SessionIdManager cannot be used with cookieless_mode=\"always\"");
		this._config = e.config, this._persistence = e.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = t || hs, this._windowIdGenerator = n || hs;
		var i = this._config.persistence_name || this._config.token;
		if (this._sessionTimeoutMs = 1e3 * nt(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, rg.createLogger("session_idle_timeout_seconds"), 1800), e.register({ $configured_session_timeout_ms: this._sessionTimeoutMs }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + i + "_window_id", this._primary_window_exists_storage_key = "ph_" + i + "_primary_window_exists", this._canUseSessionStorage()) {
			var a = X._parse(this._window_id_storage_key), o = X._parse(this._primary_window_exists_storage_key);
			a && !o ? this._windowId = a : X._remove(this._window_id_storage_key), X._set(this._primary_window_exists_storage_key, !0);
		}
		(r = this._config.bootstrap) != null && r.sessionID && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow();
	}
	get sessionTimeoutMs() {
		return this._sessionTimeoutMs;
	}
	onSessionId(e) {
		return R(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(e), this._sessionId && e(this._sessionId, this._windowId), () => {
			this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((t) => t !== e);
		};
	}
	_canUseSessionStorage() {
		return this._config.persistence !== "memory" && !this._persistence._disabled && X._is_supported();
	}
	_setWindowId(e) {
		e !== this._windowId && (this._windowId = e, this._canUseSessionStorage() && X._set(this._window_id_storage_key, e));
	}
	_getWindowId() {
		return this._windowId ? this._windowId : this._canUseSessionStorage() ? X._parse(this._window_id_storage_key) : null;
	}
	_isActivityChangeBelowGranularity(e) {
		var t = this._lastPersistedActivityTimestamp;
		return !B(t) && !B(e) && 5e3 > Math.abs(e - t);
	}
	_setSessionId(e, t, n) {
		var r = t !== this._sessionActivityTimestamp, i = e === this._sessionId && n === this._sessionStartTimestamp;
		this._sessionStartTimestamp = n, this._sessionActivityTimestamp = t, this._sessionId = e, i && !r || i && this._isActivityChangeBelowGranularity(t) || (this._lastPersistedActivityTimestamp = t, this._persistence.register({ [na]: [
			t,
			e,
			n
		] }));
	}
	_useCrossTabRefreshHardening() {
		var e = this._config?.persistence_save_debounce_ms;
		return le(e) && e > 0;
	}
	_refreshSessionIdFromStorage() {
		this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(na) : (this._persistence.flush(), this._persistence.load());
	}
	_flushPendingActivityTimestamp() {
		if (!B(this._sessionActivityTimestamp) && this._sessionActivityTimestamp !== this._lastPersistedActivityTimestamp) {
			this._refreshSessionIdFromStorage();
			var e = this._getSessionId();
			e[1] === this._sessionId && e[2] === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({ [na]: [
				this._sessionActivityTimestamp,
				this._sessionId ?? null,
				this._sessionStartTimestamp
			] }), this._persistence.flush());
		}
	}
	_freshestActivityTimestamp(e) {
		e === void 0 && (e = this._getSessionId()[0]);
		var t = le(e) ? e : 0, n = le(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
		return Math.max(t, n);
	}
	_isSessionIdleAfterCrossTabRefresh(e) {
		return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(e, this._freshestActivityTimestamp());
	}
	_getSessionId() {
		var e = this._persistence.props[na];
		return P(e) && e.length === 2 && e.push(e[0]), e || [
			0,
			null,
			0
		];
	}
	peekSessionAndWindowId() {
		var e = this._persistence.props[na], t = Date.now();
		if (this._config.cookieless_mode !== "always" && !this._pendingBootstrapSession && this._windowId && this._sessionId && P(e) && e[1] === this._sessionId && le(this._sessionStartTimestamp) && Math.abs(t - this._sessionStartTimestamp) <= ig && !this._sessionHasBeenIdleTooLong(t, this._freshestActivityTimestamp(e[0] ?? 0))) return {
			sessionId: this._sessionId,
			windowId: this._windowId
		};
	}
	resetSessionId() {
		this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null);
	}
	setBootstrapSessionId(e, t) {
		t === void 0 && (t = !1);
		var n = function(e, t) {
			t === void 0 && (t = (/* @__PURE__ */ new Date()).getTime());
			try {
				var n = ((e) => {
					var t = e.replace(/-/g, "");
					if (t.length !== 32) throw Error("Not a valid UUID");
					if (t[12] !== "7") throw Error("Not a UUIDv7");
					return parseInt(t.substring(0, 12), 16);
				})(e);
				return n > t + 6e4 ? void rg.error("Bootstrap sessionID cannot be in the future") : n;
			} catch (e) {
				rg.error("Invalid sessionID in bootstrap", e);
			}
		}(e);
		return !R(n) && (t ? this._pendingBootstrapSession = {
			sessionId: e,
			sessionStartTimestamp: n
		} : this._setSessionId(e, (/* @__PURE__ */ new Date()).getTime(), n), !0);
	}
	destroy() {
		this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && c && (c.removeEventListener(eo, this._beforeUnloadListener, { capture: !1 }), c.removeEventListener("pageswap", this._beforeUnloadListener), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = [];
	}
	_listenToReloadWindow() {
		this._beforeUnloadListener = (e) => {
			(e.type !== "pageswap" || ag(e)) && (this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && X._remove(this._primary_window_exists_storage_key));
		}, K(c, "pageswap", this._beforeUnloadListener), K(c, eo, this._beforeUnloadListener, { capture: !1 });
	}
	checkAndGetSessionAndWindowId(e, t, n) {
		if (e === void 0 && (e = !1), t === void 0 && (t = null), n === void 0 && (n = !1), this._config.cookieless_mode === "always") throw Error("checkAndGetSessionAndWindowId should not be called with cookieless_mode=\"always\"");
		var r = t || (/* @__PURE__ */ new Date()).getTime(), i = this._sessionId;
		if (n) this._lastCookieSyncTimestamp = r;
		else if (B(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > r || r - this._lastCookieSyncTimestamp >= 1e3) {
			var a, o;
			(a = (o = this._persistence).syncCookieProperties) == null || a.call(o), this._lastCookieSyncTimestamp = r;
		}
		var s = this._getSessionId(), c = s[1], l = s[2], u = !R(i) && c !== i, d = this._freshestActivityTimestamp(), f = this._getWindowId(), p = this._pendingBootstrapSession, m = !!p && (p.sessionStartTimestamp > r + 6e4 || r - p.sessionStartTimestamp > ig), h = p ? m : le(l) && Math.abs(r - l) > ig, g = !1, _ = u, v = !c || !!p, y = c, b = !v && !e && this._sessionHasBeenIdleTooLong(r, d);
		if (b) {
			(b = this._isSessionIdleAfterCrossTabRefresh(r)) || rg.info("cross-tab refresh kept the session alive", { sessionId: c });
			var x = this._getSessionId();
			c = x[1], l = x[2], b || (v = !c || !!p);
		}
		if (v || b || h) {
			_ = !1;
			var S = p && !m;
			c = S ? p.sessionId : this._sessionIdGenerator(), f = this._windowIdGenerator(), rg.info("new session ID assigned", {
				sessionId: c,
				windowId: f,
				bootstrapped: !!S,
				changeReason: {
					noSessionId: v,
					activityTimeout: b,
					sessionPastMaximumLength: h
				}
			}), l = S ? p.sessionStartTimestamp : r, this._pendingBootstrapSession = void 0, g = !0;
		} else f || (f = this._windowIdGenerator(), g = !0), (_ ||= c !== y) && (rg.info("adopted cross-tab session id", {
			sessionId: c,
			windowId: f
		}), g = !0);
		var C = le(d) && e && !h ? d : r, w = le(l) ? l : (/* @__PURE__ */ new Date()).getTime();
		this._setWindowId(f), this._setSessionId(c, C, w), e || this._resetIdleTimer();
		var T = {
			noSessionId: v,
			activityTimeout: b,
			sessionPastMaximumLength: h,
			crossTabAdoption: _
		};
		if (g && this._sessionIdChangedHandlers.length > 0) {
			var E = ec();
			try {
				this._sessionIdChangedHandlers.forEach((e) => e(c, f, T));
			} finally {
				tc(E);
			}
		}
		return {
			sessionId: c,
			windowId: f,
			sessionStartTimestamp: w,
			changeReason: g ? T : void 0,
			lastActivityTimestamp: d
		};
	}
	_resetIdleTimer() {
		this._destroyed || (clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = setTimeout(() => {
			if (!this._destroyed) {
				if (this._isSessionIdleAfterCrossTabRefresh((/* @__PURE__ */ new Date()).getTime())) {
					var e = this._sessionId;
					this.resetSessionId(), this._eventEmitter.emit("forcedIdleReset", { idleSessionId: e });
				} else this._resetIdleTimer();
			}
		}, 1.1 * this.sessionTimeoutMs));
	}
}, sg = 18e5;
function cg(e, t) {
	var n = t - e;
	return n >= 0 && sg >= n;
}
var lg = class {
	get _replayHandoffKey() {
		var e = this._instance.config, t = e.token;
		return "ph_replay_retry_" + JSON.stringify([t, e.persistence_name || t]);
	}
	_canHandOffReplay(e) {
		var t;
		e === void 0 && (e = !1);
		var n = this._instance, r = n.config, i = n.persistence;
		return r.cookieless_mode !== "always" && !r.disable_persistence && (e || r.persistence !== "memory" && !r.disable_session_recording) && !1 === i?._disabled && !n.consent.isOptedOut() && !r.before_send && !((t = r.session_recording) != null && t.selectMaskingFn);
	}
	clearReplayRetries() {
		this._replayGeneration++, this._queue = this._queue.filter((e) => e.requestOptions.batchKey !== "recordings"), this.clearStoredReplayHandoff();
	}
	_discardPendingReplayHandoff() {
		clearTimeout(this._handoffExpiry), this._handoffExpiry = void 0, this._pendingReplayHandoff = void 0;
	}
	clearStoredReplayHandoff() {
		this._discardPendingReplayHandoff(), X._remove(this._replayHandoffKey);
	}
	_restoreReplayHandoff(e) {
		if (this._checkedReplayHandoff = !0, this._canHandOffReplay()) {
			var t = this._pendingReplayHandoff ?? X._parse(this._replayHandoffKey);
			if (this.clearStoredReplayHandoff(), t && e.batchGroup && t.batchGroup === e.batchGroup && t.url === e.url && V(t.savedAt) && cg(t.savedAt, Date.now()) && V(t.retryAt) && V(t.retriesPerformedSoFar) && t.retriesPerformedSoFar >= 1 && 10 >= t.retriesPerformedSoFar && P(e.data) && P(t.data) && t.data.length) {
				var n = e.data[0]?.properties;
				n && t.data.every((e) => I(e) && e.event === "$snapshot" && z(e.uuid) && e.properties?.token === n.token && e.properties?.distinct_id === n.distinct_id && e.properties?.$session_id === n.$session_id && e.properties?.$window_id === n.$window_id) && (this._queue.push({
					retryAt: t.retryAt,
					savedAt: t.savedAt,
					requestOptions: E({}, e, {
						callback: void 0,
						data: t.data,
						retriesPerformedSoFar: t.retriesPerformedSoFar
					})
				}), this._ensurePolling());
			}
		} else this.clearStoredReplayHandoff();
	}
	constructor(e) {
		if (this._instance = e, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._checkedReplayHandoff = !1, this._replayGeneration = 0, this._onPageSwap = (e) => {
			if (ag(e) && this._queue.length && this._canHandOffReplay()) {
				var t = this._instance.sessionManager?.peekSessionAndWindowId();
				if (t) {
					var n = this._instance.get_distinct_id(), r = Date.now();
					for (var i of this._queue) {
						var a = i.retryAt, o = i.requestOptions, s = i.savedAt;
						if (R(s) || cg(s, r)) {
							var c = o.batchGroup, l = o.url, u = o.data, d = o.retriesPerformedSoFar, f = o.callback;
							if (o.batchKey === "recordings" && c && P(u) && u.length && !f && u.every((e) => e.event === "$snapshot" && e.properties?.distinct_id === n && e.properties?.$session_id === t.sessionId && e.properties?.$window_id === t.windowId) && u.some((e) => {
								var t = e.properties.$snapshot_data;
								return P(t) && t.some((e) => e?.type === 2);
							})) return void sl(this._replayHandoffKey, {
								batchGroup: c,
								url: th(l, "retry_count"),
								data: u,
								retriesPerformedSoFar: d,
								retryAt: a,
								savedAt: s ?? r
							}, 262144);
						}
					}
				}
			}
		}, this._queue = [], this._areWeOnline = !0, this._canHandOffReplay(!0)) {
			var t = X._parse(this._replayHandoffKey), n = Date.now(), r = this._canHandOffReplay(), i = V(t?.savedAt) && cg(t.savedAt, n);
			(!r || t && !i) && this.clearStoredReplayHandoff(), !r && i && (this._pendingReplayHandoff = t, this._handoffExpiry = setTimeout(() => this._discardPendingReplayHandoff(), t.savedAt + sg - n));
		} else this.clearStoredReplayHandoff();
		this.resume();
	}
	resume() {
		if (!R(c) && "onLine" in c.navigator) {
			if (this._areWeOnline = c.navigator.onLine, this._onlineListener) return;
			this._onlineListener = () => {
				this._areWeOnline = !0, this._flush();
			}, this._offlineListener = () => {
				this._areWeOnline = !1;
			}, K(c, "pageswap", this._onPageSwap), K(c, "online", this._onlineListener), K(c, "offline", this._offlineListener);
		}
	}
	get length() {
		return this._queue.length;
	}
	retriableRequest(e, t, n) {
		var r = e.retriesPerformedSoFar, i = E({}, e);
		delete i.retriesPerformedSoFar, this._checkedReplayHandoff || i.batchKey !== "recordings" || t || this._restoreReplayHandoff(i), le(r) && (i.url = nh(i.url, { retry_count: r }));
		var a = this._replayGeneration;
		_h(this._instance, t ? E({}, i, { transport: t }) : i, (e, t) => {
			if (i.batchKey !== "recordings" || a === this._replayGeneration) {
				if (e.statusCode !== 200 && (400 > e.statusCode || e.statusCode >= 500)) {
					if ((e.statusCode === 0 ? 3 : 10) > (r ?? 0)) return void this._enqueue(E({ retriesPerformedSoFar: r }, i), t, n);
					e.statusCode === 0 && U.warn("Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after " + (r ?? 0) + " retries.");
				}
				i.callback == null || i.callback(e);
			}
		});
	}
	_enqueue(e, t, n) {
		var r = e.retriesPerformedSoFar || 0;
		e.retriesPerformedSoFar = r + 1;
		var i = Math.max(function(e) {
			var t = 3e3 * 2 ** e, n = t / 2, r = Math.min(sg, t), i = (Math.random() - .5) * (r - n);
			return Math.ceil(r + i);
		}(r), t ?? 0), a = Date.now() + i;
		this._queue.push({
			retryAt: a,
			requestOptions: e,
			savedAt: n
		});
		var o = "Enqueued failed request for retry in " + i;
		navigator.onLine || (o += " (Browser is offline)"), U.warn(o), this._ensurePolling();
	}
	_ensurePolling() {
		this._isPolling || (this._isPolling = !0, this._poll());
	}
	_poll() {
		if (this._poller && clearTimeout(this._poller), this._queue.length === 0) return this._isPolling = !1, void (this._poller = void 0);
		this._poller = setTimeout(() => {
			this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll();
		}, this._pollIntervalMs);
	}
	_flush() {
		var e = Date.now(), t = [], n = this._queue.filter((n) => e > n.retryAt || (t.push(n), !1));
		if (this._queue = t, n.length > 0) for (var r of n) this.retriableRequest(r.requestOptions, void 0, r.savedAt);
	}
	unload() {
		for (var e of (this._discardPendingReplayHandoff(), this._poller &&= (clearTimeout(this._poller), void 0), this._isPolling = !1, R(c) || (c.removeEventListener("pageswap", this._onPageSwap), this._onlineListener &&= (c.removeEventListener("online", this._onlineListener), void 0), this._offlineListener &&= (c.removeEventListener("offline", this._offlineListener), void 0)), this._queue)) {
			var t = e.requestOptions;
			try {
				this._instance._send_request(E({}, t, {
					callback: P(t.data) ? void 0 : t.callback,
					transport: "sendBeacon"
				}));
			} catch (e) {
				U.error(e);
			}
		}
		this._queue = [];
	}
}, ug = class {
	constructor(e) {
		this._instance = e, this._hasProvisionalSample = !1, this._measure = () => {
			if (this._hasProvisionalSample) {
				var e = this.scrollElement();
				if (!e) return;
				this._hasProvisionalSample = !1, e.scrollHeight !== this._context?.maxContentHeight && (this._context = void 0);
			}
			this._updateScrollData();
		}, this._onContentResize = () => {
			var e = this.scrollElement();
			e && (e !== this._observedRoot && li(() => this._observeContentResize()), this._context && e.scrollHeight !== this._context.maxContentHeight && this._instance.is_capturing() && this._measure());
		}, this._updateScrollData = () => {
			this._context ||= {};
			var e = this.scrollElement(), t = this.scrollY(), n = e ? Math.max(0, e.scrollHeight - e.clientHeight) : 0, r = t + (e?.clientHeight || 0), i = e?.scrollHeight || 0;
			this._context.lastScrollY = Math.ceil(t), this._context.maxScrollY = Math.max(t, this._context.maxScrollY ?? 0), this._context.maxScrollHeight = Math.max(n, this._context.maxScrollHeight ?? 0), this._context.lastContentY = r, this._context.maxContentY = Math.max(r, this._context.maxContentY ?? 0), this._context.maxContentHeight = Math.max(i, this._context.maxContentHeight ?? 0);
		};
	}
	get _scrollRoot() {
		return this._instance.config.scroll_root_selector;
	}
	getContext() {
		return this._context;
	}
	resetContext() {
		var e = this._context;
		return this._context = void 0, this._hasProvisionalSample = !0, setTimeout(this._updateScrollData, 0), li(() => this._observeContentResize()), e;
	}
	_observeContentResize() {
		var e, t = c?.ResizeObserver;
		if (!this._instance.config.disable_scroll_properties && t) {
			var n = this.scrollElement();
			if (n) {
				this._contentResizeObserver = this._contentResizeObserver ?? new t(this._onContentResize), this._contentResizeObserver.disconnect(), this._contentResizeObserver.observe(n), this._observedRoot = n;
				var r = c == null || (e = c.document) == null ? void 0 : e.body;
				!this._scrollRoot && r && this._contentResizeObserver.observe(r);
			}
		}
	}
	startMeasuringScrollPosition() {
		K(c, "scroll", this._measure, { capture: !0 }), K(c, "scrollend", this._measure, { capture: !0 }), K(c, "resize", this._measure);
	}
	scrollElement() {
		var e;
		if (!this._scrollRoot) return c == null || (e = c.document) == null ? void 0 : e.documentElement;
		for (var t of P(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot]) {
			var n, r = c == null || (n = c.document) == null ? void 0 : n.querySelector(t);
			if (r) return r;
		}
	}
	_scrollPosition(e) {
		var t, n, r = e === "y" ? "scrollTop" : "scrollLeft";
		if (this._scrollRoot) {
			var i = this.scrollElement();
			return i && i[r] || 0;
		}
		return c ? e === "y" ? c.scrollY || c.pageYOffset || ((t = c.document) == null || (t = t.documentElement) == null ? void 0 : t.scrollTop) || 0 : c.scrollX || c.pageXOffset || ((n = c.document) == null || (n = n.documentElement) == null ? void 0 : n.scrollLeft) || 0 : 0;
	}
	scrollY() {
		return this._scrollPosition("y");
	}
	scrollX() {
		return this._scrollPosition("x");
	}
}, dg = (e) => dd(e?.config.mask_personal_data_properties, e?.config.custom_personal_data_properties, e?.config.disable_capture_url_hashes), fg = class {
	constructor(e, t, n, r) {
		this._onSessionIdCallback = (e) => {
			var t = this._getStored();
			if (!t || t.sessionId !== e) {
				var n = {
					sessionId: e,
					props: this._sessionSourceParamGenerator(this._instance)
				};
				this._persistence.register({ [aa]: n });
			}
		}, this._instance = e, this._sessionIdManager = t, this._persistence = n, this._sessionSourceParamGenerator = r || dg, this._sessionIdManager.onSessionId(this._onSessionIdCallback);
	}
	_getStored() {
		return this._persistence.props[aa];
	}
	getSetOnceProps() {
		var e = this._getStored()?.props;
		return e ? "r" in e ? fd(e, this._instance.config.disable_capture_url_hashes, this._instance.config.mask_personal_data_properties, this._instance.config.custom_personal_data_properties) : {
			$referring_domain: e.referringDomain,
			$pathname: e.initialPathName,
			utm_source: e.utm_source,
			utm_campaign: e.utm_campaign,
			utm_medium: e.utm_medium,
			utm_content: e.utm_content,
			utm_term: e.utm_term
		} : {};
	}
	getSessionProps() {
		var e = {};
		return W(rs(this.getSetOnceProps()), (t, n) => {
			n === "$current_url" && (n = "url"), e["$session_entry_" + re(n)] = t;
		}), e;
	}
}, pg = Object.freeze([
	"2026-08-30",
	"2026-08-29",
	"2026-06-25",
	"2026-05-30",
	"2026-01-30",
	"2025-11-30",
	"2025-05-24"
]);
function mg() {
	return (mg = a(function* () {
		var e = u?.userAgentData;
		if (e != null && e.getHighEntropyValues) try {
			var t = (yield e.getHighEntropyValues(["model"]))?.model;
			return z(t) && t.length > 0 ? t : void 0;
		} catch (e) {
			U.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", e);
		}
	})).apply(this, arguments);
}
function hg(e, t, n) {
	return _u({
		distinct_id: e,
		userPropertiesToSet: t,
		userPropertiesToSetOnce: n
	});
}
var gg, _g = "custom", e_ = "i.posthog.com", t_ = /^\/static\//, n_ = [
	"/s/",
	"/e/",
	"/i/",
	"/api/conversations/v1/widget/"
], r_ = class {
	constructor(e) {
		this._regionCache = {}, this.instance = e;
	}
	get apiHost() {
		var e = this.instance.config.api_host.trim().replace(/\/$/, "");
		return e === "https://app.posthog.com" ? "https://us.i.posthog.com" : e;
	}
	get flagsApiHost() {
		var e = this.instance.config.flags_api_host;
		return e ? e.trim().replace(/\/$/, "") : this.apiHost;
	}
	get uiHost() {
		var e = this.instance.config.ui_host?.replace(/\/$/, "");
		return (e ||= this.apiHost.replace("." + e_, ".posthog.com")) === "https://app.posthog.com" ? "https://us.posthog.com" : e;
	}
	get region() {
		return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : _g), this._regionCache[this.apiHost];
	}
	_staticAssetHostOverride(e) {
		if (t_.test(e)) {
			var t = this.instance.config.asset_host;
			if (typeof t == "string") return t.trim().replace(/\/$/, "") || void 0;
		}
	}
	_urlKey(e) {
		var t = du(e);
		return t ? t.protocol + "//" + t.host + t.pathname : void 0;
	}
	_prepareEndpoint(e, t, n) {
		if (e === "ui") return n;
		var r = n, i = this.instance.config.rewriteRequestPath;
		if (i) {
			var a = du(n)?.href || n;
			r = i(new URL(a)).toString();
		}
		if (i && e === "api" && n_.some((e) => t.indexOf(e) === 0)) {
			var o = this._urlKey(r);
			if (o) {
				var s = this.apiHost, c = this._ingestionEndpoints;
				c?.apiHost === s && c.rewriteRequestPath === i || (this._ingestionEndpoints = c = {
					apiHost: s,
					rewriteRequestPath: i,
					urls: /* @__PURE__ */ new Set()
				}), c.urls.add(o);
			}
		}
		return r;
	}
	isIngestionEndpoint(e) {
		var t = this._ingestionEndpoints, n = this._urlKey(e);
		return t?.apiHost === this.apiHost && t.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!n && t.urls.has(n);
	}
	endpointFor(e, t) {
		if (t === void 0 && (t = ""), t &&= t[0] === "/" ? t : "/" + t, e === "ui") return this._prepareEndpoint(e, t, this.uiHost + t);
		if (e === "flags") return this._prepareEndpoint(e, t, this.flagsApiHost + t);
		if (e === "assets") {
			var n = this._staticAssetHostOverride(t);
			if (n) return this._prepareEndpoint(e, t, "" + n + t);
		}
		if (this.region === _g) return this._prepareEndpoint(e, t, this.apiHost + t);
		var r = e_ + t;
		switch (e) {
			case "assets": return this._prepareEndpoint(e, t, "https://" + this.region + "-assets." + r);
			case "api": return this._prepareEndpoint(e, t, "https://" + this.region + "." + r);
		}
	}
}, i_ = es("[Surveys]"), a_ = {
	ignoreConditions: !1,
	ignoreDelay: !1,
	displayType: "popover"
}, o_ = es("[PostHog ExternalIntegrations]"), s_ = {
	intercom: "intercom-integration",
	crispChat: "crisp-chat-integration"
}, c_ = class {
	constructor(e) {
		this._instance = e;
	}
	_loadScript(e, t) {
		var n;
		(n = b(this._instance)) == null || n(this._instance, e, (e) => {
			if (e) return o_.error("failed to load script", e);
			t();
		});
	}
	startIfEnabledOrStop() {
		var e = this, t = function() {
			var t, r, i, a = n[0], o = n[1];
			!o || (t = y.__PosthogExtensions__) != null && (t = t.integrations) != null && t[a] || e._loadScript(s_[a], () => {
				var t;
				(t = y.__PosthogExtensions__) == null || (t = t.integrations) == null || (t = t[a]) == null || t.start(e._instance);
			}), !o && (r = y.__PosthogExtensions__) != null && (r = r.integrations) != null && r[a] && ((i = y.__PosthogExtensions__) == null || (i = i.integrations) == null || (i = i[a]) == null || i.stop());
		};
		for (var n of Object.entries((r = this._instance.config.integrations) ?? {})) {
			var r;
			t();
		}
	}
}, l_ = () => {
	var e;
	return c != null && (e = c.performance) != null && e.now ? c.performance.now() : Date.now();
}, u_ = [], d_ = [
	50,
	75,
	100,
	150,
	200,
	300,
	400,
	500,
	750,
	1e3,
	1500,
	2e3,
	3e3,
	5e3,
	1e4
], f_ = [
	5,
	10,
	25,
	...d_
], p_ = (e) => e.every((t, n) => t && (n === 0 || t >= e[n - 1])), m_ = class {
	constructor(e) {
		this._instance = e;
	}
	initialize() {}
	get(e) {
		var t = this._instance.persistence;
		if (typeof e == "string") return t?.get_property(e);
		var n = {};
		for (var r of e) {
			var i = t?.get_property(r);
			R(i) || (n[r] = i);
		}
		return n;
	}
	set(e, t) {
		var n;
		(n = this._instance.persistence) == null || n.register(typeof e == "string" ? { [e]: t } : e);
	}
	remove(e) {
		var t;
		(t = this._instance.persistence) == null || t.unregister(e);
	}
}, h_ = class {
	constructor(e) {
		this.instance = e, this._logger = U, this.kv = new m_(e), this.onSession = (e) => mf(this.instance.onSessionId((t) => {
			try {
				e(t);
			} catch (e) {
				this._logger.error("Browser extension session listener failed", e);
			}
		})), this.onEvent = (e) => mf(this.instance._addCaptureHook((t, n) => {
			if (n) try {
				e({
					event: t,
					properties: n.properties
				});
			} catch (e) {
				this._logger.error("Browser extension event listener failed", e);
			}
		})), this.onRemoteConfig = (e) => {
			var t = (t) => {
				try {
					e(t);
				} catch (e) {
					this._logger.error("Browser extension remote config listener failed", e);
				}
			}, n = this.instance._internalEventEmitter.on("extensionsRemoteConfig", t);
			return this.instance._lastRemoteConfig && t(this.instance._lastRemoteConfig), mf(n);
		};
	}
	get logger() {
		return this._logger;
	}
	get distinctId() {
		return this.instance.get_distinct_id();
	}
	get anonymousId() {
		return this.instance.get_property("$device_id") ?? this.distinctId;
	}
	get deviceId() {
		var e = this.instance.get_property(mi);
		return typeof e == "string" ? e : void 0;
	}
	get library() {
		return {
			name: s.LIB_NAME,
			version: s.LIB_VERSION
		};
	}
	get initialPersonProperties() {
		return this.instance.persistence?.get_initial_props() ?? {};
	}
	get groups() {
		return this.instance.getGroups();
	}
	get session() {
		try {
			var e = this.instance.sessionManager?.checkAndGetSessionAndWindowId(!0);
			return {
				sessionId: e?.sessionId ?? "",
				windowId: e?.windowId ?? "",
				sessionStartTimestamp: e?.sessionStartTimestamp ?? 0,
				lastActivityTimestamp: e?.lastActivityTimestamp ?? 0
			};
		} catch {
			return {
				sessionId: "",
				windowId: "",
				sessionStartTimestamp: 0,
				lastActivityTimestamp: 0
			};
		}
	}
	get isOptedOut() {
		return this.instance.has_opted_out_capturing();
	}
	get canCapture() {
		return F(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut;
	}
	get isRateLimited() {
		var e;
		return !((e = this.instance.rateLimiter) == null || !e.isClientRateLimited);
	}
	get projectToken() {
		return this.instance.config.token;
	}
	getExtension(e) {
		var t;
		switch (e) {
			case "featureFlags":
			case "featureFlagsCommon":
				t = this.instance.featureFlags;
				break;
			case "logs":
				t = this.instance.logs;
				break;
			case "surveys":
				t = this.instance.surveys;
				break;
			case "autocapture": t = this.instance.autocapture;
		}
		return t;
	}
	capture(e, t, n) {
		if (!n) return this._notRateLimited(this.instance.capture(e, t));
		var r = E({
			timestamp: n.timestamp,
			uuid: n.uuid,
			$set: n.set,
			$set_once: n.setOnce
		}, n.delivery === "unload" ? {
			transport: "sendBeacon",
			send_instantly: !0
		} : {}, n.delivery === "immediate" ? { send_instantly: !0 } : {});
		return this._notRateLimited(this.instance.capture(e, t, r));
	}
	_notRateLimited(e) {
		var t;
		return !R(e) || !((t = this.instance.rateLimiter) != null && t.lastEventRateLimited);
	}
	registerDynamicEventProperties(e) {
		return mf(this.instance._registerExtensionEventProperties(e));
	}
	sendRequest(e, t) {
		var n = this;
		return a(function* () {
			t === void 0 && (t = {});
			var r = t.target ?? "api", i = t.query ? nh(e, t.query) : e, a = n.instance.requestRouter.endpointFor(r, i), o = {
				method: t.method,
				url: a,
				data: t.body,
				headers: t.headers,
				timeout: t.timeoutMs,
				fireCallbackOnDrop: !0,
				transport: t.transport,
				compression: t.compression,
				compressionFallback: t.target === "flags" && t.compression === "best-available" ? M.Base64 : void 0,
				timestampMode: t.sentAt
			};
			return r === "api" && e === "/i/v1/logs" && (o.batchKey = "logs"), t.transport === "sendBeacon" ? (n.instance._send_request(o), { statusCode: 202 }) : new Promise((e) => {
				var t, i, s;
				o.callback = e, r === "flags" && (t = n.instance.config.metrics) != null && t.flags && (o.onDispatch = () => {
					i = l_();
				}, o.onSend = (e) => {
					s = ((e) => {
						try {
							return ((e) => {
								var t = c?.PerformanceObserver, n = du(e)?.href;
								if (t && n) {
									var r, i, a, o = l_(), s = {
										name: n,
										before: 1 / 0,
										inFlight: !0
									}, l = 1 / 0, u = !1, d = () => {
										u || (u = !0, clearTimeout(a), m.disconnect(), u_.splice(u_.indexOf(s), 1));
									}, f = !1, p = (e) => {
										for (var t of e) {
											var a = t.startTime;
											t.name !== n || (f ? o >= a : o > a) || a >= s.before || r && a >= r.startTime || (r = t);
										}
										if (r && i && l >= r.startTime) {
											var c = i;
											d(), c(r);
										}
									}, m = new t((e) => p(e.getEntriesByName(n, "resource")));
									for (var h of (m.observe({ entryTypes: ["resource"] }), u_)) h.name === n && (h.before = Math.min(h.before, o), f ||= h.inFlight);
									return u_.push(s), {
										take(e, t) {
											u || (l = e, s.inFlight = !1, i = t, a = setTimeout(d, 5e3), F(m.takeRecords) && p(m.takeRecords()));
										},
										stop: d
									};
								}
							})(e);
						} catch {}
					})(e);
				}, o.callback = (t) => {
					var r;
					if (e(t), !R(i)) {
						var o = i, c = l_();
						try {
							var l = ((e, t) => {
								var n = t.statusCode || void 0, r = { "server.address": (du(e)?.hostname ?? e).replace(/^\[(.*)\]$/, "$1") };
								n && (r["http.response.status_code"] = n);
								var i = ((e, t) => e ? 400 > e ? void 0 : String(e) : t?.name === "AbortError" ? "timeout" : "_OTHER")(n, t.error);
								i && (r["error.type"] = i);
								var a = uu();
								return a && (r["client.timezone"] = a), r;
							})(a, t);
							if (n._recordFlagsHistogram("posthog.flags.request.duration", c - o, d_, l), t.statusCode && s) return void s.take(c, (e) => n._recordFlagsSplit(e, o, c, l));
						} catch (e) {
							U.error("Failed to record the /flags request timing", e);
						}
						(r = s) == null || r.stop();
					}
				}), n.instance._send_request(o);
			});
		})();
	}
	_recordFlagsSplit(e, t, n, r) {
		if (e.responseEnd >= e.startTime) try {
			var i = Math.min(e.responseEnd, n);
			this._recordFlagsHistogram("posthog.flags.request.pre_send_duration", e.startTime - t, f_, r), this._recordFlagsHistogram("posthog.flags.request.network_duration", i - e.startTime, d_, r), this._recordFlagsHistogram("posthog.flags.request.main_thread_duration", n - i, f_, r), this._recordFlagsPhases(e, i, r);
		} catch (e) {
			U.error("Failed to record the /flags request timing split", e);
		}
	}
	_recordFlagsPhases(e, t, n) {
		var r = e.startTime, i = e.fetchStart, a = e.domainLookupStart, o = e.domainLookupEnd, s = e.connectStart, c = e.connectEnd, l = e.secureConnectionStart, u = e.requestStart, d = e.responseStart, f = e.nextHopProtocol;
		if (0 >= e.workerStart && p_([
			r,
			i,
			a,
			o,
			s,
			c,
			u,
			d,
			t
		]) && (!l || p_([
			s,
			l,
			c
		]))) {
			var p = o - a, m = c - s, h = E({}, n, { "posthog.connection.reused": c === i });
			f && (h["posthog.connection.protocol"] = f);
			var g = (e, t) => this._recordFlagsHistogram(e, t, f_, h);
			g("posthog.flags.request.queue_duration", u - r - p - m), g("posthog.flags.request.dns_duration", p), g("posthog.flags.request.connect_duration", m), l && g("posthog.flags.request.tls_duration", c - l), g("posthog.flags.request.response_wait_duration", d - u), g("posthog.flags.request.download_duration", t - d);
		}
	}
	_recordFlagsHistogram(e, t, n, r) {
		var i;
		(i = this.instance.metrics) == null || i.histogram(e, t, {
			unit: "ms",
			attributes: E({}, r),
			bounds: n
		});
	}
}, g_ = {}, __ = 0, e1 = () => {}, t1 = (e) => N(["distinct_id", "distinctid"], e.toLowerCase()) || N(["undefined", "null"], e.toLowerCase()), n1 = "Consent opt in/out is not valid with cookieless_mode=\"always\" and will be ignored", r1 = "Surveys module not available", i1 = [
	"$user_id",
	ia,
	O,
	ua,
	gi
], a1 = "sanitize_properties is deprecated. Use before_send instead", o1 = "Invalid value for property_denylist config: ", s1 = [
	"$recording_status",
	"$sdk_debug_recording_script_not_loaded",
	"$sdk_debug_replay_url_trigger_status",
	"$sdk_debug_replay_event_trigger_status",
	"$sdk_debug_replay_linked_flag_trigger_status",
	"$sdk_debug_replay_rrweb_error",
	"$sdk_debug_replay_internal_buffer_length",
	"$sdk_debug_replay_flushed_size"
], c1 = [
	"$feature_flag_called",
	"$$heatmap",
	"$snapshot"
], l1 = /^[\w.-]{1,64}$/, u1 = (e) => e.charAt(0) === "$" && !N(c1, e), d1 = /^[A-Za-z0-9_-]{1,400}$/, f1 = [{
	property: "$fbc",
	cookieName: "_fbc",
	pattern: /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
	isClick: !0
}, {
	property: "$fbp",
	cookieName: "_fbp",
	pattern: /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
	isClick: !1
}], p1 = (e, t) => {
	var n = e.get_property(t.isClick ? _i : ea);
	return z(n) && t.pattern.test(n) ? {
		value: n,
		delivered: !1
	} : I(n) && z(n.value) && t.pattern.test(n.value) ? {
		value: n.value,
		delivered: !0 === n.delivered
	} : void 0;
}, m1 = (e, t, n, r) => {
	e.register({ [t.isClick ? _i : ea]: {
		value: n,
		delivered: r
	} });
}, h1 = (e, t, n, r) => n === r?.value ? {
	value: n,
	pending: !r.delivered
} : (m1(e, t, n, !1), {
	value: n,
	pending: !0
}), g1 = [
	"token",
	"distinct_id",
	fa
], _1 = "posthog", e0 = [...pg].sort()[pg.length - 1], t0 = (e) => {
	var t = {};
	return e && e !== "unset" && ("2025-11-30" > e || (t.strictMinimumDuration = !0), "2026-05-30" > e || (t.canvasCapture = { resolutionScale: .6 }), "2026-06-25" > e || (t.streamNetworkBody = !0), "2026-08-30" > e || (t.captureJsonLd = !0)), t;
}, n0 = (e) => {
	var t;
	return E({
		api_host: "https://us.i.posthog.com",
		flags_api_host: null,
		ui_host: null,
		asset_host: null,
		token: "",
		autocapture: !0,
		cross_subdomain_cookie: function(e) {
			var t = e?.hostname;
			if (!z(t)) return !1;
			var n = t.split(".").slice(-2).join(".");
			for (var r of as) if (n === r) return !1;
			return !0;
		}(d?.location),
		persistence: "localStorage+cookie",
		persistence_name: "",
		cookie_persisted_properties: [],
		loaded: e1,
		save_campaign_params: !0,
		custom_campaign_params: [],
		custom_blocked_useragents: [],
		save_referrer: !0,
		capture_pageleave: "if_capture_pageview",
		defaults: e ?? "unset",
		__preview_deferred_init_extensions: !1,
		__preview_replay_sync_fetch: !0,
		__preview_external_dependency_versioned_paths: !1,
		__preview_cookie_wins_on_conflict: !1,
		debug: f && z(f?.search) && f.search.indexOf("__posthog_debug=true") !== -1 || !1,
		cookie_expiration: 365,
		upgrade: !1,
		disable_session_recording: !1,
		disable_persistence: !1,
		disable_web_experiments: !0,
		disable_surveys: !1,
		disable_surveys_automatic_display: !1,
		disable_conversations: !1,
		disable_product_tours: !1,
		disableDeviceModel: !1,
		reuseAnonymousId: !1,
		disable_external_dependency_loading: !1,
		strict_script_versioning: "fallback",
		enable_recording_console_log: void 0,
		secure_cookie: (c == null || (t = c.location) == null ? void 0 : t.protocol) === "https:",
		ip: !1,
		opt_out_capturing_by_default: !1,
		opt_out_persistence_by_default: !1,
		opt_out_useragent_filter: !1,
		opt_out_capturing_persistence_type: "localStorage",
		consent_persistence_name: null,
		opt_out_capturing_cookie_prefix: null,
		opt_in_site_apps: !1,
		property_denylist: [],
		respect_dnt: !1,
		sanitize_properties: null,
		request_headers: {},
		request_batching: !0,
		properties_string_max_length: 65535,
		mask_all_element_attributes: !1,
		mask_all_text: !1,
		mask_personal_data_properties: !1,
		custom_personal_data_properties: [],
		advanced_disable_flags: !1,
		advanced_disable_decide: !1,
		advanced_disable_feature_flags: !1,
		advanced_disable_feature_flags_on_first_load: !1,
		advanced_only_evaluate_survey_feature_flags: !1,
		advanced_feature_flags_dedup_per_session: !1,
		advanced_enable_surveys: !1,
		advanced_disable_toolbar_metrics: !1,
		feature_flag_request_timeout_ms: 3e3,
		feature_flag_request_max_retries: 1,
		surveys_request_timeout_ms: 1e4,
		on_request_error(e) {
			e.statusCode !== 0 && U.error("Bad HTTP status: " + e.statusCode + " " + e.text);
		},
		get_device_id: (e) => e,
		capture_performance: void 0,
		name: "posthog",
		bootstrap: {},
		disable_compression: !1,
		session_idle_timeout_seconds: 1800,
		person_profiles: _a,
		before_send: void 0,
		get_current_url: void 0,
		request_queue_config: { flush_interval_ms: 3e3 },
		error_tracking: {},
		_onCapture: e1
	}, {
		rageclick: e && e >= "2026-05-30" ? {
			content_ignorelist: dl,
			ignore_text_selection: !0
		} : !e || "2025-11-30" > e || { content_ignorelist: !0 },
		capture_pageview: !e || "2025-05-24" > e || "history_change",
		session_recording: t0(e),
		external_scripts_inject_target: e && e >= "2026-01-30" ? "head" : "body",
		internal_or_test_user_hostname: e && e >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
		persistence_save_debounce_ms: e && e >= "2026-05-30" ? 250 : 0,
		split_storage: !(!e || "2026-05-30" > e),
		detect_google_search_app: !(!e || "2026-05-30" > e),
		disable_capture_url_hashes: !(!e || "2026-06-25" > e),
		cookieWinsOnConflict: !(!e || e === "unset" || "2026-08-29" > e)
	});
}, r0 = [
	["process_person", "person_profiles"],
	["xhr_headers", "request_headers"],
	["cookie_name", "persistence_name"],
	["disable_cookie", "disable_persistence"],
	["__preview_disable_beacon", "disable_beacon"],
	["store_google", "save_campaign_params"],
	["verbose", "debug"],
	["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"],
	["__extensionClasses", "extensionClasses"]
], i0 = (e) => e.extensionClasses ?? e.__extensionClasses, a0 = (e) => E({}, c0.__defaultExtensionClasses, i0(e)), o0 = (e) => {
	var t = {};
	for (var n of r0) {
		var r = n[0], i = n[1];
		R(e[r]) || (t[i] = e[r]);
	}
	var a = G({}, t, e), o = e.__preview_external_dependency_versioned_paths;
	return R(o) || (R(e.strict_script_versioning) && (a.strict_script_versioning = !!o), z(o) && R(e.asset_host) && (a.asset_host = o)), P(e.property_blacklist) && (R(e.property_denylist) ? a.property_denylist = e.property_blacklist : P(e.property_denylist) ? a.property_denylist = [...e.property_blacklist, ...e.property_denylist] : U.error(o1 + e.property_denylist)), a;
}, s0 = class {
	constructor() {
		this.__forceAllowLocalhost = !1;
	}
	get _forceAllowLocalhost() {
		return this.__forceAllowLocalhost;
	}
	set _forceAllowLocalhost(e) {
		U.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = e;
	}
}, c0 = (e = class e {
	_removeExtension(e) {
		if (e) {
			var t = this._extensions.indexOf(e);
			t !== -1 && this._extensions.splice(t, 1);
		}
	}
	_replaceExtension(e, t) {
		return this._removeExtension(e), this._extensions.push(t), t.initialize == null || t.initialize(), t;
	}
	_inCookielessMode() {
		return ((e) => e.cookieless_mode === "always" || e.cookieless_mode === "on_reject" && this.consent.isRejected())(this.config);
	}
	_warnIfHistoryAutocaptureMissing() {
		if (!this._hasWarnedAboutMissingHistoryAutocapture && this._originalUserConfig && "capture_pageview" in this._originalUserConfig && !a0(this.config).historyAutocapture) {
			var e = this.config.capture_pageview;
			(e === "history_change" || I(e) && (e.path || e.search || e.hash && !this.config.disable_capture_url_hashes)) && (this._hasWarnedAboutMissingHistoryAutocapture = !0, U.warn("capture_pageview is set to capture history changes, but the history autocapture extension is not loaded, so only the first pageview of each page load is captured. With the slim bundle, pass extensionClasses: { historyAutocapture: AnalyticsExtensions.historyAutocapture } from 'posthog-js/dist/extension-bundles', or set capture_pageview: true to capture page loads only."));
		}
	}
	_warnIfConfiguredExtensionsMissing(t) {
		t === void 0 && (t = {}), !this._hasWarnedAboutMissingExtensions && this._originalUserConfig && (this._hasWarnedAboutMissingExtensions = !0, e.__warnIfExtensionsMissing == null || e.__warnIfExtensionsMissing(this._originalUserConfig, t));
	}
	_warnIfVolatileIdentityWithoutStableId() {
		if (!(this._hasWarnedAboutVolatileIdentity || this.config.reuseAnonymousId || this.config.segment || this._inCookielessMode())) {
			var e, t, n, r = this.config.persistence === "memory" || this.config.persistence === "sessionStorage";
			(r || this.config.disable_persistence) && (this._hasStableInitialDistinctId || (r ? (e = "persistence is set to '" + this.config.persistence + "'", t = this.config.persistence === "memory" ? "on every page load" : "for every new browser tab or window", n = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (e = "persistence is disabled (disable_persistence is true)", t = "on every page load", n = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", e + " but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID " + t + ", so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. " + n)));
		}
	}
	_syncCookielessIdentity() {
		var e = this.persistence;
		if (e && !this._isConsentTransition) {
			if (this._inCookielessMode()) this.config.cookieless_mode === "on_reject" && this.get_distinct_id() !== "$posthog_cookieless" && (this._sync_opt_out_with_persistence(), this._enterCookielessMode());
			else if (this.get_distinct_id() === "$posthog_cookieless") {
				this._is_persistence_disabled() || e.load(!0);
				var t = this.get_distinct_id();
				if (!t || t === "$posthog_cookieless") {
					var n = this.config.get_device_id(hs());
					this.register({
						distinct_id: n,
						$device_id: n
					}), e.set_property(H, ha);
				}
				this._sync_opt_out_with_persistence();
			}
		}
	}
	get decideEndpointWasHit() {
		var e;
		return (e = this.featureFlags?.hasLoadedFlags) != null && e;
	}
	get flagsEndpointWasHit() {
		var e;
		return (e = this.featureFlags?.hasLoadedFlags) != null && e;
	}
	constructor() {
		this._botFilterWarned = !1, this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new s0(), this._personProcessingSetOncePropertiesSent = !1, this.version = s.LIB_VERSION, this.__loadExternalDependency = void 0, this._sessionRegisteredPropKeys = /* @__PURE__ */ new Set(), this._sessionRegisteredPropKeysUnsaved = !1, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new ng(), this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._lastMarkedUserActivity = 0, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._hasWarnedAboutMissingHistoryAutocapture = !1, this._hasWarnedAboutMissingExtensions = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = n0(), this.SentryIntegration = ru, this.sentryIntegration = (e) => function(e, t) {
			var n = _l(e, t);
			return {
				name: gl,
				processEvent: (e) => n(e)
			};
		}(this, e), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new ug(this), this.pageViewManager = new iu(this), this.rateLimiter = new gf(this), this.requestRouter = new r_(this), this.consent = new ul(this), this.externalIntegrations = new c_(this);
		var t = e.__defaultExtensionClasses ?? {};
		this.featureFlags = t.featureFlags && new t.featureFlags(this), this.toolbar = t.toolbar && new t.toolbar(this), this.surveys = t.surveys && new t.surveys(this), this.conversations = t.conversations && new t.conversations(this), this.logs = t.logs && new t.logs(this), this.metrics = t.metrics && new t.metrics(this), this.experiments = t.experiments && new t.experiments(this), this.exceptions = t.exceptions && new t.exceptions(this), this.people = {
			set: (e, t, n) => {
				var r = z(e) ? { [e]: t } : e;
				this.setPersonProperties(r), n?.({});
			},
			set_once: (e, t, n) => {
				var r = z(e) ? { [e]: t } : e;
				this.setPersonProperties(void 0, r), n?.({});
			}
		}, this.on("eventCaptured", (e) => U.info("send \"" + e?.event + "\"", e));
	}
	init(t, n, r) {
		if (r && r !== _1) {
			var i = g_[r] ?? new e();
			return i._init(t, n, r), g_[r] = i, g_[_1][r] = i, i;
		}
		return this._init(t, n, r);
	}
	_init(e, t, n) {
		var r, i;
		t === void 0 && (t = {});
		var a = z(e) ? e.trim() : "";
		if (!a) return U.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
		if (this.__loaded) return a === this.config?.token ? console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op") : console.warn("[PostHog.js]", "You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('" + a + "', { ... }, 'project2')"), this;
		this.__loaded = !0, this.config = n0(t.defaults), t.debug = this._checkLocalStorageForDebug(t.debug), this._originalUserConfig = t, this._triggered_notifs = [], t.person_profiles ? this._initialPersonProfilesConfig = t.person_profiles : t.process_person && (this._initialPersonProfilesConfig = t.process_person);
		var o = n0(t.defaults), l = o0(t), u = G({}, o, l, {
			name: n,
			token: a
		});
		I(o.rageclick) && I(l.rageclick) && (u.rageclick = G({}, o.rageclick, l.rageclick)), I(o.session_recording) && I(l.session_recording) && (u.session_recording = G({}, o.session_recording, l.session_recording)), this.set_config(u), this.config.on_xhr_error && U.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = t.disable_compression ? void 0 : M.GZipJS;
		var f = this._is_persistence_disabled(), p = !this._inCookielessMode();
		if (this.persistence = new df(this.config, f, !0, p), this.sessionPersistence = this.config.persistence === "sessionStorage" || this.config.persistence === "memory" ? this.persistence : new df(E({}, this.config, { persistence: "sessionStorage" }), f, !1, p), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", this.config.persistence !== "memory" && !f && X._is_supported()) {
			var m = X._parse(this._sessionRegisteredPropertiesStorageKey);
			P(m) && m.forEach((e) => {
				z(e) && this._sessionRegisteredPropKeys.add(e);
			});
		} else X._remove(this._sessionRegisteredPropertiesStorageKey);
		var h = E({}, this.persistence.props), g = E({}, this.sessionPersistence.props);
		this.register({ $initialization_time: (/* @__PURE__ */ new Date()).toISOString() }), this._requestQueue = new eg((e, t) => this._send_retriable_request(e, t), this.config.request_queue_config), this._retryQueue = new lg(this), this.__request_queue = [];
		var _ = this._inCookielessMode();
		_ || (this.sessionManager = new og(this), this.sessionPropsManager = new fg(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId((e, t, n) => {
			(n != null && n.activityTimeout || n != null && n.sessionPastMaximumLength || n != null && n.crossTabAdoption) && this._clearSessionRegisteredProps();
		})), R(this.get_distinct_id()) || this._hasValidDistinctId() || (this.persistence.syncCookieProperties(), this._hasValidDistinctId() || (this.persistence.unregister(fc), this.persistence.unregister(i1))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (U.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout(() => {
			this._extensionInitTimeout = void 0, this._initExtensions(_);
		}, 0)) : (U.info("Initializing extensions synchronously"), this._initExtensions(_)), s.DEBUG = s.DEBUG || this.config.debug, s.DEBUG && U.info("Starting in debug mode", {
			this: this,
			config: t,
			thisC: E({}, this.config),
			p: h,
			s: g
		}), !this.config.identity_distinct_id || (r = t.bootstrap) != null && r.distinctID || (t.bootstrap = E({}, t.bootstrap, {
			distinctID: this.config.identity_distinct_id,
			isIdentifiedID: !0
		}));
		var v = t.bootstrap?.distinctID;
		if (this._hasStableInitialDistinctId = !!v && !se(v), (i = t.bootstrap) != null && i.distinctID) {
			var y = t.bootstrap.distinctID, b = !R(this.get_distinct_id()) && !this._hasValidDistinctId(), x = b ? void 0 : this.get_distinct_id(), S = this.persistence.get_property(H);
			if (t.bootstrap.isIdentifiedID && x != null && x !== y && S === "anonymous") this.identify(y);
			else if (t.bootstrap.isIdentifiedID && x != null && x !== y && S === "identified") U.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
			else {
				var C = this.config.get_device_id(hs()), w = b ? this._getValidStoredDeviceId() : void 0, T = t.bootstrap.isIdentifiedID ? w ?? C : y;
				this.persistence.set_property(H, t.bootstrap.isIdentifiedID ? ga : ha), this.register({
					distinct_id: y,
					$device_id: T
				});
			}
		}
		if (_) this.register_once({
			distinct_id: da,
			$device_id: null
		}, "");
		else if (!this._hasValidDistinctId()) {
			var D = this.get_distinct_id();
			R(D) || se(D) || U.warn("Replacing invalid persisted distinct_id of type " + typeof D + " with a new anonymous ID");
			var O = this.config.get_device_id(hs());
			this.persistence.syncCookieProperties(), this._hasValidDistinctId() || this.register({
				distinct_id: O,
				$device_id: this._getValidStoredDeviceId() ?? O,
				[H]: ha
			});
		}
		var k, A, j = a0(this.config);
		return j.exceptions && (this.exceptions = this.exceptions ?? new j.exceptions(this), (k = (A = this.exceptions)._loadSavedSuppressionRules) == null || k.call(A), this._extensions.push(this.exceptions)), j.exceptionObserver && this._extensions.push(this.exceptionObserver = new j.exceptionObserver(this)), K(c, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), { passive: !1 }), K(c, "pageshow", (e) => {
			if (this._isPageUnloading = !1, !this._isShutdown) {
				var t;
				if (e.persisted && this.persistence) {
					var n = this.persistence.get_property(pi), r = this.persistence.get_property(H);
					this.persistence.load(), this._processCookieIdentityChange() || n === this.persistence.get_property("distinct_id") && r === this.persistence.get_property("$user_state") || this._processIdentityChange();
				}
				(t = this._retryQueue) == null || t.resume();
			}
		}), d != null && d.addEventListener && K(d, ee, this._handle_visibility_change.bind(this)), t.segment ? hl(this, () => this._loaded()) : this._loaded(), F(this.config._onCapture) && this.config._onCapture !== e1 && (U.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (e) => this.config._onCapture(e.event, e))), this.config.ip && U.warn("The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or \"Discard IP data\" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information."), R(t.__extensionClasses) || U.warn("`__extensionClasses` is deprecated. Use `extensionClasses` instead."), this.config.disableDeviceModel || function() {
			return mg.apply(this, arguments);
		}().then((e) => {
			e && this.register({ [hi]: e });
		}).catch(e1), this;
	}
	_isSharedExtension(e) {
		return z(e.name) && F(e.setup);
	}
	_enrollExtension(e, t) {
		var n = this;
		this._isSharedExtension(e) ? t.push(a(function* () {
			try {
				yield e.setup(n._getBrowserClientAdapter());
			} catch (t) {
				U.error("Failed to set up extension \"" + e.name + "\"", t);
				try {
					yield e.dispose == null ? void 0 : e.dispose();
				} catch (t) {
					U.error("Failed to dispose extension \"" + e.name + "\"", t);
				}
			}
		})) : this._extensions.push(e);
	}
	_enrollFeatureFlags() {
		var t, n, r, i = this, o = i0(this.config)?.featureFlags ?? e.__defaultExtensionClasses?.featureFlags;
		if (o) {
			if (this.featureFlags && this.featureFlags instanceof o || ((r = this._featureFlagsReloadingUnsubscribe) == null || r.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new o(this)), F(this.featureFlags.onReloading) && F(this.featureFlags.setup)) {
				if (!this._featureFlagsReloadingUnsubscribe) {
					this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading(() => {
						nc(() => {
							this._internalEventEmitter.emit("featureFlagsReloading", !0);
						});
					});
					var s = this.featureFlags;
					a(function* () {
						try {
							yield s.setup(i._getBrowserClientAdapter());
						} catch (t) {
							U.error("Failed to set up feature flags", t);
							var e = i._featureFlagsReloadingUnsubscribe;
							i._featureFlagsReloadingUnsubscribe = void 0;
							try {
								e?.();
							} catch (e) {
								U.error("Failed to unsubscribe feature flag reloading", e);
							}
							try {
								yield s.dispose();
							} catch (e) {
								U.error("Failed to dispose feature flags", e);
							}
						}
					})();
				}
			} else (t = (n = this.featureFlags).initialize) == null || t.call(n);
		}
	}
	_initExtensions(e) {
		var t = performance.now(), n = a0(this.config), r = [];
		n.historyAutocapture && this._extensions.push(this.historyAutocapture = new n.historyAutocapture(this)), this._warnIfHistoryAutocaptureMissing(), this._warnIfConfiguredExtensionsMissing(n), n.tracingHeaders && this._extensions.push(this.tracingHeaders = new n.tracingHeaders(this)), n.siteApps && this._extensions.push(this.siteApps = new n.siteApps(this)), n.sessionRecording && !e && this._extensions.push(this.sessionRecording = new n.sessionRecording(this)), n.autocapture && this._enrollExtension(this.autocapture = new n.autocapture(this), r), n.surveys && this._enrollExtension(this.surveys = this.surveys ?? new n.surveys(this), r), n.logs && this._enrollExtension(this.logs = this.logs ?? new n.logs(this), r), n.metrics && this._extensions.push(this.metrics = this.metrics ?? new n.metrics(this)), n.conversations && this._extensions.push(this.conversations = this.conversations ?? new n.conversations(this)), n.productTours && this._extensions.push(this.productTours = new n.productTours(this)), n.heatmaps && this._extensions.push(this.heatmaps = new n.heatmaps(this)), n.webVitalsAutocapture && this._enrollExtension(this.webVitalsAutocapture = new n.webVitalsAutocapture(this), r), n.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new n.deadClicksAutocapture(this, pl)), n.toolbar && this._extensions.push(this.toolbar = this.toolbar ?? new n.toolbar(this)), n.experiments && this._extensions.push(this.experiments = this.experiments ?? new n.experiments(this)), n.webMCP && this._extensions.push(this.webMCP = this.webMCP ?? new n.webMCP(this));
		var i = this._extensions.length > 0 || r.length > 0;
		this.config.disable_scroll_properties || r.unshift(() => {
			this.scrollManager.startMeasuringScrollPosition();
		}), this._extensions.forEach((e) => {
			e.initialize && r.push(() => {
				e.initialize == null || e.initialize();
			});
		}), r.push(() => {
			if (this._pendingRemoteConfig) {
				var e = this._pendingRemoteConfig;
				this._pendingRemoteConfig = void 0, this._extensions.forEach((t) => t.onRemoteConfig == null ? void 0 : t.onRemoteConfig(e));
			}
		}), this._processInitTaskQueue(r, t, i);
	}
	_processInitTaskQueue(e, t, n) {
		for (; e.length > 0;) {
			if (this.config.__preview_deferred_init_extensions && performance.now() - t >= 30 && e.length > 0) return void (this._extensionInitTimeout = setTimeout(() => {
				this._extensionInitTimeout = void 0, this._processInitTaskQueue(e, t, n);
			}, 0));
			var r = e.shift();
			if (r) try {
				r();
			} catch (e) {
				U.error("Error initializing extension:", e);
			}
		}
		var i = Math.round(performance.now() - t);
		n && i > 0 ? this.register_for_session({
			[pa]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
			[ma]: i
		}) : R(this.sessionPersistence?.props.$sdk_debug_extensions_init_method) && R(this.sessionPersistence?.props.$sdk_debug_extensions_init_time_ms) || (this.unregister_for_session(pa), this.unregister_for_session(ma)), this.config.__preview_deferred_init_extensions && U.info("PostHog extensions initialized (" + i + "ms)");
	}
	_onRemoteConfig(e) {
		if (!d || !d.body) return U.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout(() => {
			this._onRemoteConfig(e);
		}, 500);
		if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = e), this._lastRemoteConfig = e, this.compression = void 0, e.ok) {
			var t, n = e.config;
			n.supportedCompression && !this.config.disable_compression && (this.compression = N(n.supportedCompression, M.GZipJS) ? M.GZipJS : N(n.supportedCompression, M.Base64) ? M.Base64 : void 0), (t = n.analytics) != null && t.endpoint && (this.analyticsDefaultEndpoint = n.analytics.endpoint);
		}
		this.set_config({ person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : _a }), this._internalEventEmitter.emit("extensionsRemoteConfig", e), this._extensions.forEach((t) => t.onRemoteConfig == null ? void 0 : t.onRemoteConfig(e));
	}
	_loaded() {
		try {
			this.config.loaded(this);
		} catch (e) {
			U.critical("`loaded` function failed", e);
		}
		if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && f != null && f.hostname) {
			var e = f.hostname, t = this.config.internal_or_test_user_hostname;
			(typeof t == "string" ? e === t : t.test(e)) && this.setInternalOrTestUser();
		}
		this.config.capture_pageview && setTimeout(() => {
			(this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview();
		}, 1), this._remoteConfigLoader = new ep(this), this._remoteConfigLoader.load();
	}
	_start_queue_if_opted_in() {
		var e;
		this.is_capturing() && this.config.request_batching && ((e = this._requestQueue) == null || e.enable());
	}
	_dom_loaded() {
		this.is_capturing() && ts(this.__request_queue, (e) => this._send_retriable_request(e)), this.__request_queue = [], this._start_queue_if_opted_in();
	}
	_handle_unload() {
		var e, t, n, r, i;
		this._isPageUnloading = !0, (e = this.surveys) == null || e.handlePageUnload == null || e.handlePageUnload(), (t = this.metrics) == null || t.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(no), (n = this.logs) == null || n.flushLogs("sendBeacon"), (r = this._requestQueue) == null || r.unload(), (i = this._retryQueue) == null || i.unload()) : this._shouldCapturePageleave() && this.capture(no, null, { transport: "sendBeacon" });
	}
	_handle_visibility_change() {
		var e;
		d?.visibilityState === "hidden" && ((e = this._requestQueue) == null || e.flush());
	}
	_send_request(e) {
		_h(this, e);
	}
	_send_retriable_request(e, t) {
		this._retryQueue ? this._retryQueue.retriableRequest(e, t) : this._send_request(t ? E({}, e, { transport: t }) : e);
	}
	_execute_array(e) {
		__++;
		try {
			var t, n = [], r = [], i = [];
			ts(e, (e) => {
				if (e) {
					if (P(t = e[0])) i.push(e);
					else if (F(e)) try {
						e.call(this);
					} catch (t) {
						U.error("Error executing queued PostHog call", e, t);
					}
					else P(e) && t === "alias" ? n.push(e) : P(e) && t.indexOf("capture") !== -1 && F(this[t]) ? i.push(e) : r.push(e);
				}
			});
			var a = function(e, t) {
				ts(e, function(e) {
					try {
						if (P(e[0])) {
							var n = t;
							W(e, function(e) {
								n = n[e[0]].apply(n, e.slice(1));
							});
						} else t[e[0]].apply(t, e.slice(1));
					} catch (t) {
						U.error("Error executing queued PostHog call", e, t);
					}
				});
			};
			a(n, this), a(r, this), a(i, this);
		} finally {
			__--;
		}
	}
	push(t) {
		if (__ > 0 && P(t) && z(t[0])) {
			var n = e.prototype[t[0]];
			F(n) && n.apply(this, t.slice(1));
		} else this._execute_array([t]);
	}
	capture(e, t, n) {
		return this._captureEvent(e, t, n);
	}
	_captureEvent(e, t, n, r) {
		var i, a, o, s, c, l, u;
		if (this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue) {
			if (this.is_capturing()) {
				if (!R(e) && z(e)) {
					if (this._syncCookielessIdentity(), e !== "$snapshot" || !this._inCookielessMode()) {
						var d = !this.config.opt_out_useragent_filter && this._is_bot();
						if (d && !this.config.__preview_capture_bot_pageviews) return this._botFilterWarned || (this._botFilterWarned = !0, console.warn("[PostHog.js] Events are being dropped because the user agent looks like a bot. Set `opt_out_useragent_filter: true` to capture them, e.g. in end-to-end tests. Note that logs from `captureLog` are not subject to this filter.")), void U.info("Event \"" + e + "\" was not captured because the user agent looks like a bot. Set `opt_out_useragent_filter: true` to capture it.");
						var f = n != null && n.skip_client_rate_limiting ? void 0 : this.rateLimiter.clientRateLimitContext();
						if (f != null && f.isRateLimited) U.critical("This capture call is ignored due to client rate limiting.");
						else {
							t != null && t.$current_url && !z(t?.$current_url) && (U.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), t == null || delete t.$current_url), e !== "$exception" || n != null && n._originatedFromCaptureException || U.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically.");
							var p = this.persistence, m = this.sessionPersistence, h = ((e) => {
								var t = cs;
								cs = {
									hasValue: !1,
									value: void 0,
									epoch: _s
								};
								try {
									return e();
								} finally {
									cs = t;
								}
							})(() => {
								var i;
								p.syncCookieProperties();
								var a = this._processCookieIdentityChange();
								if (!r || !a || p.get_property("$user_state") !== "anonymous") {
									var o;
									m.update_search_keyword(), this.config.save_campaign_params && (o = m.update_campaign_params()), this.config.save_referrer && m.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && p.set_initial_person_info();
									var s = /* @__PURE__ */ new Date(), c = n?.timestamp || s, l = oi(n?.uuid, hs);
									r && !0 === r.$process_person_profile && this._hasPersonProcessing() && this._requirePersonProcessing("_calculate_event_properties");
									var u = {
										uuid: l,
										event: e,
										properties: r ?? this._calculateEventProperties(e, t || {}, c, l, !1, !0)
									}, h = (i = this.featureFlags) == null || i.flagEventCapture == null ? void 0 : i.flagEventCapture(t);
									if (!h || (W(h.omit, (e) => {
										delete u.properties[e];
									}), !1 !== (h.resolved == null ? void 0 : h.resolved(u.properties)))) {
										e === "$pageview" && this.config.__preview_capture_bot_pageviews && d && (u.event = "$bot_pageview", u.properties.$browser_type = "bot"), f && (u.properties.$lib_rate_limit_remaining_tokens = f.remainingTokens);
										var g = e === "$feature_flag_called" && !1 === u.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
										n != null && n.$set && !g && (u.$set = n?.$set);
										var _ = I(t?.$set) ? t.$set : void 0, v = P(t?.$unset) ? t.$unset : [], y = n?.$unset || [], b = !(!this.config.save_campaign_params || this._inCookielessMode());
										return p.refreshMetaIdentifiersBeforeCapture(), {
											data: u,
											systemTime: s,
											timestamp: c,
											flagEventCapture: h,
											shouldSendMinimalFlagCalledEvent: g,
											metaIdentifiers: f1.map((e) => {
												var t, r = e.property, i = !(n == null || !n.$set) && r in n.$set, a = i || !!_ && r in _, s = ((e, t, n, r, i, a, o) => {
													var s = p1(e, t);
													if (!i && (!r || z(n) && t.pattern.test(n))) {
														if (r) return h1(e, t, n, s);
														var c = t.isClick && z(o) && d1.test(o) ? o : void 0, l = a ? us(rc(), t.cookieName) : void 0, u = z(l) && t.pattern.test(l) ? l : void 0;
														return !u || t.isClick && !((e, t, n) => {
															var r = e.split(".");
															if (t) return r[3] === t;
															if (!n) return !0;
															var i = n.value.split(".");
															return r[3] === i[3] || Number(r[2]) > Number(i[2]);
														})(u, c, s) ? c ? s?.value.split(".")[3] === c ? {
															value: s.value,
															pending: !s.delivered
														} : h1(e, t, "fb.1." + Date.now() + "." + c, s) : s ? {
															value: s.value,
															pending: !s.delivered
														} : void 0 : h1(e, t, u, s);
													}
													e.unregister(t.isClick ? _i : ea);
												})(p, e, i ? n == null || (t = n.$set) == null ? void 0 : t[r] : _?.[r], a, v.indexOf(r) !== -1 || y.indexOf(r) !== -1, b, o?.fbclid);
												return s && !0 === u.properties.$process_person_profile && s.pending && !a && !g && (u.$set = E({ [r]: s.value }, u.$set)), {
													channel: e,
													update: s
												};
											})
										};
									}
								}
							});
							if (h) {
								var g = h.data, _ = h.systemTime, v = h.timestamp, y = h.flagEventCapture, b = h.shouldSendMinimalFlagCalledEvent, x = h.metaIdentifiers, S = n?.$unset;
								S && (g.$unset = S);
								var C = b || r && !1 === g.properties.$process_person_profile ? void 0 : this._calculate_set_once_properties(n?.$set_once, e !== io, e === ro);
								if (C && (g.$set_once = C), n != null && n._noTruncate || (s = this.config.properties_string_max_length, c = g, l = (e) => z(e) ? e.slice(0, s) : e, u = /* @__PURE__ */ new Set(), g = function e(t, n) {
									if (t !== Object(t)) return l ? l(t) : t;
									if (!u.has(t)) {
										var r;
										if (u.add(t), P(t)) r = [], ts(t, (t) => {
											r.push(e(t));
										});
										else {
											var i = {};
											W(pe(t) ? is(t) : t, (t, n) => {
												u.has(t) || (i[n] = e(t, n));
											}), r = i;
										}
										return r;
									}
								}(c)), g.timestamp = v, R(n?.timestamp) || (g.properties.$event_time_override_provided = !0, g.properties.$event_time_override_system_time = _), b && (g.properties = function(e, t) {
									t === void 0 && (t = []);
									var n = {}, r = (t) => {
										e[t] !== void 0 && (n[t] = e[t]);
									};
									return ao.forEach(r), !0 !== e.$is_server && oo.forEach(r), t.forEach(r), n;
								}(g.properties, y ? g1.concat(y.keep) : g1)), e === ff.DISMISSED || e === ff.SENT) {
									var w = t?.[pf.SURVEY_ID], T = t?.[pf.SURVEY_ITERATION];
									((e) => {
										try {
											var t = ((e) => "seenSurvey_" + (e.current_iteration && e.current_iteration > 0 ? e.id + "_" + e.current_iteration : e.id))(e);
											if (localStorage.getItem(t)) return;
											localStorage.setItem(t, "true");
										} catch (e) {
											i_.error("Failed to persist survey seen state", e);
										}
									})({
										id: w,
										current_iteration: T
									}), g.$set = E({}, g.$set, { [function(e, t) {
										var n = "$survey_" + t + "/" + e.id;
										return e.current_iteration && e.current_iteration > 0 && (n = "$survey_" + t + "/" + e.id + "/" + e.current_iteration), n;
									}({
										id: w,
										current_iteration: T
									}, e === ff.SENT ? "responded" : "dismissed")]: !0 });
								} else e === ff.SHOWN && (g.$set = E({}, g.$set, { [pf.SURVEY_LAST_SEEN_DATE]: (/* @__PURE__ */ new Date()).toISOString() }));
								var D = E({}, g.properties.$set, g.$set), O = this.persistence.get_property("$stored_person_properties") || {};
								if (Object.keys(D).some((e) => O[e] !== D[e]) && this.setPersonPropertiesForFlags(D), !ce(this.config.before_send)) {
									var k = this._runBeforeSend(g, y?.failed);
									if (!k) return;
									(g = k).uuid = oi(g.uuid, hs);
								}
								if (e === "$$heatmap" && (i = this.heatmaps) != null && i.filterHeatmapEvent) {
									var A = this.heatmaps.filterHeatmapEvent(g);
									if (!A) return;
									g = A;
								}
								this.sessionRecording && !this.sessionRecording.isReplayOff && !this._replayDebugPropertiesPaused && u1(e) && (this._replayDebugPropertiesPaused = !0, setTimeout(() => this._replayDebugPropertiesPaused = !1, 3e4));
								var j = [];
								x.forEach((e) => {
									var t = e.channel, n = e.update, r = g.$set?.[t.property] ?? (I(g.properties?.$set) ? g.properties.$set[t.property] : void 0);
									n != null && n.pending && r === n.value && j.push({
										channel: t,
										value: n.value
									});
								}), this._internalEventEmitter.emit("eventCaptured", g);
								var ee, M = n?._url ?? this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint), te = n?._batchKey === "recordings" || /\/s\/(?:\?|$)/.test(M), ne = E({
									method: "POST",
									url: M,
									data: g,
									compression: "best-available",
									preferSyncCompression: n?.send_instantly,
									timestampMode: te ? "body" : "capture-body",
									batchKey: n?._batchKey
								}, te && (a = g.properties) != null && a.$session_id ? { batchGroup: g.properties.$session_id + (g.properties.$window_id ? "-" + g.properties.$window_id : "") } : {}, n != null && n.transport ? { transport: n.transport } : {}, j.length ? {
									fireCallbackOnDrop: !0,
									callback: (e) => {
										e.statusCode >= 200 && 300 > e.statusCode && ((e, t) => {
											if (e) {
												var n = (t) => {
													var n = t.value, r = p1(e, t.channel);
													return r?.value === n && !r.delivered;
												}, r = t.filter(n);
												r.length && (e.refreshMetaIdentifiers(), r.filter(n).forEach((t) => m1(e, t.channel, t.value, !0)));
											}
										})(this.persistence, j);
									}
								} : {});
								return !this.config.request_batching || n && (n == null || !n._batchKey) || n != null && n.send_instantly ? (!ne.transport && !ne.callback && L(this.config.request_headers ?? {}) && this._isPageUnloading && (ee = "sendBeacon"), this._send_retriable_request(ne, ee)) : this._requestQueue.enqueue(ne), (o = this.featureFlags) == null || o.sendFlagCallsPendingCapture(), g;
							}
						}
					}
				} else U.error("No event name provided to posthog.capture");
			} else U.info("Event \"" + e + "\" was not captured because capturing is disabled (opted out or consent pending).");
		} else U.uninitializedWarning("posthog.capture");
	}
	_addCaptureHook(e) {
		return this.on("eventCaptured", (t) => e(t.event, t));
	}
	getExtension(e) {
		return this._browserClientAdapter?.getExtension(e);
	}
	_getBrowserClientAdapter() {
		return this._browserClientAdapter ??= new h_(this);
	}
	_registerExtensionEventProperties(e) {
		this._extensionEventPropertyProducers.push(e);
		var t = !0;
		return () => {
			if (t) {
				t = !1;
				var n = this._extensionEventPropertyProducers.indexOf(e);
				n !== -1 && this._extensionEventPropertyProducers.splice(n, 1);
			}
		};
	}
	_processCookieIdentityChange(e) {
		var t;
		return e === void 0 && (e = !0), !((t = this.persistence) == null || !t.consumeCookieIdentityChange() || (this._processIdentityChange(e), 0));
	}
	_processIdentityChange(e) {
		var t, n, r;
		e === void 0 && (e = !0), this._cachedPersonProperties = null, this.persistence?.get_property("$user_state") === "anonymous" && ((n = this.sessionPersistence) == null || n.clear(), (r = this.exceptionObserver) == null || r.reset(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), (t = this.featureFlags) == null || t.reset(), e && this.reloadFeatureFlags();
	}
	calculateEventProperties(e, t, n, r, i) {
		return this._calculateEventProperties(e, t, n, r, i, !1);
	}
	_calculateEventProperties(e, t, n, r, i, a) {
		if (a === void 0 && (a = !1), n ||= /* @__PURE__ */ new Date(), !this.persistence || !this.sessionPersistence) return t;
		this._syncCookielessIdentity(), a || (this.persistence.syncCookieProperties(), this._processCookieIdentityChange());
		var o = i ? void 0 : this.persistence.remove_event_timer(e), s = E({}, t);
		if (s.token = this.config.token, s.$config_defaults = this.config.defaults === "latest" ? e0 : this.config.defaults, this._inCookielessMode() && (s[fa] = !0), e === "$snapshot") {
			var c = E({}, this.persistence.properties(), this.sessionPersistence.properties());
			return s.distinct_id = c.distinct_id, (!z(s.distinct_id) && !V(s.distinct_id) || se(s.distinct_id)) && U.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), s;
		}
		var l, u, f = pd(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
		if (this.sessionManager) {
			var p = this.sessionManager.checkAndGetSessionAndWindowId(i, n.getTime(), !0), m = p.windowId;
			s.$session_id = p.sessionId, s.$window_id = m;
		}
		this.sessionPropsManager && G(s, this.sessionPropsManager.getSessionProps());
		try {
			if (this.sessionRecording) {
				var h = this.sessionRecording.sdkDebugProperties, g = !this._replayDebugPropertiesPaused && u1(e);
				for (var v in h) (g || N(s1, v)) && (s[v] = h[v]);
			}
			l = this._retryQueue?.length;
		} catch (e) {
			s.$sdk_debug_error_capturing_properties = String(e);
		}
		if (this.requestRouter.region === _g && (s.$lib_custom_api_host = this.config.api_host), u = e !== "$pageview" || i ? e !== "$pageleave" || i ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(n) : this.pageViewManager.doPageView(n, r), s = G(s, u), e === "$pageview" && d && (s.title = d.title), !R(o)) {
			var y = n.getTime() - o;
			s.$duration = parseFloat((y / 1e3).toFixed(3));
		}
		_ && this.config.opt_out_useragent_filter && (s.$browser_type = this._is_bot() ? "bot" : "browser");
		var b = this.persistence.properties(), x = this.sessionPersistence.properties(), S = s.$groups, C = b.$groups;
		I(S) && !L(S) && (s.$groups = E({}, I(C) ? C : {}, S)), W(["$referrer", "$referring_domain"], (e) => {
			e in b && delete x[e];
		});
		var w = {};
		if (this._extensionEventPropertyProducers.length > 0) for (var T of this._extensionEventPropertyProducers.slice()) try {
			G(w, T());
		} catch (e) {
			U.error("Failed to produce browser extension event properties", e);
		}
		s = G({}, f, b, x, E({}, w, s)), l ? s.$sdk_debug_retry_queue_size = l : delete s.$sdk_debug_retry_queue_size, s.$is_identified = this._isIdentified(), P(this.config.property_denylist) ? W(this.config.property_denylist, function(e) {
			delete s[e];
		}) : U.error(o1 + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
		var D = this.config.sanitize_properties;
		D && (U.error(a1), s = nc(() => D(s, e)));
		var O = this._hasPersonProcessing();
		return s.$process_person_profile = O, O && !i && this._requirePersonProcessing("_calculate_event_properties"), s;
	}
	_calculate_set_once_properties(e, t, n) {
		if (t === void 0 && (t = !0), n === void 0 && (n = !1), !this.persistence || !this._hasPersonProcessing() || this._personProcessingSetOncePropertiesSent && !n) return e;
		var r = G({}, this.persistence.get_initial_props(), this.sessionPropsManager?.getSetOnceProps() || {}, e || {}), i = this.config.sanitize_properties;
		return i && (U.error(a1), r = i(r, "$set_once")), t && (this._personProcessingSetOncePropertiesSent = !0), L(r) ? void 0 : r;
	}
	register(e, t) {
		var n;
		(n = this.persistence) == null || n.register(e, t);
	}
	register_once(e, t, n) {
		var r;
		(r = this.persistence) == null || r.register_once(e, t, n);
	}
	register_for_session(e) {
		var t;
		(t = this.persistence) == null || t.syncCookieProperties(), this._processCookieIdentityChange();
		var n = this.sessionPersistence?.register(e), r = this._sessionRegisteredPropKeys.size;
		Object.keys(e).forEach((e) => this._sessionRegisteredPropKeys.add(e)), (n || this._sessionRegisteredPropKeysUnsaved || this._sessionRegisteredPropKeys.size !== r) && this._persistSessionRegisteredPropKeys();
	}
	unregister(e) {
		var t;
		(t = this.persistence) == null || t.unregister(e);
	}
	unregister_for_session(e) {
		var t;
		(t = this.sessionPersistence) == null || t.unregister(e), this._sessionRegisteredPropKeys.delete(e), this._persistSessionRegisteredPropKeys();
	}
	_register_single(e, t) {
		this.register({ [e]: t });
	}
	_clearSessionRegisteredProps() {
		this._sessionRegisteredPropKeys.forEach((e) => {
			var t;
			(t = this.sessionPersistence) == null || t.unregister(e);
		}), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys();
	}
	_persistSessionRegisteredPropKeys() {
		var e;
		if (this._sessionRegisteredPropKeysUnsaved = !1, this._sessionRegisteredPropertiesStorageKey) {
			if (this.config.persistence === "memory" || (e = this.sessionPersistence) != null && e._disabled || !X._is_supported()) X._remove(this._sessionRegisteredPropertiesStorageKey);
			else {
				var t = [];
				this._sessionRegisteredPropKeys.forEach((e) => t.push(e)), t.length > 0 ? this._sessionRegisteredPropKeysUnsaved = !X._set(this._sessionRegisteredPropertiesStorageKey, t) : X._remove(this._sessionRegisteredPropertiesStorageKey);
			}
		}
	}
	getFeatureFlag(e, t) {
		return this.featureFlags?.getFeatureFlag(e, t);
	}
	getFeatureFlagPayload(e) {
		return this.featureFlags?.getFeatureFlagPayload(e);
	}
	getFeatureFlagResult(e, t) {
		return this.featureFlags?.getFeatureFlagResult(e, t);
	}
	getAllFeatureFlags() {
		return this.featureFlags?.getAllFeatureFlags() ?? [];
	}
	isFeatureEnabled(e, t) {
		return this.featureFlags?.isFeatureEnabled(e, t) ?? t?.defaultValue;
	}
	reloadFeatureFlags() {
		var e;
		(e = this.featureFlags) == null || e.reloadFeatureFlags();
	}
	updateFlags(e, t, n) {
		var r;
		(r = this.featureFlags) == null || r.updateFlags(e, t, n);
	}
	updateEarlyAccessFeatureEnrollment(e, t, n) {
		var r;
		(r = this.featureFlags) == null || r.updateEarlyAccessFeatureEnrollment(e, t, n);
	}
	getEarlyAccessFeatures(e, t, n) {
		return t === void 0 && (t = !1), this.featureFlags?.getEarlyAccessFeatures(e, t, n);
	}
	on(e, t) {
		return this._internalEventEmitter.on(e, t);
	}
	onFeatureFlags(e) {
		return this.featureFlags ? this.featureFlags.onFeatureFlags(e) : (e([], {}, { errorsLoading: !0 }), () => {});
	}
	onSurveysLoaded(e) {
		return this.surveys ? this.surveys.onSurveysLoaded(e) : (e([], {
			isLoaded: !1,
			error: r1
		}), () => {});
	}
	onSessionId(e) {
		return this.sessionManager?.onSessionId(e) ?? (() => {});
	}
	getSurveys(e, t) {
		t === void 0 && (t = !1), this.surveys ? this.surveys.getSurveys(e, t) : e([], {
			isLoaded: !1,
			error: r1
		});
	}
	getActiveMatchingSurveys(e, t) {
		t === void 0 && (t = !1), this.surveys ? this.surveys.getActiveMatchingSurveys(e, t) : e([], {
			isLoaded: !1,
			error: r1
		});
	}
	onActiveMatchingSurveysChanged(e) {
		return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(e) : (e([], {
			isLoaded: !1,
			error: r1
		}), () => {});
	}
	renderSurvey(e, t) {
		var n;
		(n = this.surveys) == null || n.renderSurvey(e, t);
	}
	displaySurvey(e, t) {
		var n;
		t === void 0 && (t = a_), (n = this.surveys) == null || n.displaySurvey(e, t);
	}
	cancelPendingSurvey(e) {
		var t;
		(t = this.surveys) == null || t.cancelPendingSurvey(e);
	}
	canRenderSurvey(e) {
		return this.surveys?.canRenderSurvey(e) ?? {
			visible: !1,
			disabledReason: r1
		};
	}
	canRenderSurveyAsync(e, t) {
		return t === void 0 && (t = !1), this.surveys?.canRenderSurveyAsync(e, t) ?? Promise.resolve({
			visible: !1,
			disabledReason: r1
		});
	}
	_hasValidDistinctId() {
		var e = this.get_distinct_id();
		return V(e) ? isFinite(e) : !(!z(e) || se(e)) && (e === "$posthog_cookieless" ? this._inCookielessMode() : !t1(e));
	}
	_getValidStoredDeviceId() {
		var e = this.get_property("$device_id");
		return z(e) && !se(e) ? e : void 0;
	}
	_validateIdentifyId(e) {
		return !e || se(e) ? (U.critical("Unique user id has not been set in posthog.identify"), !1) : e === "$posthog_cookieless" ? (U.critical("The string \"" + e + "\" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value."), !1) : !t1(e) || (U.critical("The string \"" + e + "\" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string."), !1);
	}
	identify(e, t, n) {
		if (!this.__loaded || !this.persistence) return U.uninitializedWarning("posthog.identify");
		if (V(e) && (e = e.toString(), U.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), this._validateIdentifyId(e) && this._requirePersonProcessing("posthog.identify")) {
			this._syncCookielessIdentity();
			var r = this.get_distinct_id(), i = this.persistence.syncCookieProperties() && this.get_distinct_id() !== r, a = this._processCookieIdentityChange(!1), o = this.persistence._beginCookieSyncSuppression(), s = !1;
			try {
				var c, l = this.get_distinct_id();
				this.register({ $user_id: e }), this.get_property("$device_id") || this.register_once({
					$had_persisted_distinct_id: !0,
					$device_id: l
				}, ""), e !== l && e !== this.get_property("__alias") && (this.unregister(gi), this.register({ distinct_id: e }));
				var u = (this.persistence.get_property("$user_state") || "anonymous") === ha, d = e !== l, f = !d && u;
				if (d && !u && ((c = this.sessionRecording) == null || c.discardHeldDataOnStop()), d && u) {
					var p, m = this.config.reuseAnonymousId ? { distinct_id: e } : {
						distinct_id: e,
						$anon_distinct_id: l
					};
					this.persistence.set_property(H, ga), this.setPersonPropertiesForFlags({
						$set: t || {},
						$set_once: n || {}
					}, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", m, {
						$set: t || {},
						$set_once: n || {}
					}) && (this._cachedPersonProperties = hg(e, t, n)), (p = this.featureFlags) == null || p.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : l);
				} else if (f) {
					this.persistence.set_property(H, ga);
					var h = t || {}, g = n || {};
					this.setPersonPropertiesForFlags({
						$set: h,
						$set_once: g
					}, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
						$set: h,
						$set_once: g
					}) && (this._cachedPersonProperties = hg(e, t, n));
				} else (t || n) && this.setPersonProperties(t, n);
				d || i || a ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(A)) : f && (t || n) && this.reloadFeatureFlags(), s = !0;
			} finally {
				o && this.persistence._endCookieSyncSuppression(s);
			}
		}
	}
	setPersonProperties(e, t) {
		if ((e || t) && this._requirePersonProcessing("posthog.setPersonProperties")) {
			var n = hg(this.get_distinct_id(), e, t);
			this._cachedPersonProperties === n ? U.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.") : (this.setPersonPropertiesForFlags({
				$set: e || {},
				$set_once: t || {}
			}, !0), this.capture("$set", {
				$set: e || {},
				$set_once: t || {}
			}) && (this._cachedPersonProperties = n));
		}
	}
	unsetPersonProperties(e) {
		var t, n = (P(e) ? e : [e]).filter((e) => z(e) && e.length > 0);
		n.length !== 0 && this._requirePersonProcessing("posthog.unsetPersonProperties") && ((t = this.featureFlags) == null || t.unsetPersonPropertiesForFlags(n, !0), this.capture("$set", { $unset: n }), this._cachedPersonProperties = null);
	}
	group(e, t, n) {
		var r;
		if (e && t) {
			(r = this.persistence) == null || r.syncCookieProperties(), this._processCookieIdentityChange();
			var i = this.getGroups(), a = i[e] !== t;
			if (a && this.resetGroupPropertiesForFlags(e), this.register({ $groups: E({}, i, { [e]: t }) }), (a || n) && this._hasPersonProcessing()) {
				var o = {
					$group_type: e,
					$group_key: t
				};
				n && (o.$group_set = n), this.capture(io, o);
			}
			n && this.setGroupPropertiesForFlags({ [e]: n }), a && !n && this.reloadFeatureFlags();
		} else U.error("posthog.group requires a group type and group key");
	}
	resetGroups() {
		this.register({ $groups: {} }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags();
	}
	setPersonPropertiesForFlags(e, t) {
		var n;
		t === void 0 && (t = !0), (n = this.featureFlags) == null || n.setPersonPropertiesForFlags(e, t);
	}
	resetPersonPropertiesForFlags(e) {
		var t;
		e === void 0 && (e = !0), (t = this.featureFlags) == null || t.resetPersonPropertiesForFlags(e);
	}
	setGroupPropertiesForFlags(e, t) {
		var n;
		t === void 0 && (t = !0), this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && ((n = this.featureFlags) == null || n.setGroupPropertiesForFlags(e, t));
	}
	resetGroupPropertiesForFlags(e) {
		var t;
		(t = this.featureFlags) == null || t.resetGroupPropertiesForFlags(e);
	}
	reset(e) {
		var t = ue(e) ? e : e?.resetDeviceID, n = ue(e) || e == null ? void 0 : e.bootstrap;
		this._reset(t, !1, n);
	}
	_reset(e, t, n) {
		var r, i, a, o, s, c;
		if (t === void 0 && (t = !1), U.info("reset"), !this.__loaded) return U.uninitializedWarning("posthog.reset");
		(r = this._retryQueue) == null || r.clearStoredReplayHandoff();
		var l = n?.sessionID;
		this.config.bootstrap = n || this._originalUserConfig?.bootstrap || {}, (i = this.featureFlags) == null || i.updateConfig == null || i.updateConfig(this.config, this._shouldDisableFlags());
		var u = this.get_property(mi), d = this.get_property(hi), f = this.get_property(di);
		(a = this.sessionRecording) == null || a.flushBeforeIdentityReset();
		var p, m = this.is_capturing(), h = this.has_opted_out_capturing();
		(o = this.exceptionObserver) == null || o.reset(), t || (this.consent.reset(), (p = this.deadClicksAutocapture) == null || p.discardPending()), t || !m || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
		var g = (s = this.persistence) == null || s._beginCookieSyncSuppression == null ? void 0 : s._beginCookieSyncSuppression(), _ = this._isConsentTransition;
		this._isConsentTransition = _ || t;
		var v = !1;
		try {
			var y, b, x, S, C, w, T, D, O, k, A, j, ee;
			if ((y = this.persistence) == null || y.clear(), (b = this.sessionPersistence) == null || b.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), R(f) || (x = this.persistence) == null || x.register({ [di]: f }), (S = this.surveys) == null || S.reset(), (C = this.featureFlags) == null || C.reset(), (w = this.conversations) == null || w.reset(), (T = this.logs) == null || T.reset(), (D = this.metrics) == null || D.reset(), (O = this.persistence) == null || O.set_property(H, ha), (k = this.sessionManager) == null || k.resetSessionId(), this._cachedPersonProperties = null, this.config.cookieless_mode === "always") this.register_once({
				distinct_id: da,
				$device_id: null
			}, "");
			else {
				var M = this.config.get_device_id(hs());
				this.register_once({
					distinct_id: M,
					$device_id: e ? M : u
				}, ""), e || R(d) || this.register({ [hi]: d });
			}
			if (this.register({ $last_posthog_reset: (/* @__PURE__ */ new Date()).toISOString() }, 1), n && (n.distinctID && !this._inCookielessMode() && ((ee = this.persistence) == null || ee.set_property(H, n.isIdentifiedID ? ga : ha), this.register({ distinct_id: n.distinctID })), (A = this.featureFlags) == null || A.initialize(), !(ce(l) || (j = this.sessionManager) != null && j.setBootstrapSessionId(l, !0)))) {
				var te = E({}, n);
				delete te.sessionID, this.config.bootstrap = te;
			}
			delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, v = !0;
		} finally {
			var ne;
			this._isConsentTransition = _, g && ((ne = this.persistence) == null || ne._endCookieSyncSuppression == null || ne._endCookieSyncSuppression(v));
		}
		this._lastRemoteConfig && ((c = this.conversations) == null || c.onRemoteConfig(this._lastRemoteConfig)), !t && h && this._startReplayIfConsentAllows(), this.reloadFeatureFlags();
	}
	shutdown(e) {
		var t = this;
		return a(function* () {
			if (t.__loaded) {
				t._isShutdown = !0, clearTimeout(t._extensionInitTimeout), t._extensionInitTimeout = void 0;
				var e = t._featureFlagsReloadingUnsubscribe;
				for (var n of (t._featureFlagsReloadingUnsubscribe = void 0, [
					() => t.sessionRecording?.dispose(),
					() => t.logs?.flushLogs("sendBeacon"),
					() => t.metrics?.flush("sendBeacon"),
					() => t.metrics?.dispose(),
					() => t.logs?.dispose(),
					() => t.exceptionObserver?.dispose(),
					() => t.surveys?.dispose(),
					() => t.autocapture?.dispose(),
					() => t.webVitalsAutocapture?.dispose(),
					() => e?.(),
					() => t._requestQueue?.unload(),
					() => t._retryQueue?.unload(),
					() => t.featureFlags?.destroy(),
					() => t.persistence?.destroy(),
					() => t.sessionPersistence?.destroy()
				])) try {
					var r = n();
					r && F(r.then) && r.then(void 0, (e) => {
						U.error("Error during shutdown", e);
					});
				} catch (e) {
					U.error("Error during shutdown", e);
				}
			} else U.uninitializedWarning("posthog.shutdown");
		})();
	}
	setIdentity(e, t) {
		var n;
		delete this.config.identity_claims, this.config.identity_distinct_id = e, this.config.identity_hash = t, this.alias(e), (n = this.conversations) == null || n._onIdentityChanged();
	}
	clearIdentity() {
		var e;
		delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, (e = this.conversations) == null || e._onIdentityCleared();
	}
	get_distinct_id() {
		return this.get_property("distinct_id");
	}
	getGroups() {
		return this.get_property("$groups") || {};
	}
	get_session_id() {
		return this.sessionManager?.checkAndGetSessionAndWindowId(!0).sessionId ?? "";
	}
	get_session_replay_url(e) {
		if (!this.sessionManager) return "";
		var t = this.sessionManager.checkAndGetSessionAndWindowId(!0), n = t.sessionStartTimestamp, r = this.requestRouter.endpointFor("ui", "/project/" + this.config.token + "/replay/" + t.sessionId);
		if (e != null && e.withTimestamp && n) {
			var i = e.timestampLookBack ?? 10;
			if (!n) return r;
			r += "?t=" + Math.max(Math.floor(((/* @__PURE__ */ new Date()).getTime() - n) / 1e3) - i, 0);
		}
		return r;
	}
	alias(e, t) {
		return e === this.get_property("$people_distinct_id") ? (U.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (R(t) && (t = this.get_distinct_id()), e === t ? (U.warn("alias matches current distinct_id - skipping api call."), this.identify(e), -1) : (this._register_single(gi, e), this.capture("$create_alias", {
			alias: e,
			distinct_id: t
		}))) : void 0;
	}
	set_config(e) {
		var t = E({}, this.config);
		if (I(e)) {
			var n, r, i, a, o, c, l, u, d, f, p, m, h, g, _, v, y, b = o0(e);
			G(this.config, b);
			var x = this._is_persistence_disabled();
			if (this.persistence) {
				var S, C, w, T = this.config.persistence === "sessionStorage" || this.config.persistence === "memory";
				T && this.sessionPersistence !== this.persistence && ((C = this.sessionPersistence) == null || C.remove(), (w = this.sessionPersistence) == null || w.destroy()), this.persistence.update_config(this.config, t, x), T ? this.sessionPersistence = this.persistence : this.sessionPersistence === this.persistence ? this.sessionPersistence = new df(E({}, this.config, { persistence: "sessionStorage" }), x, !1) : (S = this.sessionPersistence) == null || S.update_config(E({}, this.config, { persistence: "sessionStorage" }), E({}, t, { persistence: "sessionStorage" }), x);
			}
			var D = this._checkLocalStorageForDebug(this.config.debug);
			ue(D) && (this.config.debug = D), ue(this.config.debug) && (this.config.debug ? (s.DEBUG = !0, Y._is_supported() && Y._set("ph_debug", !0), U.info("set_config", {
				config: e,
				oldConfig: t,
				newConfig: E({}, this.config)
			})) : (s.DEBUG = !1, Y._is_supported() && Y._remove("ph_debug"))), (n = this.featureFlags) == null || n.updateConfig == null || n.updateConfig(this.config, this._shouldDisableFlags()), (r = this.exceptionObserver) == null || r.onConfigChange(b, t), (i = this.exceptions) == null || i.onConfigChange(), (a = this.metrics) == null || a.onConfigChange(), (o = this.webMCP) == null || o.startIfEnabled(), (e.disable_session_recording || e.persistence === "memory" || e.before_send || (c = e.session_recording) != null && c.selectMaskingFn) && ((l = this._retryQueue) == null || l.clearStoredReplayHandoff()), (u = this.sessionRecording) == null || u.startIfEnabledOrStop(), (d = this.tracingHeaders) == null || d.startIfEnabledOrStop(), (f = this.autocapture) == null || f.startIfEnabled(), (p = this.heatmaps) == null || p.startIfEnabled(), (m = this.webVitalsAutocapture) == null || m.startIfEnabledOrStop(), ("capture_pageview" in e || "disable_capture_url_hashes" in e) && ((h = this.historyAutocapture) == null || h.startIfEnabledOrStop()), (g = this.exceptionObserver) == null || g.startIfEnabledOrStop(), (_ = this.deadClicksAutocapture) == null || _.startIfEnabledOrStop(), (v = this.surveys) == null || v.loadIfEnabled(), this._sync_opt_out_with_persistence(), (y = this.externalIntegrations) == null || y.startIfEnabledOrStop(), !t.segment && this.config.segment && this.persistence && hl(this, e1, !1);
		}
	}
	_overrideSDKInfo(e, t) {
		s.LIB_NAME = e, s.LIB_VERSION = t;
	}
	startSessionRecording(e) {
		var t, n, r, i, a, o = !0 === e, s = {
			sampling: o || !(e == null || !e.sampling),
			linked_flag: o || !(e == null || !e.linked_flag),
			url_trigger: o || !(e == null || !e.url_trigger),
			event_trigger: o || !(e == null || !e.event_trigger)
		};
		Object.values(s).some(Boolean) && ((t = this.sessionManager) == null || t.checkAndGetSessionAndWindowId(), s.sampling && ((n = this.sessionRecording) == null || n.overrideSampling()), s.linked_flag && ((r = this.sessionRecording) == null || r.overrideLinkedFlag()), s.url_trigger && ((i = this.sessionRecording) == null || i.overrideTrigger("url")), s.event_trigger && ((a = this.sessionRecording) == null || a.overrideTrigger("event"))), this.set_config({ disable_session_recording: !1 });
	}
	stopSessionRecording() {
		this.set_config({ disable_session_recording: !0 });
	}
	sessionRecordingStarted() {
		var e;
		return !((e = this.sessionRecording) == null || !e.started);
	}
	markUserActivity(e) {
		var t;
		if (this.__loaded && this.sessionManager && this.is_capturing() && !this._inCookielessMode() && d?.visibilityState === "visible") {
			var n = Date.now(), r = n - this._lastMarkedUserActivity;
			r >= 0 && 1e3 > r || (this._lastMarkedUserActivity = n, this.sessionManager.checkAndGetSessionAndWindowId(!1), (t = this.sessionRecording) != null && t.started && this.sessionRecording.tryAddCustomEvent("$user_activity", { reason: z(e) && l1.test(e) ? e : void 0 }));
		}
	}
	captureException(e, t) {
		try {
			if (!this.exceptions) return;
			var n = this.exceptions.buildProperties(e, {
				handled: !0,
				syntheticException: /* @__PURE__ */ Error("PostHog syntheticException")
			});
			return this.exceptions.sendExceptionEvent(E({}, n, t));
		} catch {}
	}
	addExceptionStep(e, t) {
		var n;
		(n = this.exceptions) == null || n.addExceptionStep(e, t);
	}
	captureLog(e) {
		var t;
		(t = this.logs) == null || t.captureLog(e);
	}
	get logger() {
		return this.logs?.logger ?? e._noopLogger;
	}
	startExceptionAutocapture(e) {
		this.set_config({ capture_exceptions: e == null || e });
	}
	stopExceptionAutocapture() {
		this.set_config({ capture_exceptions: !1 });
	}
	loadToolbar(e) {
		var t;
		return (t = this.toolbar?.loadToolbar(e)) != null && t;
	}
	get_property(e) {
		return this.persistence?.props[e];
	}
	getSessionProperty(e) {
		return this.sessionPersistence?.props[e];
	}
	toString() {
		var e = this.config.name ?? _1;
		return e !== _1 && (e = "posthog." + e), e;
	}
	_isIdentified() {
		return this.persistence?.get_property("$user_state") === "identified" || this.sessionPersistence?.get_property("$user_state") === "identified";
	}
	_hasPersonProcessing() {
		var e, t;
		return !(this.config.person_profiles === "never" || this.config.person_profiles === "identified_only" && !this._isIdentified() && L(this.getGroups()) && ((e = this.persistence) == null || (e = e.props) == null || !e.__alias) && ((t = this.persistence) == null || (t = t.props) == null || !t.$epp));
	}
	_shouldCapturePageleave() {
		return !0 === this.config.capture_pageleave || this.config.capture_pageleave === "if_capture_pageview" && !!this.config.capture_pageview;
	}
	createPersonProfile() {
		this._hasPersonProcessing() || this._requirePersonProcessing("posthog.createPersonProfile") && this.setPersonProperties({}, {});
	}
	setInternalOrTestUser() {
		this._requirePersonProcessing("posthog.setInternalOrTestUser") && this.setPersonProperties({ $internal_or_test_user: !0 });
	}
	_requirePersonProcessing(e) {
		return this.config.person_profiles === "never" ? (U.error(e + " was called, but process_person is set to \"never\". This call will be ignored."), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(ua, !0), !0);
	}
	_is_persistence_disabled() {
		if (this.config.cookieless_mode === "always") return !0;
		var e = this.consent.isOptedOut();
		return this.config.disable_persistence || e && !(!this.config.opt_out_persistence_by_default && this.config.cookieless_mode !== "on_reject");
	}
	_sync_opt_out_with_persistence() {
		var e, t, n, r, i, a, o, s, c = this._is_persistence_disabled();
		return this.consent.isOptedOut() ? (e = this._retryQueue) == null || e.clearReplayRetries() : c && ((t = this._retryQueue) == null || t.clearStoredReplayHandoff()), this.is_capturing() || ((i = this.logs) == null || i._onOptOut(), (a = this.heatmaps) == null || a.discardPending(), (o = this.deadClicksAutocapture) == null || o.discardPending(), (s = this.exceptionObserver) == null || s.reset()), this.persistence?._disabled !== c && ((n = this.persistence) == null || n.set_disabled(c)), this.sessionPersistence?._disabled !== c && ((r = this.sessionPersistence) == null || r.set_disabled(c)), this._persistSessionRegisteredPropKeys(), c;
	}
	opt_in_capturing(t) {
		var n, r, i;
		if (this.config.cookieless_mode !== "always") {
			if (this._inCookielessMode()) {
				var a, o, s;
				(a = this.sessionRecording) == null || a.dispose({ discardBufferedEvents: !0 }), this._reset(!0, !0), (o = this.sessionManager) == null || o.destroy(), (s = this.pageViewManager) == null || s.destroy(), this.sessionManager = new og(this), this.pageViewManager = new iu(this), this.persistence && (this.sessionPropsManager = new fg(this, this.sessionManager, this.persistence));
				var c, l = i0(this.config)?.sessionRecording ?? e.__defaultExtensionClasses?.sessionRecording;
				l && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new l(this)), this._lastRemoteConfig && ((c = this.sessionRecording) == null || c.onRemoteConfig == null || c.onRemoteConfig(this._lastRemoteConfig)));
			}
			var u, d, f, p, m = this.consent.consent === 1;
			m ? this._syncCookielessIdentity() : ((u = this.heatmaps) == null || u.discardPending(), (d = this.deadClicksAutocapture) == null || d.discardPending()), this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), (n = this.sessionRecording) == null || n.startIfEnabledOrStop(), this.config.cookieless_mode == "on_reject" && ((f = this.surveys) == null || f.loadIfEnabled(), (p = this.conversations) == null || p.loadIfEnabled()), !m && (R(t?.captureEventName) || t != null && t.captureEventName) && this.capture(t?.captureEventName ?? "$opt_in", t?.captureProperties, { send_instantly: !0 }), (r = this.persistence) == null || r.syncCookieProperties(), this._processCookieIdentityChange(), (i = this.featureFlags) == null || i.sendFlagCallsPendingCapture(), this.config.capture_pageview && this._captureInitialPageview();
		} else U.warn(n1);
	}
	opt_out_capturing() {
		var e, t;
		if (this.config.cookieless_mode !== "always") {
			if (this.config.cookieless_mode !== "on_reject" && !this.has_opted_out_capturing()) try {
				var n;
				(n = this.sessionRecording) == null || n.stopBeforeOptOut();
			} catch (e) {
				U.error("could not hand over session recording data before opting out", e);
			}
			var r;
			(e = this.exceptionObserver) == null || e.reset(), this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), this.config.cookieless_mode === "on_reject" ? (this.get_distinct_id() !== "$posthog_cookieless" && ((r = this.deadClicksAutocapture) == null || r.discardPending()), this._enterCookielessMode()) : (t = this.sessionRecording) == null || t.startIfEnabledOrStop();
		} else U.warn(n1);
	}
	_enterCookielessMode() {
		var e, t, n, r = this.sessionRecording;
		r?.dispose({ discardBufferedEvents: !0 }), (e = this.heatmaps) == null || e.discardPending(), this.get_distinct_id() !== "$posthog_cookieless" && this._reset(!0, !0), this.register({
			distinct_id: da,
			$device_id: null
		}), this._removeExtension(r), this.sessionRecording = void 0, (t = this.sessionManager) == null || t.destroy(), (n = this.pageViewManager) == null || n.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this._captureInitialPageview(), this._start_queue_if_opted_in();
	}
	has_opted_in_capturing() {
		return this.consent.isOptedIn();
	}
	has_opted_out_capturing() {
		return this.consent.isOptedOut();
	}
	get_explicit_consent_status() {
		var e = this.consent.consent;
		return e === 1 ? "granted" : e === 0 ? "denied" : "pending";
	}
	is_capturing() {
		return !this._isConsentTransition && (this.config.cookieless_mode === "always" || (this.config.cookieless_mode === "on_reject" ? this.consent.isRejected() || this.consent.isOptedIn() : !this.has_opted_out_capturing()));
	}
	clear_opt_in_out_capturing() {
		var e;
		this.consent.reset(), (e = this.deadClicksAutocapture) == null || e.discardPending(), this._sync_opt_out_with_persistence(), this._startReplayIfConsentAllows();
	}
	_startReplayIfConsentAllows() {
		var e;
		this.has_opted_out_capturing() || (e = this.sessionRecording) == null || e.startIfEnabledOrStop();
	}
	_is_bot() {
		return u ? function(e, t) {
			if (!e) return !1;
			var n = e.userAgent;
			if (n && tt(n, t)) return !0;
			try {
				var r = e?.userAgentData;
				if (r != null && r.brands && r.brands.some((e) => tt(e?.brand, t))) return !0;
			} catch {}
			return !!e.webdriver;
		}(u, this.config.custom_blocked_useragents) : void 0;
	}
	_captureInitialPageview() {
		d && (d.visibilityState === "visible" ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(to, { title: d.title }, { send_instantly: !0 }), this._visibilityStateListener &&= (d.removeEventListener(ee, this._visibilityStateListener), null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), K(d, ee, this._visibilityStateListener)));
	}
	debug(e) {
		!1 === e ? (c?.console.log("You've disabled debug mode."), this.set_config({ debug: !1 })) : (c?.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({ debug: !0 }));
	}
	_shouldDisableFlags() {
		var e = this._originalUserConfig || {};
		return "advanced_disable_flags" in e ? !!e.advanced_disable_flags : !1 === this.config.advanced_disable_flags ? !0 === this.config.advanced_disable_decide ? (U.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(e, t, n, r, i) {
			var a = t in e && !ce(e[t]), o = n in e && !ce(e[n]);
			return a ? e[t] : !!o && (i && i.warn("Config field '" + n + "' is deprecated. Please use '" + t + "' instead. The old field will be removed in a future major version."), e[n]);
		}(e, "advanced_disable_flags", "advanced_disable_decide", 0, U) : !!this.config.advanced_disable_flags;
	}
	_runBeforeSend(e, t) {
		if (ce(this.config.before_send)) return e;
		var n = Object.keys(e.properties ?? {}).filter(fe), r = P(this.config.before_send) ? this.config.before_send : [this.config.before_send], i = e;
		for (var a of r) try {
			if (i = a(i), ce(i)) {
				var o = "Event '" + e.event + "' was rejected in beforeSend function";
				return de(e.event) ? U.warn(o + ". This can cause unexpected behavior.") : U.info(o), null;
			}
			i.properties && !L(i.properties) || U.warn("Event '" + e.event + "' has no properties after beforeSend function, this is likely an error.");
		} catch (n) {
			return U.error("Error in beforeSend function for event '" + e.event + "':", n), t?.(), null;
		}
		for (var s of n) if (i.properties && ce(i.properties[s])) return U.warn("Event '" + e.event + "' had its '" + s + "' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped."), null;
		return i;
	}
	getPageViewId() {
		return this.pageViewManager._currentPageview?.pageViewId;
	}
	captureTraceFeedback(e, t) {
		this.capture("$ai_feedback", {
			$ai_trace_id: String(e),
			$ai_feedback_text: t
		});
	}
	captureTraceMetric(e, t, n) {
		this.capture("$ai_metric", {
			$ai_trace_id: String(e),
			$ai_metric_name: t,
			$ai_metric_value: String(n)
		});
	}
	_checkLocalStorageForDebug(e) {
		var t = ue(e) && !e, n = Y._is_supported() && Y._get("ph_debug") === "true";
		return !t && (!!n || e);
	}
}, e.__defaultExtensionClasses = {}, e._noopLogger = {
	trace: gg = () => {},
	debug: gg,
	info: gg,
	warn: gg,
	error: gg,
	fatal: gg
}, e);
(function(e, t) {
	for (var n = 0; t.length > n; n++) e.prototype[t[n]] = ns(e.prototype[t[n]]);
})(c0, ["identify"]);
var l0 = [
	[
		"autocapture",
		"AnalyticsExtensions",
		["autocapture"],
		(e) => !!e.autocapture
	],
	[
		"capture_heatmaps",
		"AnalyticsExtensions",
		["heatmaps"],
		(e) => !!(e.capture_heatmaps ?? e.enable_heatmaps)
	],
	[
		"capture_dead_clicks",
		"AnalyticsExtensions",
		["deadClicksAutocapture"],
		(e) => !!e.capture_dead_clicks
	],
	[
		"capture_performance.web_vitals",
		"AnalyticsExtensions",
		["webVitalsAutocapture"],
		(e) => !0 === e.capture_performance || I(e.capture_performance) && !!e.capture_performance.web_vitals
	],
	[
		"capture_exceptions",
		"ErrorTrackingExtensions",
		["exceptionObserver", "exceptions"],
		(e) => I(e.capture_exceptions) ? !!(e.capture_exceptions.capture_unhandled_errors || e.capture_exceptions.capture_unhandled_rejections || e.capture_exceptions.capture_console_errors) : !!e.capture_exceptions
	],
	[
		"tracing_headers",
		"TracingExtensions",
		["tracingHeaders"],
		(e) => {
			var t;
			return !((t = e.tracing_headers ?? e.addTracingHeaders ?? e.__add_tracing_headers) == null || !t.length);
		}
	],
	[
		"trace_propagation_targets",
		"TracingExtensions",
		["tracingHeaders"],
		(e) => {
			var t, n;
			return !((t = e.tracing_headers ?? e.addTracingHeaders ?? e.__add_tracing_headers) != null && t.length || (n = e.trace_propagation_targets) == null || !n.length);
		}
	],
	[
		"opt_in_site_apps",
		"SiteAppsExtensions",
		["siteApps"],
		(e) => !!e.opt_in_site_apps
	],
	[
		"capture_webmcp",
		"WebMCPExtensions",
		["webMCP"],
		(e) => !!e.capture_webmcp
	],
	[
		"logs.captureConsoleLogs",
		"LogsExtensions",
		["logs"],
		(e) => {
			var t;
			return !((t = e.logs) == null || !t.captureConsoleLogs);
		}
	],
	[
		"metrics.network",
		"MetricsExtensions",
		["metrics"],
		(e) => {
			var t;
			return !((t = e.metrics) == null || !t.network);
		}
	],
	[
		"disable_web_experiments: false",
		"ExperimentsExtensions",
		["experiments", "featureFlags"],
		(e) => !1 === e.disable_web_experiments
	]
];
c0.__warnIfExtensionsMissing = function(e, t) {
	l0.forEach((n) => {
		var r = n[0], i = n[1], a = n[2], o = n[3];
		if (a.some((e) => !t[e]) && o(e)) {
			var s = a.length === 1, c = s ? i + "." + a[0] : i;
			U.warn(r + " is set, but " + c + " is not loaded, so it has no effect. With the slim bundle, " + (s ? "pass extensionClasses: { " + a[0] + ": " + c + " } from 'posthog-js/dist/extension-bundles'" : "spread " + i + " from 'posthog-js/dist/extension-bundles' into extensionClasses") + ".");
		}
	});
};
var u0 = function() {
	s.SDK_DIST_CHANNEL = "npm";
	var e = g_[_1] = new c0();
	return function() {
		function e() {
			e.done || (e.done = !0, gh = !1, W(g_, function(e) {
				e._dom_loaded();
			}));
		}
		d != null && d.addEventListener ? d.readyState === "complete" ? e() : K(d, "DOMContentLoaded", e, { capture: !1 }) : c && U.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized");
	}(), e;
}();
// src/modules/analytics/posthog.js
function d0(e, t) {
	u0.capture(e, t);
}
function f0() {
	typeof window.self == "string" && (v(), window.self = window), function() {
		try {
			u0.init("phc_rlYc31x7Pvbc1XzLuePdrHh1JIFq4ClkniLjoqs0V1N", {
				advanced_disable_decide: !0,
				advanced_disable_feature_flags: !0,
				advanced_disable_feature_flags_on_first_load: !0,
				advanced_disable_toolbar_metrics: !0,
				api_host: "https://us.i.posthog.com",
				autocapture: !1,
				capture_pageview: !1,
				disable_compression: !1,
				disable_persistence: !0,
				disable_session_recording: !0,
				disable_surveys: !0,
				person_profiles: "identified_only"
			});
		} catch (e) {
			l(e);
		}
	}();
}
export { f0 as n, d0 as t };

//# sourceMappingURL=posthog-CndllWJo.js.map