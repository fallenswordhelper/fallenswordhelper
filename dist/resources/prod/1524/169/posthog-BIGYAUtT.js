import { t as e } from "./playerName-DcsEZkPi.js";
import { t } from "./stdout-CEYj9Hko.js";
// node_modules/posthog-js/dist/module.no-external.js
var n = {
	DEBUG: !1,
	LIB_VERSION: "1.458.9",
	LIB_NAME: "web",
	JS_SDK_VERSION: "0.16.4"
}, r = n, i = "u" > typeof window ? window : void 0, a = "u" > typeof globalThis ? globalThis : i, o = a?.navigator, s = a?.document, c = a?.location, l = a?.fetch, u = a?.XMLHttpRequest && "withCredentials" in new a.XMLHttpRequest() ? a.XMLHttpRequest : void 0, d = a?.AbortController, f = a?.CompressionStream, p = o?.userAgent, m = typeof globalThis < "u" ? globalThis : i;
m && typeof self > "u" && (m.self = m), m && typeof File > "u" && (m.File = function() {});
var h = i ?? {}, g = (e) => e?.config.require_subresource_integrity ? e.__loadExternalDependency : h.__PosthogExtensions__?.loadExternalDependency, _ = "$early_access_features", v = "$active_feature_flags", y = "$feature_flag_details", b = "$feature_flag_errors", x = "$feature_flag_evaluated_at", S = "$feature_flag_request_id", C = "$minimal_flag_called_events", w = "$enabled_feature_flags", T = "$stored_group_properties", E = "$stored_person_properties", ee = "$flag_call_reported", D = "$flag_call_reported_session_id", O = "$feature_flag_payloads", k = "$override_feature_flags", te = "$override_feature_flag_payloads", ne = "visibilitychange", re = "$web_vitals_enabled_server_side", ie = "$web_vitals_allowed_metrics", ae = "$autocapture_disabled_server_side", oe = "$exception_capture_enabled_server_side", se = function(e) {
	return e.AnonymousId = "anonymous_id", e.DistinctId = "distinct_id", e.Props = "props", e.EnablePersonProcessing = "enable_person_processing", e.PersonMode = "person_mode", e.FeatureFlagDetails = "feature_flag_details", e.FeatureFlags = "feature_flags", e.FeatureFlagPayloads = "feature_flag_payloads", e.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", e.BootstrapFeatureFlags = "bootstrap_feature_flags", e.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", e.OverrideFeatureFlags = "override_feature_flags", e.Queue = "queue", e.AiQueue = "ai_queue", e.AiCaptureQueue = "ai_capture_queue", e.LogsQueue = "logs_queue", e.OptedOut = "opted_out", e.SessionId = "session_id", e.SessionStartTimestamp = "session_start_timestamp", e.SessionLastTimestamp = "session_timestamp", e.PersonProperties = "person_properties", e.GroupProperties = "group_properties", e.InstalledAppBuild = "installed_app_build", e.InstalledAppVersion = "installed_app_version", e.SessionReplay = "session_replay", e.PushRegistered = "push_registered", e.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", e.SessionReplayTriggerGroupsActivation = "session_replay_trigger_groups_activation", e.SurveyLastSeenDate = "survey_last_seen_date", e.SurveysInProgress = "surveys_in_progress", e.SurveysSeen = "surveys_seen", e.Surveys = "surveys", e.RemoteConfig = "remote_config", e.FlagsEndpointWasHit = "flags_endpoint_was_hit", e.DeviceId = "device_id", e;
}({}), ce = function(e) {
	return e.GZipJS = "gzip-js", e.Base64 = "base64", e;
}({}), le = [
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
], ue = ["token"];
function A(e, t) {
	return e.indexOf(t) !== -1;
}
var de = function(e) {
	return e.trim();
}, fe = function(e) {
	return e.replace(/^\$/, "");
};
function pe(e) {
	let t = [];
	return JSON.stringify(e, function(e, n) {
		if (typeof n == "bigint") return n.toString();
		if (typeof n != "function" && typeof n != "symbol") {
			if (n instanceof Error) return {
				name: n.name,
				message: n.message,
				stack: n.stack
			};
			if (n && typeof n == "object") {
				for (; t.length > 0 && t[t.length - 1] !== this;) t.pop();
				if (t.includes(n)) return "[Circular]";
				t.push(n);
			}
			return n;
		}
	}) ?? "null";
}
var me = Object.prototype, he = me.hasOwnProperty, ge = me.toString, j = Array.isArray || function(e) {
	return ge.call(e) === "[object Array]";
}, M = (e) => typeof e == "function", N = (e) => e === Object(e) && !j(e), P = (e) => {
	if (N(e)) {
		for (let t in e) if (he.call(e, t)) return !1;
		return !0;
	}
	return !1;
}, F = (e) => e === void 0, I = (e) => ge.call(e) == "[object String]", _e = (e) => I(e) && e.trim().length === 0, L = (e) => e === null, R = (e) => F(e) || L(e), z = (e) => ge.call(e) == "[object Number]" && e == e, ve = (e) => z(e) && e > 0, ye = (e) => ge.call(e) === "[object Boolean]", be = (e) => A(le, e), xe = (e) => A(ue, e);
function Se(e) {
	return typeof e != "object" || !e;
}
function Ce(e, t) {
	return {}.toString.call(e) === `[object ${t}]`;
}
function we(e) {
	switch ({}.toString.call(e)) {
		case "[object Error]":
		case "[object Exception]":
		case "[object DOMException]":
		case "[object DOMError]":
		case "[object WebAssembly.Exception]": return !0;
		default: return Ee(e, Error);
	}
}
function Te(e) {
	return "u" > typeof Event && Ee(e, Event);
}
function Ee(e, t) {
	try {
		return e instanceof t;
	} catch {
		return !1;
	}
}
var De = [
	!0,
	"true",
	1,
	"1",
	"yes"
], Oe = (e) => A(De, e), ke = [
	!1,
	"false",
	0,
	"0",
	"no"
];
function Ae(e, t, n, r, i, a, o) {
	try {
		var s = e[a](o), c = s.value;
	} catch (e) {
		n(e);
		return;
	}
	s.done ? t(c) : Promise.resolve(c).then(r, i);
}
function B(e) {
	return function() {
		var t = this, n = arguments;
		return new Promise(function(r, i) {
			var a = e.apply(t, n);
			function o(e) {
				Ae(a, r, i, o, s, "next", e);
			}
			function s(e) {
				Ae(a, r, i, o, s, "throw", e);
			}
			o(void 0);
		});
	};
}
var je = /* @__PURE__ */ "amazonbot,amazonproductbot,app.hypefactors.com,applebot,archive.org_bot,awariobot,backlinksextendedbot,baiduspider,bingbot,bingpreview,chrome-lighthouse,dataforseobot,deepscan,duckduckbot,facebookexternal,facebookcatalog,http://yandex.com/bots,hubspot,ia_archiver,leikibot,linkedinbot,meta-externalagent,mj12bot,msnbot,nessus,petalbot,pinterestbot,prerender,rogerbot,screaming frog,sebot-wa,sitebulb,slackbot,slurp,trendictionbot,turnitin,twitterbot,vercel-screenshot,vercelbot,yahoo! slurp,yandexbot,zoombot,bot.htm,bot.php,(bot;,bot/,crawler,ahrefsbot,ahrefssiteaudit,semrushbot,siteauditbot,splitsignalbot,gptbot,oai-searchbot,chatgpt-user,perplexitybot,better uptime bot,sentryuptimebot,uptimerobot,headlesschrome,lightpanda,cypress,google-hoteladsverifier,adsbot-google,apis-google,duplexweb-google,feedfetcher-google,google favicon,google web preview,google-read-aloud,googlebot,googleother,google-cloudvertexbot,googleweblight,mediapartners-google,storebot-google,google-inspectiontool,bytespider".split(","), Me = /* @__PURE__ */ new Map(), Ne = function(e, t = []) {
	if (!e) return !1;
	let n = function(e, t) {
		let n = "";
		for (let e = 0; t.length > e; e++) {
			let r = t[e];
			n += r.length + ":" + r;
		}
		return e.length + ":" + e + "|" + t.length + ":" + n;
	}(e, t), r = Me.get(n);
	if (r !== void 0) return r;
	let i = e.toLowerCase(), a = je.concat(t).some((e) => i.indexOf(e.toLowerCase()) !== -1);
	return 256 > Me.size || Me.clear(), Me.set(n, a), a;
};
function Pe(e, t, n, r, i) {
	return t > n && (r.warn("min cannot be greater than max."), t = n), z(e) ? e > n ? (r.warn(" cannot be  greater than max: " + n + ". Using max value instead."), n) : t > e ? (r.warn(" cannot be less than min: " + t + ". Using min value instead."), t) : e : (r.warn(" must be a number. using max or fallback. max: " + n + ", fallback: " + i), Pe(i ?? n, t, n, r));
}
var Fe = class {
	constructor(e) {
		this._buckets = /* @__PURE__ */ new Map(), this._lastRemoval = -1 / 0, this._onBucketRateLimited = e._onBucketRateLimited, this._bucketSize = Pe(e.bucketSize, 0, 100, e._logger), this._refillRate = Pe(e.refillRate, 0, this._bucketSize, e._logger), this._refillInterval = Pe(e.refillInterval, 0, 864e5, e._logger), this._maxBuckets = e.maxBuckets ?? 1 / 0;
	}
	_applyRefill(e, t) {
		let n = Math.floor((t - e.lastAccess) / this._refillInterval);
		n > 0 && (e.tokens = Math.min(e.tokens + n * this._refillRate, this._bucketSize), e.lastAccess += n * this._refillInterval);
	}
	_removeRefilledBuckets(e) {
		if (e - this._lastRemoval >= this._refillInterval) {
			this._lastRemoval = e;
			for (let [t, n] of this._buckets) this._applyRefill(n, e), n.tokens === this._bucketSize && this._buckets.delete(t);
		}
	}
	_getBucket(e, t) {
		let n = this._buckets.get(e);
		return n || (this._maxBuckets > this._buckets.size || this._removeRefilledBuckets(t), this._maxBuckets > this._buckets.size ? (n = {
			tokens: this._bucketSize,
			lastAccess: t
		}, this._buckets.set(e, n)) : (this._overflow ??= {
			tokens: this._bucketSize,
			lastAccess: t
		}, n = this._overflow)), this._applyRefill(n, t), n;
	}
	consumeRateLimit(e) {
		var t;
		let n = this._getBucket(String(e), Date.now());
		return n.tokens === 0 || (n.tokens--, n.tokens === 0 && ((t = this._onBucketRateLimited) == null || t.call(this, e)), n.tokens === 0);
	}
	stop() {
		this._buckets.clear(), this._overflow = void 0, this._lastRemoval = -1 / 0;
	}
}, Ie = "Mobile", Le = "Android", Re = "Tablet", ze = "Android Tablet", Be = "iPad", Ve = "Apple Watch", He = "Safari", Ue = "BlackBerry", We = "Samsung Internet", Ge = "Chrome", Ke = "Chrome iOS", qe = "Internet Explorer", Je = "Internet Explorer Mobile", Ye = "Opera", Xe = "Microsoft Edge", Ze = "Firefox", Qe = "Firefox iOS", $e = "Nintendo", et = "PlayStation", tt = "Xbox", nt = "Android Mobile", rt = "Mobile Safari", it = "Windows", at = "Windows Phone", ot = "Nokia", V = "Ouya", st = "Generic tablet", ct = "Konqueror", lt = "Oculus Browser", ut = "Vivaldi", dt = "Yandex", ft = "Whale", pt = "QQ Browser", mt = "DuckDuckGo", ht = "Pale Moon", gt = "Waterfox", _t = "Brave", vt = "Claude", yt = "Codex", bt = "ChatGPT", xt = "Google Search App", St = /* @__PURE__ */ RegExp("Version/(\\d+(\\.\\d+)?)"), Ct = /* @__PURE__ */ RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"), wt = new RegExp(tt, "i"), Tt = /* @__PURE__ */ RegExp("PlayStation \\w+", "i"), Et = /* @__PURE__ */ RegExp("Nintendo \\w+", "i"), Dt = /* @__PURE__ */ RegExp("BlackBerry|PlayBook|BB10", "i"), Ot = {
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
}, kt = function(e, t, n, r) {
	return t ||= "", function(e) {
		return e?.brave ? _t : null;
	}(n) || (r?.detectGoogleSearchApp && A(e, "GSA/") ? xt : A(e, " OPR/") && A(e, "Mini") ? "Opera Mini" : A(e, " OPR/") ? Ye : Dt.test(e) ? Ue : A(e, "IEMobile") || A(e, "WPDesktop") ? Je : A(e, "OculusBrowser") ? lt : A(e, "SamsungBrowser") ? We : A(e, "Edge") || A(e, "Edg/") ? Xe : A(e, "Vivaldi/") ? ut : A(e, "YaBrowser/") ? dt : A(e, "Whale/") ? ft : A(e, "QQBrowser/") && !/MicroMessenger/i.test(e) ? pt : A(e, "DuckDuckGo/") || A(e, "Ddg/") ? mt : A(e, "Claude/") ? vt : A(e, "Codex/") ? yt : A(e, "ChatGPT/") ? bt : A(e, "FBIOS") ? "Facebook Mobile" : A(e, "UCWEB") || A(e, "UCBrowser") ? "UC Browser" : A(e, "CriOS") ? Ke : A(e, "CrMo") || A(e, Ge) ? Ge : A(e, Le) && A(e, He) ? nt : A(e, "FxiOS") ? Qe : A(e.toLowerCase(), ct.toLowerCase()) ? ct : A(e, "Brave/") ? _t : ((e, t) => t && A(t, "Apple") || function(e) {
		return A(e, He) && !A(e, Ge) && !A(e, Le);
	}(e))(e, t) ? A(e, Ie) ? rt : He : A(e, "PaleMoon/") ? ht : A(e, "Waterfox/") ? gt : A(e, Ze) ? Ze : A(e, "MSIE") || A(e, "Trident/") ? qe : A(e, "Gecko") ? Ze : "");
}, At = {
	[Je]: [/* @__PURE__ */ RegExp("rv:(\\d+(\\.\\d+)?)")],
	[Xe]: [/* @__PURE__ */ RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
	[Ge]: [/* @__PURE__ */ RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
	[Ke]: [/* @__PURE__ */ RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
	"UC Browser": [/* @__PURE__ */ RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
	[He]: [St],
	[rt]: [St],
	[Ye]: [/* @__PURE__ */ RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
	[Ze]: [/* @__PURE__ */ RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
	[Qe]: [/* @__PURE__ */ RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
	[ct]: [/* @__PURE__ */ RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
	[Ue]: [/* @__PURE__ */ RegExp("BlackBerry (\\d+(\\.\\d+)?)"), St],
	[nt]: [/* @__PURE__ */ RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
	[We]: [/* @__PURE__ */ RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
	[lt]: [/* @__PURE__ */ RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
	[ut]: [/* @__PURE__ */ RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
	[dt]: [/* @__PURE__ */ RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
	[ft]: [/* @__PURE__ */ RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
	[pt]: [/* @__PURE__ */ RegExp("M?QQBrowser\\/(\\d+(\\.\\d+)?)")],
	[_t]: [/* @__PURE__ */ RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
	[vt]: [Ct],
	[yt]: [Ct],
	[bt]: [Ct],
	[mt]: [/* @__PURE__ */ RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
	[ht]: [/* @__PURE__ */ RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
	[gt]: [/* @__PURE__ */ RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
	[xt]: [/* @__PURE__ */ RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
	[qe]: [/* @__PURE__ */ RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
	Mozilla: [/* @__PURE__ */ RegExp("rv:(\\d+(\\.\\d+)?)")]
}, jt = function(e, t, n, r) {
	let i = At[kt(e, t, n, r)];
	if (F(i)) return null;
	for (let t = 0; i.length > t; t++) {
		let n = e.match(i[t]);
		if (n) return parseFloat(n[n.length - 2]);
	}
	return null;
}, Mt = [
	[/* @__PURE__ */ RegExp("Xbox; Xbox (.*?)[);]", "i"), (e) => [tt, e && e[1] || ""]],
	[new RegExp($e, "i"), [$e, ""]],
	[new RegExp(et, "i"), [et, ""]],
	[Dt, [Ue, ""]],
	[new RegExp(it, "i"), (e, t) => {
		if (/Phone/.test(t) || /WPDesktop/.test(t)) return [at, ""];
		if (new RegExp(Ie).test(t) && !/IEMobile\b/.test(t)) return ["Windows Mobile", ""];
		let n = /Windows NT ([0-9.]+)/i.exec(t);
		if (n && n[1]) {
			let e = Ot[n[1]] || "";
			return /arm/i.test(t) && (e = "RT"), [it, e];
		}
		return [it, ""];
	}],
	[/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, (e) => e && e[3] ? ["iOS", [
		e[3],
		e[4],
		e[5] || "0"
	].join(".")] : ["iOS", ""]],
	[/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, (e) => {
		let t = "";
		return e && e.length >= 3 && (t = F(e[2]) ? e[3] : e[2]), ["watchOS", t];
	}],
	[/* @__PURE__ */ RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), (e) => e && e[2] ? [Le, [
		e[2],
		e[3],
		e[4] || "0"
	].join(".")] : [Le, ""]],
	[/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, (e) => {
		let t = ["Mac OS X", ""];
		return e && e[1] && (t[1] = [
			e[1],
			e[2],
			e[3] || "0"
		].join(".")), t;
	}],
	[/Mac/i, ["Mac OS X", ""]],
	[/CrOS/, ["Chrome OS", ""]],
	[/Linux|debian/i, ["Linux", ""]]
], Nt = function(e) {
	for (let t = 0; Mt.length > t; t++) {
		let [n, r] = Mt[t], i = n.exec(e), a = i && (M(r) ? r(i, e) : r);
		if (a) return a;
	}
	return ["", ""];
}, Pt = function(e) {
	return Et.test(e) ? $e : Tt.test(e) ? et : wt.test(e) ? tt : new RegExp(V, "i").test(e) ? V : (/* @__PURE__ */ RegExp("(Windows Phone|WPDesktop)", "i")).test(e) ? at : /iPad/.test(e) ? Be : /iPod/.test(e) ? "iPod Touch" : /iPhone/.test(e) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(e) ? Ve : Dt.test(e) ? Ue : /(kobo)\s(ereader|touch)/i.test(e) ? "Kobo" : new RegExp(ot, "i").test(e) ? ot : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(e) || /(kf[a-z]+)( bui|\)).+silk\//i.test(e) ? "Kindle Fire" : /(Android|ZTE)/i.test(e) ? new RegExp(Ie).test(e) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(e) || /pixel[\daxl ]{1,6}/i.test(e) && !/pixel c/i.test(e) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(e) || /lmy47v/i.test(e) && !/QTAQZ3/i.test(e) ? Le : ze : (/* @__PURE__ */ RegExp("(pda|Mobile)", "i")).test(e) ? "Generic mobile" : new RegExp(Re, "i").test(e) && !(/* @__PURE__ */ RegExp("Tablet pc", "i")).test(e) ? st : "";
}, Ft = function(e, t) {
	let n = Pt(e);
	return n === Be || n === ze || n === "Kobo" || n === "Kindle Fire" || n === st ? Re : n === $e || n === tt || n === et || n === V ? "Console" : n === Ve ? "Wearable" : n ? Ie : t?.userAgentDataPlatform === "Android" && (t?.maxTouchPoints ?? 0) > 0 ? 600 > Math.min((r = t?.screenWidth) ?? 0, (i = t?.screenHeight) ?? 0) / ((a = t?.devicePixelRatio) ?? 1) ? Ie : Re : "Desktop";
	var r, i, a;
}, It = /\bFBAV\/(\d+(?:\.\d+)*)/i, Lt = [
	[/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
	[/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
	[
		/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i,
		"Messenger",
		It
	],
	[
		/\bFBAN\/EMA\b/i,
		"Facebook Lite",
		It
	],
	[
		/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i,
		"Facebook",
		It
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
], Rt = "[Truncated]", zt = "[Unserializable]";
function Bt(e) {
	let t = "";
	for (let n = 0; e.length > n; n++) {
		let r = e.charCodeAt(n);
		if (55296 > r || r > 56319) t += 56320 > r || r > 57343 ? e[n] : "�";
		else {
			let r = e.charCodeAt(n + 1);
			56320 > r || r > 57343 ? t += "�" : (t += e[n] + e[n + 1], n++);
		}
	}
	return t;
}
function Vt(e, t) {
	if (!t) return e;
	let n = [];
	try {
		n = Object.keys(t);
	} catch {
		n = [];
	}
	for (let r of n) {
		let n;
		try {
			n = t[r];
		} catch {
			n = zt;
		}
		Object.defineProperty(e, r, {
			value: n,
			enumerable: !0,
			writable: !0,
			configurable: !0
		});
	}
	return e;
}
var Ht = 3e5, Ut = class {
	record(e) {
		if (e.kind === "too-large") return;
		if (e.kind !== "retry-later") return void this.reset();
		if (!e.retryAfterMs) return;
		let t = this.isOpen(), n = Date.now(), r = Math.min(e.retryAfterMs, Ht);
		if (!t) return this._installedAt = n, void (this._until = n + r);
		this._until = Math.max(this._until, Math.min(n + r, this._installedAt + Ht));
	}
	remainingMs() {
		let e = Date.now();
		if (this._installedAt - 5e3 > e) return this.reset(), 0;
		let t = Math.min(Ht, Math.max(0, this._until - e));
		return t === 0 && this.reset(), t;
	}
	isOpen() {
		return this.remainingMs() > 0;
	}
	reset() {
		this._until = 0, this._installedAt = 0;
	}
	constructor() {
		this._until = 0, this._installedAt = 0;
	}
}, Wt = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
function Gt(e, t) {
	return typeof (n = e) == "string" && Wt.test(n) ? e : t();
	var n;
}
function Kt(e, t) {
	let n = Error(t);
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
function qt(e) {
	return e && e.split("#")[0];
}
function Jt(e, t) {
	let n = setTimeout(e, t);
	return n != null && n.unref && n?.unref(), n;
}
function Yt(e, t, n) {
	return Xt.apply(this, arguments);
}
function Xt() {
	return (Xt = B(function* (e, t, n) {
		let r;
		try {
			return yield Promise.race([e, new Promise((e, i) => {
				r = Jt(() => {
					try {
						n?.(), e();
					} catch (e) {
						i(e);
					}
				}, t);
			})]);
		} finally {
			clearTimeout(r);
		}
	})).apply(this, arguments);
}
function Zt(e) {
	return Zt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, Zt(e);
}
function Qt(e, t, n) {
	return (t = function(e) {
		var t = function(e) {
			if (Zt(e) != "object" || !e) return e;
			var t = e[Symbol.toPrimitive];
			if (t !== void 0) {
				var n = t.call(e, "string");
				if (Zt(n) != "object") return n;
				throw TypeError("@@toPrimitive must return a primitive value.");
			}
			return String(e);
		}(e);
		return Zt(t) == "symbol" ? t : t + "";
	}(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function $t(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function H(e) {
	for (var t = 1; arguments.length > t; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? $t(Object(n), !0).forEach(function(t) {
			Qt(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : $t(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function en(e, t) {
	let n = `$survey_${t}/${e.id}`;
	return e.current_iteration && e.current_iteration > 0 && (n = `$survey_${t}/${e.id}/${e.current_iteration}`), n;
}
function tn(e) {
	var t;
	return !!((t = e.conditions) != null && (t = t.events) != null && (t = t.values) != null && t.length);
}
var nn = (e, t) => {
	let n = e[t];
	if (n === "*") return {
		length: 1,
		min: 0,
		max: 1 / 0
	};
	if (n === "+") return {
		length: 1,
		min: 1,
		max: 1 / 0
	};
	if (n === "?") return {
		length: 1,
		min: 0,
		max: 1
	};
	if (n !== "{") return null;
	let r = /^\{(\d+)(,(\d*))?\}/.exec(e.slice(t));
	if (!r) return null;
	let i = Number(r[1]), a = r[2] ? r[3] === "" ? 1 / 0 : Number(r[3]) : i;
	return {
		length: r[0].length,
		min: i,
		max: a
	};
}, rn = (e) => ({
	atoms: [],
	variable: !1,
	complex: !1,
	flags: e
}), an = /^\(\?([ims]*)(?:-([ims]*))?:/, on = (e, t, n) => ["i", "s"].filter((r) => 0 > n.indexOf(r) && (e + t).indexOf(r) >= 0).join(""), sn = {
	n: "\n",
	r: "\r",
	t: "	",
	f: "\f",
	v: "\v"
}, cn = (e, t) => t ? [e, e.toUpperCase()] : [e], ln = (e) => {
	if (e.complex) return !1;
	let t = e.flags.indexOf("i") >= 0, n = ((e, t) => {
		let n = {
			delimiterPositions: Object.create(null),
			optionalLiterals: Object.create(null),
			literalsBySpelling: Object.create(null),
			nonLiteralSources: [],
			variableTermsBefore: [],
			variableTerms: 0
		}, r = Object.create(null);
		return e.atoms.forEach((e, i) => {
			var a;
			n.variableTermsBefore.push(n.variableTerms), e.max > e.min && n.variableTerms++;
			let o = e.literal;
			o === void 0 ? e.zeroWidth || r[e.source] || (r[e.source] = !0, n.nonLiteralSources.push(e.source)) : (((e) => e.literal !== void 0 && e.min === e.max && e.min > 0)(e) ? ((a = n.delimiterPositions)[o] || (a[o] = [])).push(i) : n.optionalLiterals[o] = !0, cn(o, t).forEach((e) => {
				let t = n.literalsBySpelling[e];
				n.literalsBySpelling[e] = t === void 0 || t === o ? o : null;
			}));
		}), n;
	})(e, t), r = Object.keys(n.delimiterPositions);
	if (r.length === 0 || n.nonLiteralSources.length * r.length > 1e4) return !1;
	let i = (a = e.flags, n.nonLiteralSources.map((e) => {
		try {
			return RegExp(`^(?:${e})$`, a);
		} catch {
			return /[^]/;
		}
	}));
	var a;
	return r.some((e) => ((e, t, n, r) => !t.optionalLiterals[e] && cn(e, n).every((n) => t.literalsBySpelling[n] === e) && !r.some((t) => t.test(e)))(e, n, t, i) && ((e, t) => {
		let n = t.variableTermsBefore;
		for (let r = 0; e.length > r; r++) if ((e.length > r + 1 ? n[e[r + 1]] : t.variableTerms + n[e[0]]) - n[e[r]] > 1) return !1;
		return !0;
	})(n.delimiterPositions[e], n));
}, un = "invalid", dn = "unsafe", fn = /* @__PURE__ */ new Map(), pn = /* @__PURE__ */ new Set(), mn = (e) => {
	if (typeof e != "string") return un;
	let t = fn.get(e);
	if (t !== void 0) return t;
	let n;
	try {
		n = new RegExp(e);
	} catch {
		n = un;
	}
	return n !== un && ((e) => {
		let t = [rn("")], n, r, i = !1;
		for (let a = 0; e.length > a; a++) {
			let o = e[a], s = n, c = r, l = i && o === "?";
			n = void 0, r = void 0, i = !1;
			let u = t[t.length - 1];
			if (l) continue;
			let d = s || c ? nn(e, a) : null;
			if (d) {
				if (s && d.max > 1 && s.variable && !ln(s)) return !0;
				c && (c.min *= d.min, c.max *= d.max), u.variable ||= d.max > d.min, a += d.length - 1, i = !0;
				continue;
			}
			let f;
			if (o === "\\") {
				let t = e[a + 1] ?? "";
				a++, /[uxckpP0-9]/.test(t) ? (u.complex = !0, f = {
					source: "[^]",
					min: 1,
					max: 1
				}) : f = t === "b" || t === "B" ? {
					source: "",
					zeroWidth: !0,
					min: 1,
					max: 1
				} : /[dDwWsS]/.test(t) ? {
					source: `\\${t}`,
					min: 1,
					max: 1
				} : {
					source: `\\${t}`,
					literal: sn[t] ?? t,
					min: 1,
					max: 1
				};
			} else if (o === "[") {
				let t = a;
				for (a++; e.length > a && e[a] !== "]"; a++) e[a] === "\\" && a++;
				f = {
					source: e.slice(t, a + 1),
					min: 1,
					max: 1
				};
			} else if (o === "(") {
				let n = rn(u.flags);
				if (e[a + 1] === "?") {
					let t = e.slice(a), r = /^\(\?(?::|=|!|<=|<!|<[^>]*>)/.exec(t), i = r ? null : an.exec(t);
					r ? (a += r[0].length - 1, n.complex = /^\(\?<?[=!]/.test(r[0])) : i ? (a += i[0].length - 1, n.complex = !0, n.flags = on(u.flags, i[1], i[2] ?? "")) : (a++, n.complex = !0);
				}
				t.push(n);
			} else if (o === ")") {
				if (t.length > 1) {
					let e = t.pop(), r = t[t.length - 1];
					r.variable ||= e.variable, r.complex = !0, n = e;
				}
			} else o === "|" ? u.complex = !0 : f = o === "^" || o === "$" ? {
				source: "",
				zeroWidth: !0,
				min: 1,
				max: 1
			} : o === "." ? {
				source: ".",
				min: 1,
				max: 1
			} : {
				source: o,
				literal: o,
				min: 1,
				max: 1
			};
			f && (u.atoms.push(f), r = f);
		}
		return !1;
	})(e) && (n = dn, !pn.has(e) && 100 > pn.size && (pn.add(e), ((e) => {
		try {
			let t = "u" > typeof console ? console.warn : void 0;
			for (; typeof t == "function" && "__rrweb_original__" in t;) t = t.__rrweb_original__;
			typeof t == "function" && t.call(console, "[PostHog]", `Ignoring regex "${e}": a repeated group containing repetition can stall matching, so filters using it never match.`);
		} catch {}
	})(e))), 100 > fn.size || fn.clear(), fn.set(e, n), n;
}, hn = (e) => mn(e) === dn, gn = (e, t) => {
	let n = mn(t);
	if (n === un || n === dn) return !1;
	try {
		return n.test(e);
	} catch {
		return !1;
	}
}, _n = (e) => e.toLowerCase(), vn = {
	exact: (e, t) => t.some((t) => e.some((e) => t === e)),
	is_not: (e, t) => t.every((t) => e.every((e) => t !== e)),
	regex: (e, t) => t.some((t) => e.some((e) => gn(t, e))),
	not_regex: (e, t) => !e.some(hn) && t.every((t) => e.every((e) => !gn(t, e))),
	icontains: (e, t) => t.map(_n).some((t) => e.map(_n).some((e) => t.includes(e))),
	not_icontains: (e, t) => t.map(_n).every((t) => e.map(_n).every((e) => !t.includes(e))),
	gt: (e, t) => t.some((t) => {
		let n = parseFloat(t);
		return !isNaN(n) && e.some((e) => n > parseFloat(e));
	}),
	lt: (e, t) => t.some((t) => {
		let n = parseFloat(t);
		return !isNaN(n) && e.some((e) => n < parseFloat(e));
	})
};
function yn(e, t) {
	return !e || Object.entries(e).every(([e, n]) => {
		let r = t?.[e];
		if (r == null) return !1;
		let i = vn[n.operator];
		return !!i && i(n.values.map(String), [String(r)]);
	});
}
var bn, xn, Sn, Cn;
function wn(e) {
	let t = globalThis._posthogChunkIds, n = globalThis._debugIds;
	if (!t && !n) return;
	let r = t ? Object.keys(t) : [], i = n ? Object.keys(n) : [];
	if (Cn && Tn(t, r, xn) && Tn(n, i, Sn)) return Cn;
	xn = t ? H({}, t) : void 0, Sn = n ? H({}, n) : void 0, Cn = {}, bn ??= {};
	let a = (t, n) => {
		for (let r of t) {
			let t = n[r];
			if (!t) continue;
			let i = bn?.[r];
			if (i) {
				Cn[i] = t;
				continue;
			}
			let a = e(r);
			for (let e = a.length - 1; e >= 0; e--) {
				let n = a[e]?.filename;
				if (n) {
					Cn[n] = t, bn[r] = n;
					break;
				}
			}
		}
	};
	return n && a(i, n), t && a(r, t), Cn;
}
function Tn(e, t, n) {
	return e && n ? t.length === Object.keys(n).length && t.every((t) => e[t] === n[t]) : e === n;
}
var En = class {
	constructor(e, t, n = []) {
		this.coercers = e, this.stackParser = t, this.modifiers = n;
	}
	buildFromUnknown(e, t = {}) {
		let n = t && t.mechanism || {
			handled: !0,
			type: "generic"
		}, r = this.buildCoercingContext(n, t, 0).apply(e), i = this.buildParsingContext(t), a = this.parseStacktrace(r, i);
		return {
			$exception_list: this.convertToExceptionList(a, n),
			$exception_level: "error"
		};
	}
	modifyFrames(e) {
		var t = this;
		return B(function* () {
			for (let n of e) n.stacktrace && n.stacktrace.frames && j(n.stacktrace.frames) && (n.stacktrace.frames = yield t.applyModifiers(n.stacktrace.frames));
			return e;
		})();
	}
	coerceFallback(e) {
		return {
			type: "Error",
			value: "Unknown error",
			stack: e.syntheticException?.stack,
			synthetic: !0
		};
	}
	parseStacktrace(e, t) {
		let n, r;
		if (e.cause != null && (n = this.parseStacktrace(e.cause, t)), e.stack != "" && e.stack != null) try {
			r = this.applyChunkIds(this.stackParser(function(e) {
				let t = e.stack ?? "", n = `${e.type}: ${e.value}`;
				return !e.synthetic && e.value.includes("\n") && t.startsWith(n) ? t.slice(n.length) : t;
			}(e), e.synthetic ? t.skipFirstLines : 0), t.chunkIdMap);
		} catch {}
		return H(H({}, e), {}, {
			cause: n,
			stack: r,
			errors: e.errors?.map((e) => this.parseStacktrace(e, t))
		});
	}
	applyChunkIds(e, t) {
		return e.map((e) => (e.filename && t && (e.chunk_id = t[e.filename]), e));
	}
	applyCoercers(e, t) {
		for (let n of this.coercers) if (n.match(e)) return n.coerce(e, t);
		return this.coerceFallback(t);
	}
	applyModifiers(e) {
		var t = this;
		return B(function* () {
			let n = e;
			for (let e of t.modifiers) n = yield e(n);
			return n;
		})();
	}
	convertToExceptionList(e, t) {
		let n = [], r = (e, i, a) => {
			let o = n.length, s = i === void 0 ? H(H({ type: typeof t.type == "string" && t.type.length > 0 ? t.type : "generic" }, typeof t.handled == "boolean" ? { handled: t.handled } : t.handled === void 0 ? { handled: !0 } : {}), {}, {
				synthetic: typeof t.synthetic == "boolean" ? t.synthetic : e.synthetic,
				exception_id: o
			}) : {
				type: "chained",
				source: a,
				synthetic: e.synthetic,
				exception_id: o,
				parent_id: i
			}, c = {
				type: e.type,
				value: e.value,
				mechanism: s
			};
			e.stack && (c.stacktrace = {
				type: "raw",
				frames: e.stack
			}), n.push(c), e.cause && r(e.cause, o, "cause");
			for (let t of e.errors ?? []) r(t, o, "member");
		};
		return r(e), n;
	}
	buildParsingContext(e) {
		return {
			chunkIdMap: wn(this.stackParser),
			skipFirstLines: e.skipFirstLines ?? 1
		};
	}
	getAggregateErrors(e) {
		try {
			if (we(e)) {
				let t = Object.getPrototypeOf(e);
				for (let n = 0; t && 100 > n; n++) {
					let n = Object.getOwnPropertyDescriptor(t, "constructor")?.value;
					if (typeof n == "function" && n.name === "AggregateError") {
						let t = e.errors;
						return j(t) ? t : void 0;
					}
					t = Object.getPrototypeOf(t);
				}
			}
		} catch {}
	}
	buildCoercingContext(e, t, n = 0) {
		let r = 0, i = 0, a = !1, o = /* @__PURE__ */ new Set(), s = [], c = {}, l = (e, t, n = 0) => {
			let l = u(t, n), d = l.apply;
			if (l.apply = (t) => {
				s.push(e);
				try {
					return d(t);
				} finally {
					s.pop();
				}
			}, n > 4 || n > 0 && s.indexOf(e) !== -1) return this.coerceFallback(l);
			let f = typeof e == "object" && !!e || typeof e == "function";
			if (n === 0 && r >= 50 || f && o.has(e)) return;
			f && o.add(e), n === 0 && r++;
			let p = this.getAggregateErrors(e), m, h;
			a ||= !!p;
			try {
				if (m = this.applyCoercers(e, l), !m) throw c;
			} catch (e) {
				if (e === c) return void (n === 0 && r--);
				if (!a) throw e;
				m = this.coerceFallback(l);
			}
			if (!p || r >= 50) return m;
			try {
				h = p.length;
			} catch {
				return m;
			}
			if (!Number.isInteger(h) || 0 > h || h > 0xffffffff) return m;
			let g = [];
			for (let e = 0; 50 > r && 1e3 > i && h > e; e++) {
				let n;
				i++;
				try {
					n = l.next(p[e]);
				} catch {
					r++, n = this.coerceFallback(u(t + 1));
				}
				n && g.push(n);
			}
			return H(H({}, m), {}, { errors: g });
		}, u = (n, r = 0) => H(H({}, t), {}, {
			syntheticException: n == 0 ? t.syntheticException : void 0,
			mechanism: n == 0 ? e : {},
			apply(e) {
				let t = l(e, n, r + 1);
				if (!t) throw c;
				return t;
			},
			next: (e) => l(e, n + 1)
		}), d = u(n);
		return H(H({}, d), {}, { apply: (e) => l(e, n) ?? this.coerceFallback(d) });
	}
}, Dn = /^([a-z][a-z0-9.+-]+):/i, On = [
	"http",
	"https",
	"file",
	"blob",
	"app",
	"capacitor",
	"ionic",
	"webpack",
	"webpack-internal",
	"ng"
];
function kn(e) {
	if (!e || e === "<anonymous>") return !1;
	let t = Dn.exec(e);
	return !t || On.includes(t[1].toLowerCase());
}
function An(e, t, n, r, i) {
	let a = {
		platform: e,
		filename: t,
		function: n === "<anonymous>" ? "?" : n,
		in_app: kn(t)
	};
	return F(r) || (a.lineno = r), F(i) || (a.colno = i), a;
}
var jn = (e, t) => {
	let n = e.indexOf("safari-extension") !== -1, r = e.indexOf("safari-web-extension") !== -1;
	return n || r ? [e.indexOf("@") === -1 ? "?" : e.split("@")[0], n ? `safari-extension:${t}` : `safari-web-extension:${t}`] : [e, t];
}, Mn = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i, Nn = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i, Pn = /\((\S*)(?::(\d+))(?::(\d+))\)/, Fn = (e, t) => {
	let n = Mn.exec(e);
	if (n) {
		let [, e, r, i] = n;
		return An(t, e, "?", +r, +i);
	}
	let r = Nn.exec(e);
	if (r) {
		if (r[2] && r[2].indexOf("eval") === 0) {
			let e = Pn.exec(r[2]);
			e && (r[2] = e[1], r[3] = e[2], r[4] = e[3]);
		}
		let [e, n] = jn(r[1] || "?", r[2]);
		return An(t, n, e, r[3] ? +r[3] : void 0, r[4] ? +r[4] : void 0);
	}
}, In = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i, Ln = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i, Rn = (e, t) => {
	let n = In.exec(e);
	if (n) {
		if (n[3] && n[3].indexOf(" > eval") > -1) {
			let e = Ln.exec(n[3]);
			e && (n[1] = n[1] || "eval", n[3] = e[1], n[4] = e[2], n[5] = "");
		}
		let e = n[3], r = n[1] || "?";
		return [r, e] = jn(r, e), An(t, e, r, n[4] ? +n[4] : void 0, n[5] ? +n[5] : void 0);
	}
}, zn = /\(error: (.*)\)/;
function Bn(e, t) {
	return e.filename === t.filename && e.function === t.function && e.module === t.module && e.lineno === t.lineno && e.colno === t.colno;
}
function Vn(e) {
	for (let t = 1; 10 >= t; t++) {
		let n = e.length - 2 * t;
		if (0 > n) break;
		let r = !0;
		for (let i = 0; t > i; i++) if (!Bn(e[n + i], e[n + t + i])) {
			r = !1;
			break;
		}
		if (r) {
			for (let r = 0; t > r; r++) e[n + r] = e[n + t + r];
			return e.length = n + t, {
				start: n,
				length: t
			};
		}
	}
}
function Hn(e, t) {
	let n = t.start + t.length, r = Wn(e, t);
	r && e.splice(n + r === e.length ? n : t.start, r);
}
function Un(e, t) {
	let n = t.start;
	for (; n > 0 && Bn(e[n - 1], e[n - 1 + t.length]);) n--;
	return t.start - n;
}
function Wn(e, t) {
	let n = t.start + t.length, r = n;
	for (; e.length > r && Bn(e[r], e[r - t.length]);) r++;
	return r - n;
}
function Gn(e, t) {
	let n = t[0], r = e.length - (n ? Un(e, n) : 0);
	for (let n of t) r -= Wn(e, n);
	return r;
}
function Kn(e, t, n) {
	for (let r = 0; e.length > r; r++) {
		let i = e[(t + r) % e.length], a = e[(n + r) % e.length];
		if (i !== a) return a > i;
	}
	return !1;
}
var qn = class {
	match(e) {
		return this.isDOMException(e) || this.isDOMError(e);
	}
	coerce(e, t) {
		let n = I(e.stack);
		return {
			type: this.getType(e),
			value: this.getValue(e),
			stack: n ? e.stack : void 0,
			cause: e.cause ? t.next(e.cause) : void 0,
			synthetic: !1
		};
	}
	getType(e) {
		return this.isDOMError(e) ? "DOMError" : "DOMException";
	}
	getValue(e) {
		let t = e.name || (this.isDOMError(e) ? "DOMError" : "DOMException");
		return e.message ? `${t}: ${e.message}` : t;
	}
	isDOMException(e) {
		return Ce(e, "DOMException");
	}
	isDOMError(e) {
		return Ce(e, "DOMError");
	}
}, Jn = class {
	match(e) {
		return we(e);
	}
	coerce(e, t) {
		let n = this.getStack(e), r = n === void 0 ? t.syntheticException?.stack : void 0, i = !!r;
		return {
			type: this.getType(e),
			value: this.getMessage(e, t),
			stack: n ?? r,
			cause: e.cause ? t.next(e.cause) : void 0,
			synthetic: i
		};
	}
	getType(e) {
		return e.name || e.constructor.name;
	}
	getMessage(e, t) {
		let n = e.message;
		return String(n.error && typeof n.error.message == "string" ? n.error.message : n);
	}
	getStack(e) {
		try {
			let t = e.stacktrace;
			if (typeof t == "string" && t.length > 0) return t;
			let n = e.stack;
			return typeof n == "string" && n.length > 0 ? n : void 0;
		} catch {
			return;
		}
	}
}, Yn = class {
	match(e) {
		return !!Ce(e, "ErrorEvent") && (e.error != null || this._hasUsableMessage(e));
	}
	coerce(e, t) {
		if (e.error != null) return t.apply(e.error);
		let n = t.apply(e.message);
		return H(H({}, n), {}, {
			stack: this._buildLocationStack(e) ?? n.stack,
			synthetic: !0
		});
	}
	_hasUsableMessage(e) {
		return I(e.message) && e.message.length > 0;
	}
	_buildLocationStack(e) {
		let t = e, n = t.lineno ?? 0, r = t.colno ?? 0;
		if (I(t.filename) && t.filename.length !== 0 && n !== 0) return `Error\n    at ${t.filename}:${n}:${r}`;
	}
}, Xn = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i, Zn = class {
	match(e) {
		return typeof e == "string";
	}
	coerce(e, t) {
		let [n, r] = this.getInfos(e);
		return {
			type: n ?? "Error",
			value: r ?? e,
			stack: t.syntheticException?.stack,
			synthetic: !0
		};
	}
	getInfos(e) {
		let t = "Error", n = e, r = e.match(Xn);
		return r && (t = r[1], n = r[2]), [t, n];
	}
}, Qn = [
	"fatal",
	"error",
	"warning",
	"log",
	"info",
	"debug"
];
function $n(e, t = 40) {
	let n = Object.keys(e);
	if (n.sort(), !n.length) return "[object has no keys]";
	let r = "";
	for (let e of n) {
		let n = r ? `${r}, ${e}` : e;
		if (n.length > t) break;
		r = n;
	}
	return r;
}
var er = class {
	match(e) {
		return typeof e == "object" && !!e;
	}
	coerce(e, t) {
		let n = this.getErrorPropertyFromObject(e);
		return n ? t.apply(n) : {
			type: this.getType(e),
			value: this.getValue(e),
			stack: this.getStack(e) ?? t.syntheticException?.stack,
			level: this.isSeverityLevel(e.level) ? e.level : "error",
			synthetic: !0
		};
	}
	getType(e) {
		if (Te(e)) return e.constructor.name;
		let t = "name" in e ? e.name : void 0;
		return I(t) && !_e(t) ? t : "Error";
	}
	getValue(e) {
		if ("name" in e && typeof e.name == "string") {
			let t = `'${e.name}' captured as exception`;
			return "message" in e && typeof e.message == "string" && (t += ` with message: '${e.message}'`), t;
		}
		if ("message" in e && typeof e.message == "string") return e.message;
		let t = this.getObjectClassName(e);
		return `${t && t !== "Object" ? `'${t}'` : "Object"} captured as exception with keys: ${$n(e)}`;
	}
	isSeverityLevel(e) {
		return I(e) && !_e(e) && Qn.indexOf(e) >= 0;
	}
	getStack(e) {
		try {
			return I(e.stacktrace) && e.stacktrace.length > 0 ? e.stacktrace : I(e.stack) && e.stack.length > 0 ? e.stack : void 0;
		} catch {
			return;
		}
	}
	getErrorPropertyFromObject(e) {
		for (let t in e) if ({}.hasOwnProperty.call(e, t)) {
			let n = e[t];
			if (we(n)) return n;
		}
	}
	getObjectClassName(e) {
		try {
			let t = Object.getPrototypeOf(e);
			return t ? t.constructor.name : void 0;
		} catch {
			return;
		}
	}
}, tr = class {
	match(e) {
		return Te(e);
	}
	coerce(e, t) {
		let n = e.constructor.name;
		return {
			type: n,
			value: `${n} captured as exception with keys: ${$n(e)}`,
			stack: t.syntheticException?.stack,
			synthetic: !0
		};
	}
}, nr = class {
	match(e) {
		return Se(e);
	}
	coerce(e, t) {
		return {
			type: "Error",
			value: `Primitive value captured as exception: ${String(e)}`,
			stack: t.syntheticException?.stack,
			synthetic: !0
		};
	}
}, rr = class {
	match(e) {
		return Ce(e, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(e);
	}
	isCustomEventWrappingRejection(e) {
		if (!Te(e)) return !1;
		try {
			let t = e.detail;
			return typeof t == "object" && !!t && "reason" in t;
		} catch {
			return !1;
		}
	}
	coerce(e, t) {
		let n = this.getUnhandledRejectionReason(e);
		return Se(n) ? {
			type: "UnhandledRejection",
			value: `Non-Error promise rejection captured with value: ${String(n)}`,
			stack: t.syntheticException?.stack,
			synthetic: !0
		} : t.apply(n);
	}
	getUnhandledRejectionReason(e) {
		try {
			if ("reason" in e) return e.reason;
			if ("detail" in e && e.detail != null && typeof e.detail == "object" && "reason" in e.detail) return e.detail.reason;
		} catch {}
		return e;
	}
}, ir = "$message", ar = "$timestamp", or = /* @__PURE__ */ new Set([ir, ar]), sr = {
	enabled: !0,
	max_bytes: 32768
};
function cr(e) {
	return e ? {
		enabled: e.enabled ?? sr.enabled,
		max_bytes: ur(e.max_bytes, sr.max_bytes)
	} : H({}, sr);
}
var lr = class {
	constructor(e) {
		this._entries = [], this._totalBytes = 0, this._config = cr(e);
	}
	setConfig(e) {
		this._config = cr(e), this._trimToMaxBytes();
	}
	add(e) {
		let t = function(e) {
			let t;
			try {
				t = pe(e);
			} catch {
				return;
			}
			try {
				let e = JSON.parse(t);
				if (!N(e)) return;
				let n = e, r = n[ir], i = n[ar];
				return !I(r) || r.trim().length === 0 || !I(i) && !z(i) ? void 0 : {
					step: n,
					json: t
				};
			} catch {
				return;
			}
		}(e);
		if (!t) return;
		let n = function(e) {
			if ("u" > typeof TextEncoder) return new TextEncoder().encode(e).length;
			let t = encodeURIComponent(e), n = 0;
			for (let e = 0; t.length > e; e++) t[e] === "%" ? (n += 1, e += 2) : n += 1;
			return n;
		}(t.json);
		n > this._config.max_bytes || (this._entries.push({
			step: t.step,
			bytes: n
		}), this._totalBytes += n, this._trimToMaxBytes());
	}
	getAttachable() {
		return this._entries.map((e) => e.step);
	}
	clear() {
		this._entries = [], this._totalBytes = 0;
	}
	clearThrough(e) {
		let t = this._entries.findIndex((t) => t.step === e);
		if (t !== -1) {
			for (let e = 0; t >= e; e++) this._totalBytes -= this._entries[e].bytes;
			this._entries.splice(0, t + 1);
		}
	}
	size() {
		return this._entries.length;
	}
	_trimToMaxBytes() {
		for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
			let e = this._entries.shift();
			e && (this._totalBytes -= e.bytes);
		}
	}
};
function ur(e, t) {
	if (!z(e) || 1 / 0 === e || -1 / 0 === e) return t;
	let n = Math.floor(e);
	return 0 > n ? t : n;
}
var dr = "$error_tracking_suppression_rules", fr = "$error_tracking_capture_extension_exceptions", pr = "webkit-masked-url:", mr = [{
	value: "isolatedAPI.contexts.topHostname",
	exact: !1
}, {
	value: "No response from target",
	exact: !0
}], hr = [
	"chrome-extension://",
	"moz-extension://",
	"safari-extension:",
	"safari-web-extension:",
	pr
], gr = ["__firefox__", "__gCrWeb"];
function _r() {
	return new En([
		new qn(),
		new rr(),
		new Yn(),
		new Jn(),
		new tr(),
		new er(),
		new Zn(),
		new nr()
	], function(e, ...t) {
		return (n, r = 0) => {
			let i = [], a = n.split("\n"), o = Math.min(a.length, r + 1e3), s = [];
			for (let n = r; o > n; n++) {
				let r = a[n];
				if (r.length > 1024) continue;
				let o = zn.test(r) ? r.replace(zn, "$1") : r;
				if (!o.match(/\S*Error: /)) {
					for (let n of t) {
						let t = n(o, e);
						if (t) {
							i.push(t);
							let e = Vn(i);
							if (e) {
								for (let t = s.length - 1; t >= 0; t--) {
									let n = s[t];
									if (e.start >= n.start + n.length) break;
									s.pop();
								}
								s.push(e);
							}
							break;
						}
					}
					if (Gn(i, s) >= 50) break;
				}
			}
			let c = [...s].sort((e, t) => t.start - e.start), l = c[c.length - 1];
			if (l) {
				let e = Un(i, l);
				i.splice(l.start - e, e);
				for (let t of c) t.start -= e;
			}
			for (let e of c) Hn(i, e);
			return s.some((e) => e.start === 0 && i.length === e.length) && function(e) {
				let t = e.map((e) => `${e.function}|${e.filename}|${e.lineno}|${e.colno}|${e.module}`), n = 0;
				for (let e = 1; t.length > e; e++) Kn(t, e, n) && (n = e);
				e.push(...e.splice(0, n));
			}(i), function(e) {
				if (!e.length) return [];
				let t = Array.from(e);
				return t.reverse(), t.slice(0, 50).map((e) => {
					return H(H({}, e), {}, {
						filename: e.filename || (n = t, n[n.length - 1] || {}).filename,
						function: e.function || "?"
					});
					var n;
				});
			}(i);
		};
	}("web:javascript", Fn, Rn));
}
var vr = (e) => we(e) && (e.name === "RangeError" && e.message.indexOf("Maximum call stack size exceeded") === 0 || e.name === "InternalError" && e.message === "too much recursion");
function yr(e, t, n, r) {
	try {
		if (!I(t) || t.trim().length === 0) return void r.warn("Ignoring exception step because message must be a non-empty string");
		let { sanitizedProperties: i, droppedKeys: a } = function(e) {
			if (!e) return {
				sanitizedProperties: {},
				droppedKeys: []
			};
			let t = [];
			return {
				sanitizedProperties: Object.keys(e).reduce((n, r) => or.has(r) ? (t.push(r), n) : (n[r] = e[r], n), {}),
				droppedKeys: t
			};
		}(N(n) ? H({}, n) : {});
		a.length > 0 && r.warn("Ignoring reserved exception step fields", { droppedKeys: a }), e.add(H({
			[ir]: t,
			[ar]: (/* @__PURE__ */ new Date()).toISOString()
		}, i));
	} catch (e) {
		r.error("Failed to add exception step. Ignoring breadcrumb.", e);
	}
}
function br(e, t, n, r) {
	let i = e;
	if (t && R(e.$exception_steps)) try {
		let n = t.getAttachable();
		n.length > 0 && (i = H(H({}, e), {}, { $exception_steps: n }));
	} catch (e) {
		n.error("Failed to read buffered exception steps. Capturing exception without steps.", e);
	}
	if (!r?.hasExplicitRelease) {
		if (r?.configuredRelease) return H(H({}, i), r.configuredRelease);
		let e = function() {
			if ("u" > typeof process) {
				let e = process.env.POSTHOG_RELEASE_ID?.trim();
				if (e) return e;
			}
			let e = globalThis._posthogReleaseId;
			return typeof e == "string" && e.length > 0 ? e : void 0;
		}();
		if (e) return H(H({}, i), {}, { $release_id: e });
	}
	return i;
}
var xr = "$session_recording_remote_config", Sr = "$replay_sample_rate", Cr = "$replay_override_sampling", wr = "$replay_override_linked_flag", Tr = "$replay_override_url_trigger", Er = "$replay_override_event_trigger", Dr = "$session_is_sampled", Or = "$session_past_minimum_duration", kr = "$session_recording_url_trigger_activated_session", Ar = "$session_recording_event_trigger_activated_session", jr = "$sdk_debug_replay_event_trigger_status", Mr = "$sdk_debug_replay_linked_flag_trigger_status", Nr = "$sdk_debug_replay_matched_recording_trigger_groups", Pr = "$sdk_debug_replay_pending_trigger_conditions", Fr = "$sdk_debug_replay_remote_trigger_matching_config", Ir = "$sdk_debug_replay_trigger_groups_count", Lr = "$sdk_debug_replay_url_trigger_status", Rr = "$session_recording_start_reason";
function zr(e) {
	return "ph_replay_pending_buffer_" + JSON.stringify([e.persistence_name || e.token, e.token]);
}
var Br = "disabled", Vr = "lazy_loading", Hr = "$surveys", Ur = "$surveys_loaded_at", Wr = "PostHog loadExternalDependency extension not found.", Gr = "$surveys_activated", Kr = "$surveys_activated_session", qr = "$surveys_activated_timestamps", Jr = "$people_distinct_id", Yr = "distinct_id", Xr = "$device_id", Zr = "$device_model", Qr = "__alias", $r = "__cmpns", ei = "$fbc", ti = "$fbc_persistence", ni = "$fbp", ri = "$fbp_persistence", ii = "__timers", ai = "$heatmaps_enabled_server_side", oi = "$heatmaps_url_allowlist", si = "$dead_clicks_enabled_server_side", ci = "$product_tours_enabled_server_side", li = "$logs_capture_enabled_server_side", ui = "$session_recording_enabled_server_side", di = "$sesid", fi = "$debug_first_full_snapshot_timestamp", pi = "$sess_rec_flush_size", mi = "$groups", hi = "ph_product_tours", gi = "$product_tours_activated", _i = "$product_tours_activated_session", vi = "$conversations_widget_session_id", yi = "$conversations_ticket_id", bi = "$conversations_widget_state", xi = "$conversations_user_traits", Si = "$user_state", Ci = "$user_id", wi = "$client_session_props", Ti = "$capture_rate_limit", Ei = "$initial_campaign_params", Di = "$initial_referrer_info", Oi = "$initial_person_info", ki = "$epp", Ai = "$posthog_cookieless", ji = "$cookieless_mode", Mi = "$sdk_debug_extensions_init_method", Ni = "$sdk_debug_extensions_init_time_ms", Pi = "$sdk_debug_recording_script_not_loaded", Fi = "$sdk_debug_replay_stale_config", Ii = "anonymous", Li = "identified", Ri = "identified_only", zi = "beforeunload", Bi = "$pageview", Vi = "$pageleave", Hi = "$identify", Ui = "$groupidentify", Wi = (e) => {
	if (typeof e != "string") return e;
	try {
		return JSON.parse(e);
	} catch {
		return e;
	}
};
function Gi(e) {
	return typeof e == "string" || e;
}
function Ki(e) {
	return typeof e == "string" ? e : void 0;
}
var qi = /* @__PURE__ */ "$feature_flag.$feature_flag_response.$feature_flag_has_experiment.$feature_flag_id.$feature_flag_version.$feature_flag_reason.$feature_flag_request_id.$feature_flag_evaluated_at.$feature_flag_error.locally_evaluated.$groups.$process_person_profile.$geoip_disable.$current_url.$pathname.$referring_domain.utm_source.utm_medium.utm_campaign.utm_content.utm_term.gad_source.mc_cid.gclid.gclsrc.dclid.gbraid.wbraid.fbclid.msclkid.twclid.li_fat_id.igshid.ttclid.rdt_cid.epik.qclid.sccid.oppref.bfcid.irclid._kx.$session_id.$window_id.$lib.$lib_version.$device_id.$is_server.$release_id".split("."), Ji = "NativeGzipValidationError", Yi = (e) => e.length >= 2 && e[0] === 31 && e[1] === 139, Xi = (e, t) => e === ce.GZipJS || t === ce.GZipJS || t === "gzip", Zi = (e) => !(!e || typeof e != "object") && ("name" in e ? String(e.name) : "") === "NotReadableError", Qi, $i = (e) => {
	throw Kt(Ji, `Native gzip produced invalid output: ${e}`);
}, ea = 0, ta = !1, na = function() {
	var e = B(function* (e, t) {
		18 > e.size && $i("too-short");
		let n = new Uint8Array(yield e.slice(0, 10).arrayBuffer());
		Yi(n) && n[2] === 8 || $i("invalid-header");
		let r = new DataView(yield e.slice(e.size - 8).arrayBuffer()), i = t.length >>> 0;
		r.getUint32(4, !0) !== i && $i("invalid-size"), (ta || 3 > ea) && (r.getUint32(0, !0) !== ((e) => {
			let t = (() => {
				if (Qi) return Qi;
				Qi = [];
				for (let e = 0; 256 > e; e++) {
					let t = e;
					for (let e = 0; 8 > e; e++) t = 1 & t ? 0xedb88320 ^ t >>> 1 : t >>> 1;
					Qi[e] = t >>> 0;
				}
				return Qi;
			})(), n = 0xffffffff;
			for (let r = 0; e.length > r; r++) n = t[255 & (n ^ e[r])] ^ n >>> 8;
			return (0xffffffff ^ n) >>> 0;
		})(t) && (ta = !0, $i("invalid-crc")), ea++);
	});
	return function(t, n) {
		return e.apply(this, arguments);
	};
}();
function ra() {
	return ra = B(function* (e, t = !0, n) {
		try {
			let t = new TextEncoder().encode(e), n = new globalThis.CompressionStream("gzip"), a = n.writable.getWriter(), o = (i = B(function* () {
				for (let e = 0; t.length > e; e += 65536) yield a.write(t.subarray(e, e + 65536));
				yield a.close();
			}), function() {
				return i.apply(this, arguments);
			})().catch((r = B(function* (e) {
				try {
					yield a.abort(e);
				} catch {}
				throw e;
			}), function(e) {
				return r.apply(this, arguments);
			})), s = new Response(n.readable).blob(), [c] = yield Promise.all([s, o]);
			return yield na(c, t), c;
		} catch (e) {
			if (n?.rethrow) throw e;
			return t && console.error("Failed to gzip compress data", e), null;
		}
		var r, i;
	}), ra.apply(this, arguments);
}
function ia(e, t) {
	if (e == null) return {};
	var n, r, i = function(e, t) {
		if (e == null) return {};
		var n = {};
		for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
			if (t.includes(r)) continue;
			n[r] = e[r];
		}
		return n;
	}(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; a.length > r; r++) t.includes(n = a[r]) || {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
var aa = "[redacted]", oa = /^[A-Za-z0-9+/\n\r]+=*$/, sa = /^[A-Za-z0-9_-]+={0,2}$/, ca = /[-_]/, la = /^data:[^,\s]*;base64,/i, ua = /^[A-Za-z0-9+/_-]+={0,2}$/, da = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g, fa = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i, pa = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi, ma = /[\s<>"]/, ha = new RegExp(pa.source, "i"), ga = /[a-z][a-z0-9+.-]{0,63}:\/\//i, _a = RegExp(`^${ga.source}`, "i"), va = new RegExp(ga.source, "gi"), ya = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i, ba = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i, xa = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g, Sa = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g, Ca = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g, wa = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g, Ta = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g, Ea = /\d+/g, Da = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g, Oa = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;
function ka(e) {
	return function(e) {
		return fa.test(e);
	}(e) || ya.test(e) || ba.test(e);
}
function Aa(e) {
	return e.split("&", 129).length > 128;
}
function ja(e, t, n) {
	return ka(e) || t.includes(";") && function(e) {
		return e.split(";").some((e) => ka(e.split("=", 1)[0]));
	}(t) ? aa : ha.test(t) ? n ? La(t, {
		allowNestedUrls: !1,
		stripPunctuation: !0
	}) : aa : t;
}
function Ma(e, t) {
	let n = new URLSearchParams(), r = !1, i = !1;
	for (let [a, o] of new URLSearchParams(e)) {
		let e = Ra(a), s = Ra(o);
		r ||= e !== a || s !== o;
		let c = ja(e, s, t);
		r ||= c !== s, i = ka(e) || c !== s, n.append(e, c);
	}
	return {
		changed: r,
		lastFieldSensitive: i,
		serialized: n.toString()
	};
}
function Na(e, t) {
	if (!e.includes("=")) return {
		value: Pa(e, t),
		lastFieldSensitive: !1
	};
	let n = Ma(e, t);
	return {
		value: n.changed ? n.serialized : e,
		lastFieldSensitive: n.lastFieldSensitive
	};
}
function Pa(e, t) {
	return t ? La(e, {
		allowNestedUrls: !1,
		stripPunctuation: !0
	}) : ha.test(e) ? aa : e;
}
function Fa(e, t, n) {
	return e === "#" ? !t.fragment && (t.fragment = !0) : e === "?" && (t.fragment ? n !== "=" && !t.fragmentQuery && (t.fragmentQuery = !0) : !t.query && (t.query = !0));
}
function Ia(e, t) {
	if (e.length > 8192 && _a.test(e)) return aa;
	let { address: n, suffix: r } = t.stripPunctuation ? function(e) {
		let t = e.length;
		for (; t > 0 && ".,;:!?)]}'".includes(e[t - 1]);) t--;
		return {
			address: e.slice(0, t),
			suffix: e.slice(t)
		};
	}(e) : {
		address: e,
		suffix: ""
	}, i;
	try {
		i = new URL(n);
	} catch {
		return aa + r;
	}
	let a = i.search.slice(1), o = i.hash !== "", s = function(e) {
		let t = e.slice(1), n = t.indexOf("?");
		return 0 > n ? {
			head: t,
			tail: null
		} : {
			head: t.slice(0, n),
			tail: t.slice(n + 1)
		};
	}(i.hash);
	if (Aa(a) || Aa(s.head) || Aa(s.tail ?? "")) return aa + r;
	let c = !1;
	(i.username || i.password) && (i.username = aa, i.password = "", c = !0);
	let l = Ma(a, t.allowNestedUrls);
	l.changed && (i.search = l.serialized, c = !0);
	let u = Na(s.head, t.allowNestedUrls), d = s.tail === null ? null : (f = s.tail, u.lastFieldSensitive ? {
		value: f === "" ? "" : aa,
		lastFieldSensitive: !0
	} : Na(f, t.allowNestedUrls));
	var f;
	let p = d === null ? u.value : `${u.value}?${d.value}`;
	p !== i.hash.slice(1) && (i.hash = p, c = !0);
	let m = o ? d ?? u : l;
	return (c ? Ra(i.toString()) : n) + (m.lastFieldSensitive ? "" : r);
}
function La(e, t) {
	return e.replace(pa, (n) => function(e, t) {
		let n = function(e) {
			if (!e.includes("://")) return [];
			let t = [...e.matchAll(va)].map((e) => e.index), n = [], r = {
				query: !1,
				fragment: !1,
				fragmentQuery: !1
			}, i = 0, a = !1, o = "";
			for (let s = 0; e.length > s && t.length > i; s++) {
				t[i] === s && (s > 0 && o !== "=" && n.push(s), i++);
				let c = e[s];
				Fa(c, r, o) ? (o = c, a = !0) : a && "=&".includes(c) && (o = c);
			}
			return n;
		}(e);
		if (n.length === 0) return Ia(e, t);
		let r = "", i = 0;
		for (let a of n) r += Ia(e.slice(i, a), H(H({}, t), {}, { stripPunctuation: !1 })), i = a;
		return r + Ia(e.slice(i), t);
	}(n, H(H({}, t), {}, { stripPunctuation: t.stripPunctuation && n.length !== e.length })));
}
function Ra(e) {
	return e.replace(da, aa);
}
function za(e, t) {
	return function(e) {
		return e.length >= 10240 && (oa.test(e) || function(e) {
			let t = la.exec(e);
			if (!t) return !1;
			let n;
			try {
				n = decodeURIComponent(e.slice(t[0].length));
			} catch {
				return !1;
			}
			return ua.test(n.replace(/[\r\n]/g, ""));
		}(e) || ca.test(e) && sa.test(e));
	}(e) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(e, t, n) {
		let r = 4 * n.maxStringLength;
		if (e.length > r) {
			let i = t(e.slice(0, function(e, t) {
				let n = t;
				for (; n > 0 && !ma.test(e[n - 1]);) n--;
				return n;
			}(e, r)));
			if (i.length >= 2 * n.maxStringLength) return i + n.truncationSuffix;
		}
		return t(e);
	}(e, (e) => function(e) {
		return La(e, {
			allowNestedUrls: !0,
			stripPunctuation: !0
		});
	}(function(e) {
		let t = e.replace(xa, " ");
		return t = t.replace(Sa, aa), t = t.replace(Ca, aa), t = t.replace(wa, `$1${aa}`), t = function(e) {
			let t = "", n = 0;
			for (let r = Wa(e, 0); r !== null; r = Wa(e, r[1])) t += e.slice(n, r[0]) + Ga(e.slice(r[0], r[1])), n = r[1];
			return t + e.slice(n);
		}(t), t = t.replace(Ta, aa), t = t.replace(Da, `$1${aa}`), t = t.replace(Oa, `$1${aa}`), t;
	}(function(e, t) {
		let n = Ra(e);
		return t.redactSecrets ? t.redactSecrets(n) : n;
	}(e, t))), t);
}
function Ba(e) {
	let t = 0, n = !1;
	for (let r = e.length - 1; r >= 0; r--) {
		let i = e.charCodeAt(r) - 48;
		if (0 > i || i > 9) return !1;
		n && (i *= 2, i > 9 && (i -= 9)), t += i, n = !n;
	}
	return t % 10 == 0;
}
function Va(e, t) {
	let n = e.charCodeAt(t);
	return n >= 48 && 57 >= n;
}
function Ha(e, t) {
	let n = e.charCodeAt(t);
	return Va(e, t) || n === 95 || n >= 65 && 90 >= n || n >= 97 && 122 >= n;
}
function Ua(e, t) {
	let n = t;
	for (; Va(e, n);) n++;
	return n;
}
function Wa(e, t) {
	for (let n = t; e.length > n; n++) {
		if (!Va(e, n) || Ha(e, n - 1)) continue;
		let t = 0, r = -1, i = n;
		for (;;) {
			let n = Ua(e, i);
			if (t += n - i, 13 > t || Ha(e, n) || (r = n), i = n + 1, !" ./-".includes(e.charAt(n)) || !Va(e, i)) break;
		}
		if (r >= 0) return [n, r];
		n = i - 1;
	}
	return null;
}
function Ga(e) {
	let t = [];
	for (let n = Ea.exec(e); n !== null; n = Ea.exec(e)) t.push({
		digits: n[0],
		start: n.index,
		end: n.index + n[0].length
	});
	let n = "", r = 0, i = 0;
	for (; t.length > i;) {
		let a = "", o = -1;
		for (let e = i; t.length > e && (a += t[e].digits, 19 >= a.length); e++) a.length >= 13 && Ba(a) && (o = e);
		0 > o ? i++ : (n += e.slice(r, t[i].start) + aa, r = t[o].end, i = o + 1);
	}
	return n + e.slice(r);
}
var Ka = {}.propertyIsEnumerable;
function qa(e, t) {
	try {
		return Xa(e, t, {
			ancestors: /* @__PURE__ */ new WeakSet(),
			remainingNodes: 1e4
		}, 0);
	} catch {
		return [];
	}
}
function Ja(e, t, n, r) {
	if (0 >= n.remainingNodes) return { stringValue: Rt };
	if (n.remainingNodes--, ye(e)) return { boolValue: e };
	if (typeof e == "bigint") return function(e, t) {
		let n = e.toString(), r = BigInt("9223372036854775808");
		return e >= r || -r > e ? (t?.debug(`Attribute ${n} is outside the int64 range; encoding it as a string`), { stringValue: n }) : { intValue: n };
	}(e, t);
	if (typeof e == "number") {
		if (!Number.isFinite(e)) return { stringValue: String(e) };
		if (Number.isInteger(e)) {
			if (Number.isSafeInteger(e)) return { intValue: String(e) };
			if (typeof BigInt > "u") return { stringValue: String(e) };
			let n = BigInt(e).toString();
			return e >= 0x8000000000000000 || -0x8000000000000000 > e ? (t?.debug(`Attribute ${n} is outside the int64 range; encoding it as a string`), { stringValue: n }) : { intValue: n };
		}
		return { doubleValue: e };
	}
	if (typeof e == "string") return { stringValue: Bt(e) };
	if (typeof e == "function") return { stringValue: "[Function]" };
	if (typeof e == "symbol") return { stringValue: String(e) };
	if (typeof e == "object" && e) {
		if (n.ancestors.has(e)) return { stringValue: "[Circular]" };
		if (r >= 20) return { stringValue: Rt };
		if (e instanceof Date) {
			let t = e.getTime(), n = Number.isFinite(t) ? e.toISOString() : String(e);
			return { stringValue: typeof n == "string" ? Bt(n) : String(n) };
		}
		n.ancestors.add(e);
		try {
			try {
				let i = e.toJSON;
				if (typeof i == "function") return Ja(i.call(e), t, n, r + 1);
			} catch {}
			return j(e) ? { arrayValue: { values: Ya(e, t, n, r + 1) } } : { kvlistValue: { values: Xa(e, t, n, r + 1) } };
		} finally {
			n.ancestors.delete(e);
		}
	}
	return { stringValue: Bt(String(e)) };
}
function Ya(e, t, n, r) {
	let i = [], a = Math.min(e.length, 1e3), o = 0;
	for (; a > o && n.remainingNodes > 0; o++) try {
		let a = o in e ? e[o] : void 0;
		if (R(a)) continue;
		i.push(Ja(a, t, n, r));
	} catch {
		i.push({ stringValue: zt });
	}
	return e.length > o && i.push({ stringValue: Rt }), i;
}
function Xa(e, t, n, r) {
	let i = [];
	for (let a in e) if (Ka.call(e, a)) {
		if (!a) {
			t?.debug("Dropping an attribute with an empty key");
			continue;
		}
		if (i.length >= 1e3 || 0 >= n.remainingNodes) {
			t?.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
			break;
		}
		try {
			let o = e[a];
			if (L(o) || F(o)) continue;
			i.push({
				key: Bt(a),
				value: Ja(o, t, n, r)
			});
		} catch {
			i.push({
				key: Bt(a),
				value: { stringValue: zt }
			});
		}
	}
	return i;
}
function Za(e, t, n) {
	return H(H(H(H({}, Vt({}, e.resourceAttributes)), {}, { "service.name": e.serviceName || "unknown_service" }, e.environment && { "deployment.environment": e.environment }), e.serviceVersion && { "service.version": e.serviceVersion }), {}, {
		"telemetry.sdk.name": t,
		"telemetry.sdk.version": n
	});
}
var Qa = [
	"service.name",
	"deployment.environment",
	"service.version",
	"telemetry.sdk.name",
	"telemetry.sdk.version"
];
function $a(e, t) {
	let n = Vt({}, e), r = {};
	for (let e of Qa) ({}).hasOwnProperty.call(n, e) && (r[e] = n[e], delete n[e]);
	return [...qa(n, t), ...qa(r, t)];
}
var eo = {
	darwin: "macOS",
	win32: "Windows",
	cygwin: "Windows",
	linux: "Linux",
	android: "Android",
	freebsd: "FreeBSD",
	openbsd: "OpenBSD",
	netbsd: "NetBSD",
	sunos: "SunOS",
	aix: "AIX",
	haiku: "Haiku",
	"Mac OS X": "macOS"
}, to = {
	text: "INFO",
	number: 9
}, no = {
	trace: {
		text: "TRACE",
		number: 1
	},
	debug: {
		text: "DEBUG",
		number: 5
	},
	info: to,
	warn: {
		text: "WARN",
		number: 13
	},
	error: {
		text: "ERROR",
		number: 17
	},
	fatal: {
		text: "FATAL",
		number: 21
	}
};
function ro(e) {
	try {
		return Bt(String(e));
	} catch {
		return zt;
	}
}
function io(e, t, n, r) {
	let { text: i, number: a } = no[e.level || "info"] || to, o = function(e = Date.now()) {
		return String(e) + "000000";
	}(z(r) ? r : void 0), s = {};
	t.distinctId && (s.posthogDistinctId = t.distinctId), t.sessionId && (s.sessionId = t.sessionId), t.windowId && (s["window.id"] = t.windowId), R(t.sessionStartTimestamp) || (s.sessionStartTimestamp = String(t.sessionStartTimestamp)), R(t.lastActivityTimestamp) || (s.lastActivityTimestamp = String(t.lastActivityTimestamp)), t.currentUrl && (s["url.full"] = t.currentUrl), t.screenName && (s["screen.name"] = t.screenName), t.appState && (s["app.state"] = t.appState), t.activeFeatureFlags && t.activeFeatureFlags.length > 0 && (s.feature_flags = t.activeFeatureFlags);
	let c = H({}, s), l = e.attributes;
	if (l) {
		let e = [];
		try {
			e = Object.keys(l);
		} catch {
			e = [];
		}
		for (let t of e) {
			let e;
			try {
				e = l[t];
			} catch {
				e = zt;
			}
			Object.defineProperty(c, t, {
				value: e,
				enumerable: !0,
				writable: !0,
				configurable: !0
			});
		}
	}
	let u = {
		timeUnixNano: o,
		observedTimeUnixNano: o,
		severityNumber: a,
		severityText: i,
		body: { stringValue: ro(e.body) },
		attributes: qa(c, n)
	};
	return e.trace_id && (u.traceId = e.trace_id), e.span_id && (u.spanId = e.span_id), F(e.trace_flags) || (u.flags = e.trace_flags), u;
}
function ao(e, t, n) {
	return Za(e, t, n);
}
function oo(e, t, n, r) {
	return { resourceLogs: [{
		resource: { attributes: $a(t) },
		scopeLogs: [{
			scope: {
				name: n,
				version: r
			},
			logRecords: e
		}]
	}] };
}
var so = class {
	constructor(e) {
		this._onFire = e, this._firesAt = 0;
	}
	get pending() {
		return !!this._timer;
	}
	arm(e) {
		this.clear(), this._firesAt = Date.now() + e, this._timer = Jt(() => {
			this._timer = void 0, this._onFire();
		}, e);
	}
	armNoEarlierThan(e) {
		this._timer && Date.now() + e <= this._firesAt || this.arm(e);
	}
	clear() {
		this._timer &&= (clearTimeout(this._timer), void 0);
	}
};
function co() {
	return .75 + .5 * Math.random();
}
function lo(e, t, n, r) {
	let i = e * 2 ** Math.min(Math.max(0, t - 1), 6);
	return Math.round((r === void 0 ? i : Math.min(i, Math.max(r, e))) * n);
}
var uo = class {
	constructor(e, t, n, r, i, a = () => Promise.resolve(), o, s = () => !1) {
		this._instance = e, this._config = t, this._logger = n, this._getContext = r, this._onReady = i, this._waitForStoragePersist = a, this._scopeName = o, this._isConsentWithdrawn = s, this._flushTimer = new so(() => this._flushInBackground()), this._flushPromise = null, this._evictedSinceAdvance = 0, this._queueGeneration = 0, this._backgroundFlushPromise = null, this._retryAfter = new Ut(), this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._maxBufferSize = t.maxBufferSize, this._maxQueueSize = Math.max(t.maxQueueSize ?? t.maxBufferSize, t.maxBufferSize), this._flushIntervalMs = t.flushIntervalMs, this._maxBatchRecordsPerPost = t.maxBatchRecordsPerPost, this._rateCapWindowMs = t.rateCapWindowMs, this._maxLogsPerInterval = t.maxLogsPerInterval;
	}
	clearQueue() {
		this._queueGeneration++, this._instance.setPersistedProperty(se.LogsQueue, []);
	}
	get throttled() {
		return this._retryAfter.isOpen();
	}
	reset() {
		this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost;
	}
	onReconnect() {
		this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground();
	}
	captureLog(e, t) {
		if (this._instance.isDisabled || this._instance.optedOut || !e?.body) return;
		let n = this._runBeforeSend(e);
		if (n === null) return;
		if (!n.body) return void this._logger.info("Log was rejected in beforeSend function");
		if (!this._checkRateLimit()) return;
		let r = { record: io(n, t?.context ?? this._getContext(), this._logger, t?.occurredAtMs) };
		this._onReady(() => this._enqueue(r));
	}
	_runBeforeSend(e) {
		let t = this._config.beforeSend;
		if (!t) return e;
		let n = j(t) ? t : [t], r = e;
		for (let e of n) try {
			let t = e(r);
			if (!t) return this._logger.info("Log was rejected in beforeSend function"), null;
			r = t;
		} catch (e) {
			return this._logger.error("Error in beforeSend function for log:", e), null;
		}
		return r;
	}
	_checkRateLimit() {
		if (this._maxLogsPerInterval === void 0) return !0;
		let e = Date.now(), t = e - this._intervalWindowStart;
		return this._rateCapWindowMs > t && t >= 0 || (this._intervalWindowStart = e, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned ||= (this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`), !0), !1);
	}
	flush() {
		var e = this;
		return B(function* () {
			if (!e._instance.isDisabled) return e._flushPromise ||= e._flushInner().finally(() => {
				e._flushPromise = null;
			}), e._flushPromise;
		})();
	}
	_flushInner() {
		var e = this;
		return B(function* () {
			if (e._flushTimer.clear(), e._discardQueueIfConsentWithdrawn()) return;
			let t = e._instance.getPersistedProperty(se.LogsQueue) ?? [];
			if (t.length === 0) return;
			let n = t.length, r = 0;
			for (; t.length > 0 && n > r;) {
				if (e._discardQueueIfConsentWithdrawn()) return;
				let n = e._queueGeneration;
				e._evictedSinceAdvance = 0;
				let i = Math.min(t.length, e._maxBatchRecordsPerPost), a = t.slice(0, i), o = oo(a.map((e) => e.record), e._buildResourceAttributes(), e._scopeName ?? e._instance.getLibraryId(), e._instance.getLibraryVersion()), s = yield e._instance._sendLogsBatch(o);
				if (e._queueGeneration !== n) return;
				if (s.kind === "too-large" && a.length > 1) e._maxBatchRecordsPerPost = Math.max(1, Math.floor(a.length / 2)), e._logger.warn(`Logs batch of size ${a.length} was too large for the ingestion endpoint, reducing batch size to ${e._maxBatchRecordsPerPost}`);
				else if (e._retryAfter.record(s), e._flushTimer.pending && e._flushTimer.arm(Math.max(e._flushIntervalMs, e._retryAfter.remainingMs())), s.kind === "retry-later" || (s.kind === "too-large" ? e._logger.warn("Dropping a single log record with batch size 1 — the record is larger than the server cap and cannot be split further.") : s.kind === "ok" && e._config.maxBatchRecordsPerPost > e._maxBatchRecordsPerPost && (e._maxBatchRecordsPerPost = Math.min(e._config.maxBatchRecordsPerPost, e._maxBatchRecordsPerPost + 1)), yield e._persistQueueAdvance(a.length), t = e._instance.getPersistedProperty(se.LogsQueue) ?? [], r += a.length, s.kind === "fatal")) throw s.error;
			}
		})();
	}
	_discardQueueIfConsentWithdrawn() {
		return !!this._isConsentWithdrawn() && (this._hasQueuedRecords() && this.clearQueue(), !0);
	}
	_persistQueueAdvance(e) {
		var t = this;
		return B(function* () {
			let n = Math.max(0, e - t._evictedSinceAdvance), r = t._instance.getPersistedProperty(se.LogsQueue) ?? [];
			t._instance.setPersistedProperty(se.LogsQueue, r.slice(n)), yield t._waitForStoragePersist();
		})();
	}
	_buildResourceAttributes() {
		return ao(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion());
	}
	_enqueue(e) {
		if (this._instance.optedOut) return;
		let t = this._instance.getPersistedProperty(se.LogsQueue) ?? [];
		this._maxQueueSize > t.length || (t.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), t.push(e), this._instance.setPersistedProperty(se.LogsQueue, t), this._maxBufferSize > t.length || this._retryAfter.isOpen() ? this._armFlushTimer() : this._flushInBackground();
	}
	_armFlushTimer() {
		this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()));
	}
	_nextFlushDelay() {
		return Math.max(lo(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs());
	}
	_hasQueuedRecords() {
		let e = this._instance.getPersistedProperty(se.LogsQueue);
		return !!e && e.length > 0;
	}
	shutdown(e) {
		var t = this;
		return B(function* () {
			t._flushTimer.clear();
			let n = t.flush().catch(() => {});
			e === void 0 ? yield n : yield Yt(n, e);
		})();
	}
	flushWithTimeout(e) {
		var t = this;
		return B(function* () {
			let n = t.flush();
			yield Yt(n, e, () => {
				n.catch(() => {});
			});
		})();
	}
	flushInBackground() {
		if (this._backgroundFlushPromise) return this._backgroundFlushPromise;
		let e = this.flush().then(() => {
			this._consecutiveFlushFailures = 0, this._flushJitter = 1;
		}, (e) => {
			this._consecutiveFlushFailures++, this._flushJitter = co(), this._logger.error("PostHog logs flush failed:", e);
		}).finally(() => {
			this._backgroundFlushPromise === e && (this._backgroundFlushPromise = null), !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay());
		});
		return this._backgroundFlushPromise = e, e;
	}
	_flushInBackground() {
		this.flushInBackground();
	}
}, fo = /^[0-9a-f]+$/;
function po(e, t, n) {
	return typeof e == "string" && e.length === t && e !== n && fo.test(e);
}
var mo = /^([0-9a-f]{2})-([0-9a-f]{32})-([0-9a-f]{16})-([0-9a-f]{2})(-.*)?$/, ho = "00", go = [
	0,
	5,
	10,
	25,
	50,
	75,
	100,
	250,
	500,
	750,
	1e3,
	2500,
	5e3,
	7500,
	1e4
];
function _o(e) {
	return String(e) + "000000";
}
function vo(e, t, n, r) {
	let i = "";
	return r && (i = Object.keys(r).sort().map((e) => `${JSON.stringify(e)}:${JSON.stringify(r[e])}`).join(",")), `${e}\0${t}\0${n ?? ""}\0${i}`;
}
var yo = class {
	constructor(e, t, n) {
		this._instance = e, this._config = t, this._logger = n, this._series = /* @__PURE__ */ new Map(), this._flushTimer = new so(() => this.flush().catch((e) => {
			this._logger.error("Metrics flush failed:", e);
		})), this._flushPromise = null, this._queuedFlush = null, this._seriesCapWarned = !1, this._typeByName = /* @__PURE__ */ new Map(), this._typeCollisionWarned = /* @__PURE__ */ new Set(), this._boundsByHistogram = /* @__PURE__ */ new Map(), this._boundsConflictWarned = /* @__PURE__ */ new Set(), this._boundsCapWarned = !1, this._retryAfter = new Ut(), this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0;
	}
	count(e, t = 1, n) {
		this._capture({
			name: e,
			type: "count",
			value: t,
			unit: n?.unit,
			attributes: n?.attributes
		});
	}
	gauge(e, t, n) {
		this._capture({
			name: e,
			type: "gauge",
			value: t,
			unit: n?.unit,
			attributes: n?.attributes
		});
	}
	histogram(e, t, n) {
		this._capture({
			name: e,
			type: "histogram",
			value: t,
			unit: n?.unit,
			attributes: n?.attributes,
			bounds: j(n?.bounds) ? n.bounds.slice() : n?.bounds
		});
	}
	flush() {
		var e = this;
		let t = this._flushPromise, n = function() {
			var n = B(function* () {
				t && (yield t.catch(() => {})), yield e._doFlush();
			});
			return function() {
				return n.apply(this, arguments);
			};
		}()().finally(() => {
			this._flushPromise === n && (this._flushPromise = null);
		});
		return this._flushPromise = n, n;
	}
	flushCoalesced() {
		return this._isBackingOff() ? this._flushPromise ?? Promise.resolve() : (this._queuedFlush ||= (this._flushPromise ?? Promise.resolve()).catch(() => {}).then(() => (this._queuedFlush = null, this._isBackingOff() ? void 0 : this.flush())), this._queuedFlush);
	}
	_isBackingOff() {
		return this._consecutiveFlushFailures > 0 || this._retryAfter.remainingMs() > 0;
	}
	drainWindow() {
		if (this._series.size === 0) return null;
		let e = this._series;
		return this._startWindow(), this._buildPayload(e);
	}
	reset() {
		this._generation++, this._retryAfter.reset(), this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._flushTimer.clear(), this._flushPromise = null, this._queuedFlush = null, this._startWindow(), this._boundsByHistogram = /* @__PURE__ */ new Map(), this._boundsCapWarned = !1;
	}
	_startWindow() {
		this._series = /* @__PURE__ */ new Map(), this._seriesCapWarned = !1, this._typeByName = /* @__PURE__ */ new Map(), this._typeCollisionWarned = /* @__PURE__ */ new Set(), this._boundsConflictWarned = /* @__PURE__ */ new Set();
	}
	_capture(e) {
		if (this._instance.isDisabled || this._instance.optedOut) return;
		let t = this._runBeforeSend(e);
		if (t === null) return;
		if (!t.name || typeof t.name != "string") return void this._logger.warn("Dropping metric with empty name");
		if (typeof t.value != "number" || !Number.isFinite(t.value)) return void this._logger.warn(`Dropping metric '${t.name}': value must be a finite number`);
		if (t.type !== "count" && t.type !== "gauge" && t.type !== "histogram") return void this._logger.warn(`Dropping metric '${t.name}': unknown type '${String(t.type)}'`);
		if (t.type === "count" && 0 > t.value) return void this._logger.warn(`Dropping count '${t.name}': counters are monotonic, value must be >= 0`);
		let n, r;
		try {
			n = t.attributes ? H({}, t.attributes) : void 0, r = vo(t.type, t.name, t.unit, n);
		} catch (e) {
			this._logger.warn(`Dropping metric '${t.name}': attributes could not be serialized`, e);
			return;
		}
		let i, a = this._series.get(r);
		if (!a && !this._admitNewSeries() || t.type === "histogram" && (i = this._histogramBounds(t.name, t.unit, t.bounds), !i)) return;
		a || (a = {
			name: t.name,
			type: t.type,
			unit: t.unit,
			attributes: n,
			windowStartMs: Date.now(),
			hist: i && xo(i)
		}, this._series.set(r, a));
		let o = this._typeByName.get(t.name);
		o === void 0 ? this._typeByName.set(t.name, t.type) : o === t.type || this._typeCollisionWarned.has(t.name) || (this._typeCollisionWarned.add(t.name), this._logger.warn(`Metric name '${t.name}' is already used as a ${o}; recording it as a ${t.type} too will blend both series in charts. Use a distinct name.`)), this._fold(a, t.value);
		let s = this._activeTraceContext();
		s && (a.exemplar = H(H({}, s), {}, {
			value: t.value,
			timeMs: Date.now()
		})), this._armFlushTimer();
	}
	_activeTraceContext() {
		try {
			var e, t;
			let n = function(e) {
				let t = function(e) {
					if (typeof e != "string") return;
					let t = mo.exec(e.trim());
					if (!t) return;
					let [, n, r, i, a, o] = t;
					return n === "ff" || n === "00" && o || !function(e) {
						return po(e, 32, "00000000000000000000000000000000");
					}(r) || !function(e) {
						return po(e, 16, "0000000000000000");
					}(i) ? void 0 : {
						version: n,
						traceId: r,
						spanId: i,
						flags: a
					};
				}(e);
				return t && {
					traceId: t.traceId,
					spanId: t.spanId,
					flags: (n = t.flags, 1 & parseInt(n, 16) ? "01" : ho)
				};
				var n;
			}((e = (t = this._instance).getActiveSpan) == null || (e = e.call(t)) == null ? void 0 : e.traceparent());
			if (n && n.flags === "01") return {
				traceId: n.traceId,
				spanId: n.spanId
			};
		} catch {}
	}
	_admitNewSeries() {
		return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1);
	}
	_histogramBounds(e, t, n) {
		if (n !== void 0 && !function(e) {
			if (!j(e) || e.length === 0) return !1;
			for (let t = 0; e.length > t; t++) if (!Number.isFinite(e[t]) || t > 0 && e[t - 1] >= e[t]) return !1;
			return !0;
		}(n)) return void this._logger.warn(`Dropping histogram '${e}': bounds must be a non-empty array of finite, strictly increasing numbers`);
		let r = vo("histogram", e, t, void 0), i = this._boundsByHistogram.get(r);
		if (i) return this._warnOnBoundsConflict(e, r, i, n), i;
		if (this._boundsByHistogram.size >= this._config.maxSeriesPerFlush) return this._boundsCapWarned || (this._boundsCapWarned = !0, this._logger.warn(`Histogram bounds limit reached (${this._config.maxSeriesPerFlush} distinct histograms); new histograms that pass custom bounds are dropped. Reduce histogram name cardinality.`)), n && !bo(n, go) ? void 0 : go;
		let a = n ? n.slice() : go;
		return this._boundsByHistogram.set(r, a), a;
	}
	_warnOnBoundsConflict(e, t, n, r) {
		bo(n, r ?? go) || this._boundsConflictWarned.has(t) || (this._boundsConflictWarned.add(t), this._logger.warn(`Histogram '${e}' already uses the bounds [${n.join(", ")}]; samples that pass different bounds are recorded in those buckets.`));
	}
	_fold(e, t) {
		switch (e.type) {
			case "count":
				e.total = (e.total ?? 0) + t;
				break;
			case "gauge":
				e.last = t;
				break;
			case "histogram": {
				let n = e.hist;
				n.count += 1, n.sum += t, n.min = Math.min(n.min, t), n.max = Math.max(n.max, t), n.bucketCounts[function(e, t) {
					for (let n = 0; t.length > n; n++) if (t[n] >= e) return n;
					return t.length;
				}(t, n.bounds)] += 1;
				break;
			}
		}
	}
	_runBeforeSend(e) {
		let t = this._config.beforeSend;
		if (!t) return e;
		let n = j(t) ? t : [t], r = e;
		for (let e of n) try {
			let t = e(r);
			if (!t) return this._logger.info("Metric was rejected in beforeSend function"), null;
			r = t;
		} catch (e) {
			return this._logger.error("Error in beforeSend function for metric:", e), null;
		}
		return r;
	}
	_armFlushTimer() {
		this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay());
	}
	_nextFlushDelay() {
		return Math.max(lo(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs());
	}
	_doFlush() {
		var e = this;
		return B(function* () {
			if (e._flushTimer.clear(), e._series.size === 0) return;
			let t = e._series;
			e._startWindow();
			let n = e._generation, r = yield e._instance._sendMetricsBatch(e._buildPayload(t));
			if (n === e._generation) switch (e._retryAfter.record(r), r.kind === "retry-later" ? (e._consecutiveFlushFailures++, e._flushJitter = co()) : (e._consecutiveFlushFailures = 0, e._flushJitter = 1), e._flushTimer.pending && e._flushTimer.arm(e._nextFlushDelay()), r.kind) {
				case "ok": return;
				case "retry-later":
					e._mergeWindowBack(t), e._flushTimer.armNoEarlierThan(e._nextFlushDelay());
					return;
				case "too-large":
					e._logger.warn("Metrics batch exceeded the server size limit and was dropped");
					return;
				case "fatal":
					e._logger.error("Failed to send metrics batch:", r.error);
					return;
			}
		})();
	}
	_buildPayload(e) {
		return t = this._buildMetrics(e), n = function(e, t, n) {
			return Za(e, t, n);
		}(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), r = this._instance.getLibraryId(), i = this._instance.getLibraryVersion(), { resourceMetrics: [{
			resource: { attributes: $a(n) },
			scopeMetrics: [{
				scope: {
					name: r,
					version: i
				},
				metrics: t
			}]
		}] };
		var t, n, r, i;
	}
	_buildMetrics(e) {
		let t = _o(Date.now()), n = /* @__PURE__ */ new Map();
		for (let r of e.values()) {
			let e = vo(r.type, r.name, r.unit, void 0), i = n.get(e);
			i || (i = H({ name: r.name }, r.unit && { unit: r.unit }), r.type === "count" ? i.sum = {
				aggregationTemporality: 1,
				isMonotonic: !0,
				dataPoints: []
			} : r.type === "gauge" ? i.gauge = { dataPoints: [] } : i.histogram = {
				aggregationTemporality: 1,
				dataPoints: []
			}, n.set(e, i));
			let a = qa(r.attributes ?? {}, this._logger), o = _o(r.windowStartMs), s = So(r.exemplar);
			if (r.type === "count") {
				let e = H({
					attributes: a,
					startTimeUnixNano: o,
					timeUnixNano: t,
					asDouble: r.total ?? 0
				}, s);
				i.sum.dataPoints.push(e);
			} else if (r.type === "gauge") {
				let e = H({
					attributes: a,
					timeUnixNano: t,
					asDouble: r.last ?? 0
				}, s);
				i.gauge.dataPoints.push(e);
			} else {
				let e = r.hist, n = H({
					attributes: a,
					startTimeUnixNano: o,
					timeUnixNano: t,
					count: e.count,
					sum: e.sum,
					min: e.min,
					max: e.max,
					bucketCounts: e.bucketCounts,
					explicitBounds: e.bounds
				}, s);
				i.histogram.dataPoints.push(n);
			}
		}
		return Array.from(n.values());
	}
	_mergeWindowBack(e) {
		for (let [t, n] of e) {
			let e = this._series.get(t);
			if (e) switch (e.windowStartMs = Math.min(e.windowStartMs, n.windowStartMs), e.exemplar = e.exemplar ?? n.exemplar, e.type) {
				case "count":
					e.total = (e.total ?? 0) + (n.total ?? 0);
					break;
				case "gauge": break;
				case "histogram": {
					let t = e.hist, r = n.hist;
					t.count += r.count, t.sum += r.sum, t.min = Math.min(t.min, r.min), t.max = Math.max(t.max, r.max);
					for (let e = 0; t.bucketCounts.length > e; e++) t.bucketCounts[e] += r.bucketCounts[e];
					break;
				}
			}
			else this._admitNewSeries() && this._series.set(t, n);
		}
	}
};
function bo(e, t) {
	if (e === t) return !0;
	if (e.length !== t.length) return !1;
	for (let n = 0; e.length > n; n++) if (e[n] !== t[n]) return !1;
	return !0;
}
function xo(e) {
	return {
		bounds: e,
		count: 0,
		sum: 0,
		min: 1 / 0,
		max: -1 / 0,
		bucketCounts: Array(e.length + 1).fill(0)
	};
}
function So(e) {
	return e ? { exemplars: [{
		filteredAttributes: [],
		timeUnixNano: _o(e.timeMs),
		asDouble: e.value,
		traceId: e.traceId,
		spanId: e.spanId
	}] } : {};
}
var Co = (e, { debugEnabled: t } = {}) => {
	let r = {
		_log(r, ...i) {
			let a;
			try {
				a = typeof window > "u" ? void 0 : window;
			} catch {
				return;
			}
			a && (n.DEBUG || a.POSTHOG_DEBUG || t) && !F(a.console) && a.console && ("__rrweb_original__" in a.console[r] ? a.console[r].__rrweb_original__ : a.console[r])(e, ...i);
		},
		debug(...e) {
			r._log("debug", ...e);
		},
		info(...e) {
			r._log("log", ...e);
		},
		warn(...e) {
			r._log("warn", ...e);
		},
		error(...e) {
			r._log("error", ...e);
		},
		critical(...t) {
			console.error(e, ...t);
		},
		uninitializedWarning(e) {
			r.error(`You must initialize PostHog before calling ${e}`);
		},
		createLogger: (t, n) => Co(`${e} ${t}`, n)
	};
	return r;
}, U = Co("[PostHog.js]"), wo = (e, t) => U.createLogger(e, t);
function To(e, t) {
	j(e) && e.forEach(t);
}
function W(e, t) {
	if (!R(e)) {
		if (j(e)) e.forEach(t);
		else if (((e) => e instanceof FormData)(e)) e.forEach((e, n) => t(e, n));
		else for (let n in e) he.call(e, n) && t(e[n], n);
	}
}
var G = function(e, ...t) {
	for (let n of t) for (let t in n) n[t] !== void 0 && (e[t] = n[t]);
	return e;
};
function Eo(e) {
	let t = Object.keys(e), n = t.length, r = Array(n);
	for (; n--;) r[n] = [t[n], e[t[n]]];
	return r;
}
var Do = function(e) {
	return function(...t) {
		try {
			return e.apply(this, t);
		} catch (e) {
			U.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), U.critical(e);
		}
	};
}, Oo = function(e) {
	let t = {};
	return W(e, function(e, n) {
		(I(e) && e.length > 0 || z(e)) && (t[n] = e);
	}), t;
};
function ko(e) {
	let t = H({}, e);
	for (let n of [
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
var Ao = [
	"herokuapp.com",
	"vercel.app",
	"netlify.app"
];
function jo(e) {
	let t = e?.hostname;
	if (!I(t)) return !1;
	let n = t.split(".").slice(-2).join(".");
	for (let e of Ao) if (n === e) return !1;
	return !0;
}
function K(e, t, n, r) {
	let { capture: i = !1, passive: a = !0 } = r ?? {};
	e?.addEventListener(t, n, {
		capture: i,
		passive: a
	});
}
function Mo(e) {
	return e.name === "ph_toolbar_internal";
}
var No = (e) => {
	if (s) {
		try {
			let t = e + "=", n = s.cookie.split(";").filter((e) => e.length);
			for (let e = 0; n.length > e; e++) {
				let r = n[e];
				for (; r.charAt(0) == " ";) r = r.substring(1, r.length);
				if (r.indexOf(t) === 0) return decodeURIComponent(r.substring(t.length, r.length));
			}
		} catch {}
		return null;
	}
}, Po = class e {
	constructor(e) {
		if (this.bytes = e, e.length !== 16) throw TypeError("not 128-bit length");
	}
	static fromFieldsV7(t, n, r, i) {
		if (!Number.isInteger(t) || !Number.isInteger(n) || !Number.isInteger(r) || !Number.isInteger(i) || 0 > t || 0 > n || 0 > r || 0 > i || t > 0xffffffffffff || n > 4095 || r > 0x3fffffff || i > 0xffffffff) throw RangeError("invalid field value");
		let a = /* @__PURE__ */ new Uint8Array(16);
		return a[0] = t / 2 ** 40, a[1] = t / 2 ** 32, a[2] = t / 2 ** 24, a[3] = t / 2 ** 16, a[4] = t / 256, a[5] = t, a[6] = 112 | n >>> 8, a[7] = n, a[8] = 128 | r >>> 24, a[9] = r >>> 16, a[10] = r >>> 8, a[11] = r, a[12] = i >>> 24, a[13] = i >>> 16, a[14] = i >>> 8, a[15] = i, new e(a);
	}
	toString() {
		let e = "";
		for (let t = 0; this.bytes.length > t; t++) e = e + (this.bytes[t] >>> 4).toString(16) + (15 & this.bytes[t]).toString(16), t !== 3 && t !== 5 && t !== 7 && t !== 9 || (e += "-");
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
		for (let t = 0; 16 > t; t++) {
			let n = this.bytes[t] - e.bytes[t];
			if (n !== 0) return Math.sign(n);
		}
		return 0;
	}
}, Fo = class {
	generate() {
		let e = this.generateOrAbort();
		if (!F(e)) return e;
		{
			this._timestamp = 0;
			let e = this.generateOrAbort();
			if (F(e)) throw Error("Could not generate UUID after timestamp reset");
			return e;
		}
	}
	generateOrAbort() {
		let e = (() => {
			let e = Date.now();
			return z(e) && isFinite(e) ? Math.min(Math.max(Math.floor(e), 0), 0xffffffffffff) : 0;
		})();
		if (e > this._timestamp) this._timestamp = e, this._resetCounter();
		else {
			if (this._timestamp >= e + 1e4) return;
			this._counter++, this._counter > 0x3ffffffffff && (this._timestamp++, this._resetCounter());
		}
		return Po.fromFieldsV7(this._timestamp, Math.trunc(this._counter / 2 ** 30), this._counter & 2 ** 30 - 1, this._random.nextUint32());
	}
	_resetCounter() {
		this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32());
	}
	constructor() {
		this._timestamp = 0, this._counter = 0, this._random = new Ro();
	}
}, Io = (e) => {
	if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw Error("no cryptographically strong RNG available");
	for (let t = 0; e.length > t; t++) e[t] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
	return e;
}, Lo, Ro = class {
	nextUint32() {
		return this._buffer.length > this._cursor || ((Lo ??= "u" > typeof window && !F(window.crypto) && crypto.getRandomValues ? (e) => {
			try {
				return crypto.getRandomValues(e);
			} catch {
				return Io(e);
			}
		} : Io)(this._buffer), this._cursor = 0), this._buffer[this._cursor++];
	}
	constructor() {
		this._buffer = /* @__PURE__ */ new Uint32Array(8), this._cursor = 1 / 0;
	}
}, zo, Bo = () => Vo().toString(), Vo = () => (zo ||= new Fo()).generate(), Ho = "", Uo = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i, Wo = null, q = {
	_is_supported() {
		if (!L(Wo)) return Wo;
		if (Wo = !1, s) try {
			let e = `__ph_cookie_support_${Bo()}`;
			q._set(e, "xyz"), Wo = No(e) === "\"xyz\"", q._remove(e);
		} catch {
			Wo = !1;
		}
		return Wo;
	},
	_error(e) {
		U.error("cookieStore error: " + e);
	},
	_get: No,
	_parse(e) {
		let t;
		try {
			t = JSON.parse(q._get(e)) || {};
		} catch {}
		return t;
	},
	_set(e, t, n, r, i) {
		if (!s) return !1;
		try {
			let a = "", o = "", c = function(e, t) {
				if (t) {
					let t = function(e, t = s) {
						if (Ho) return Ho;
						if (!t || ["localhost", "127.0.0.1"].includes(e)) return "";
						let n = e.split("."), r = Math.min(n.length, 8), i = "dmn_chk_" + Bo();
						for (; !Ho && r--;) {
							let e = n.slice(r).join("."), a = i + "=1;domain=." + e + ";path=/";
							t.cookie = a + ";max-age=3", t.cookie.includes(i) && (t.cookie = a + ";max-age=0", Ho = e);
						}
						return Ho;
					}(e);
					if (!t) {
						let n = ((e) => {
							let t = e.match(Uo);
							return t ? t[0] : "";
						})(e);
						n !== t && U.info("Warning: cookie subdomain discovery mismatch", n, t), t = n;
					}
					return t ? "; domain=." + t : "";
				}
				return "";
			}(s.location.hostname, r);
			if (n) {
				let e = /* @__PURE__ */ new Date();
				e.setTime(e.getTime() + 864e5 * n), a = "; expires=" + e.toUTCString();
			}
			i && (o = "; secure");
			let l = e + "=" + encodeURIComponent(JSON.stringify(t)) + a + "; SameSite=Lax; path=/" + c + o;
			return l.length > 3686.4 && U.warn("cookieStore warning: large cookie, len=" + l.length), s.cookie = l, !0;
		} catch {
			return !1;
		}
	},
	_remove(e, t) {
		if (s?.cookie && (!t || !L(No(e)))) try {
			q._set(e, "", -1, t);
		} catch {
			return;
		}
	}
}, Go = null, J = {
	_is_supported() {
		if (!L(Go)) return Go;
		let e = !0;
		if (F(i)) e = !1;
		else try {
			let t = "__mplssupport__";
			J._set(t, "xyz"), J._get(t) !== "\"xyz\"" && (e = !1), J._remove(t);
		} catch {
			e = !1;
		}
		return e || U.error("localStorage unsupported; falling back to cookie store"), Go = e, e;
	},
	_error(e) {
		U.error("localStorage error: " + e);
	},
	_get(e) {
		try {
			return i?.localStorage.getItem(e);
		} catch (e) {
			J._error(e);
		}
		return null;
	},
	_parse(e) {
		try {
			return JSON.parse(J._get(e)) || {};
		} catch {}
		return null;
	},
	_set(e, t) {
		try {
			return i?.localStorage.setItem(e, JSON.stringify(t)), !0;
		} catch (e) {
			J._error(e);
		}
		return !1;
	},
	_remove(e) {
		try {
			i?.localStorage.removeItem(e);
		} catch (e) {
			J._error(e);
		}
	}
}, Ko = [
	E,
	v,
	w,
	y,
	O,
	S,
	x,
	b,
	ee
], qo = [
	Xr,
	Yr,
	di,
	Dr,
	ki,
	Oi,
	ti,
	Si
], Jo = (e) => e + "_cpm", Yo = [
	"__proto__",
	"constructor",
	"prototype"
], Xo = (e) => {
	if (!N(e)) return {};
	let t = {};
	return Object.keys(e).forEach((n) => {
		Yo.indexOf(n) === -1 && (t[n] = e[n]);
	}), t;
}, Zo = (e, t = []) => {
	let n = {};
	return [...qo, ...t].forEach((t) => {
		let r = e[t];
		F(r) || L(r) || r === "" || (n[t] = r);
	}), n;
}, Qo = (e) => {
	let t = 5381, n = 0x811c9dc5;
	for (let r = 0; e.length > r; r++) {
		let i = e.charCodeAt(r);
		t = 33 * t ^ i, n = Math.imul(n ^ i, 16777619);
	}
	return e.length.toString(36) + "." + (t >>> 0).toString(36) + "." + (n >>> 0).toString(36);
}, $o = (e, t) => ({
	p: t,
	f: Qo(JSON.stringify(e))
}), es = (e, t) => {
	if (!t) return {
		properties: [],
		isValid: !1
	};
	try {
		let n = q._parse(Jo(e)), r = n?.f === Qo(t) && j(n.p);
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
}, ts = (e, t) => t + "|" + (q._get(Jo(e)) || ""), ns = {}, rs = {
	_is_supported: () => !0,
	_error(e) {
		U.error("memoryStorage error: " + e);
	},
	_get: (e) => e in ns ? ns[e] : null,
	_parse: (e) => e in ns ? ns[e] : null,
	_set: (e, t) => (ns[e] = t, !0),
	_remove(e) {
		delete ns[e];
	}
}, is = null, Y = {
	_is_supported() {
		if (!L(is)) return is;
		if (is = !0, F(i)) is = !1;
		else try {
			let e = "__support__";
			Y._set(e, "xyz"), Y._get(e) !== "\"xyz\"" && (is = !1), Y._remove(e);
		} catch {
			is = !1;
		}
		return is;
	},
	_error(e) {
		U.error("sessionStorage error: ", e);
	},
	_get(e) {
		try {
			return i?.sessionStorage.getItem(e);
		} catch (e) {
			Y._error(e);
		}
		return null;
	},
	_parse(e) {
		try {
			return JSON.parse(Y._get(e)) || null;
		} catch {}
		return null;
	},
	_set(e, t) {
		try {
			return i?.sessionStorage.setItem(e, JSON.stringify(t)), !0;
		} catch (e) {
			Y._error(e);
		}
		return !1;
	},
	_remove(e) {
		try {
			i?.sessionStorage.removeItem(e);
		} catch (e) {
			Y._error(e);
		}
	}
}, as = "_out_at", os = (e, t) => e.cookieless_mode === "always" || e.cookieless_mode === "on_reject" && t.isRejected(), ss = class {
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
		let e = this.consent;
		return e === 0 || e === -1 && (this._config.opt_out_capturing_by_default || this._config.cookieless_mode === "on_reject");
	}
	isOptedIn() {
		return !this.isOptedOut();
	}
	isExplicitlyOptedOut() {
		return this.consent === 0;
	}
	isRejected() {
		let e = this.consent;
		return e === 0 || e === -1 && this._config.opt_out_capturing_by_default;
	}
	optInOut(e) {
		let t = this._write(this._storageKey, +!!e);
		!e && t && this._write(this._storageKey + as, Date.now());
	}
	optedOutAt() {
		let e = Number(this._storage._get(this._storageKey + as));
		return e > 0 ? e : void 0;
	}
	reset() {
		this._storage._remove(this._storageKey, this._config.cross_subdomain_cookie);
	}
	_write(e, t) {
		return this._storage._set(e, t, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie);
	}
	get _storageKey() {
		let { token: e, opt_out_capturing_cookie_prefix: t, consent_persistence_name: n } = this._instance.config;
		return n || (t ? t + e : "__ph_opt_in_out_" + e);
	}
	get _storedConsent() {
		let e = this._storage._get(this._storageKey);
		return Oe(e) ? 1 : A(ke, e) ? 0 : -1;
	}
	get _storage() {
		let e = this._config.opt_out_capturing_persistence_type, t = e === "localStorage" ? J : q, n = t._is_supported() ? t : rs;
		if (!this._persistentStore || this._persistentStore !== n) {
			this._persistentStore = n;
			let t = e === "localStorage" ? q : J;
			t._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(Oe(t._get(this._storageKey))), t._remove(this._storageKey, this._config.cross_subdomain_cookie));
		}
		return this._persistentStore;
	}
	_getDnt() {
		return !!this._config.respect_dnt && [
			o?.doNotTrack,
			o?.msDoNotTrack,
			h.doNotTrack,
			o?.globalPrivacyControl
		].some((e) => Oe(e));
	}
};
function cs(e, t) {
	var n;
	let r = e == null || (n = e.config) == null ? void 0 : n.get_current_url;
	if (!M(r)) return t;
	try {
		let e = r(t);
		return I(e) && e ? e : t;
	} catch (e) {
		return U.error("Error in get_current_url, falling back to window.location.href", e), t;
	}
}
function ls(e) {
	return e instanceof Element && (e.id === "__POSTHOG_TOOLBAR__" || !!e.closest?.call(e, ".toolbar-global-fade-container"));
}
function us(e) {
	return !!e && e.nodeType === 1;
}
function ds(e, t) {
	return !!e && !!e.tagName && e.tagName.toLowerCase() === t.toLowerCase();
}
function fs(e) {
	return !!e && e.nodeType === 3;
}
function ps(e) {
	return !!e && e.nodeType === 11 && us(e.host);
}
function ms(e) {
	return e ? de(e).split(/\s+/) : [];
}
function hs(e, t) {
	let n = function(e) {
		var t;
		let n = typeof window > "u" ? void 0 : window, r = n == null || (t = n.location) == null ? void 0 : t.href;
		return F(r) ? void 0 : cs(e, r);
	}(t);
	return !!(n && e && e.some((e) => n.match(e)));
}
function gs(e) {
	let t = "";
	switch (typeof e.className) {
		case "string":
			t = e.className;
			break;
		case "object":
			t = (e.className && "baseVal" in e.className ? e.className.baseVal : null) || e.getAttribute("class") || "";
			break;
		default: t = "";
	}
	return ms(t);
}
function _s(e) {
	if (e.length > tc) return "";
	let t = uc(de(e).split(/(\s+)/).filter((e) => Dc(e)).join(""));
	return Ec(t) ? "" : t.replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255);
}
function vs(e) {
	return ys(e, pc());
}
function ys(e, t) {
	return de(vc(e, bs(e, Gs), t));
}
function bs(e, t) {
	let n = [];
	Ws(e) && !t(e) && e.childNodes && e.childNodes.length && W(e.childNodes, function(e) {
		let r = e.assignedSlot;
		!fs(e) || !e.textContent || r && t(r) || n.push(_s(e.textContent));
	});
	let r = n.join(" ");
	if (r.length > tc) return "";
	let i = uc(r);
	return Ec(i) ? "" : i === r ? n.join("") : i;
}
function xs(e) {
	return F(e.target) ? e.srcElement || null : e.target?.shadowRoot ? e.composedPath()[0] || null : e.target || null;
}
var Ss = [
	"a",
	"button",
	"form",
	"input",
	"select",
	"textarea",
	"label"
];
function Cs(e, t) {
	let n = e.matches || e.matchesSelector || e.msMatchesSelector || e.mozMatchesSelector || e.webkitMatchesSelector || e.oMatchesSelector;
	try {
		return !!n && n.call(e, t);
	} catch {
		return !1;
	}
}
function ws(e, t) {
	if (F(t)) return !0;
	for (let n of e) if (t.some((e) => Cs(n, e))) return !0;
	return !1;
}
function Ts(e) {
	let t = e.parentNode;
	return !(!t || !us(t)) && t;
}
var Es = [".ph-no-autocapture", "[data-ph-no-autocapture]"], Ds = [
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
	"❮"
], Os = [
	...Ds,
	"+",
	"-",
	"−",
	"–"
], ks = Os.length + 10, As = [
	"button",
	"a",
	"input",
	"select",
	"textarea",
	"label"
], js = [
	"button",
	"link",
	"tab",
	"menuitem",
	"option"
], Ms = (e, t) => /[a-z0-9]/i.test(t) ? A(Os, t) ? RegExp(`\\b${t}\\b`).test(e) : e.includes(t) : e === t, Ns = (e) => A(As, e.tagName.toLowerCase()) || A(js, (e.getAttribute("role") || "").toLowerCase());
function Ps(e) {
	return Ks(e) || !0 === Rs(e);
}
function Fs(e) {
	let t = "", n = "", r = (e) => {
		us(e) && Ws(e) && !Ps(e) && (t += ` ${bs(e, Ps)}`, n = n || e.getAttribute("aria-label") || "", W(e.childNodes, r));
	};
	r(e), t = t.replace(/\s+/g, " "), t = de(vc(e, t, pc())) || de(t.replace(/[0-9][0-9\s-]*/g, " ").replace(/\s+/g, " "));
	let i = (Dc(t) ? t : "").toLowerCase();
	return {
		safeText: i,
		ariaLabel: de(e.getAttribute("aria-label") || (i ? "" : n)).toLowerCase()
	};
}
var Is = [".ph-no-rageclick", ".ph-no-capture"], Ls = [
	"",
	"text",
	"search",
	"email",
	"password",
	"url",
	"tel",
	"number"
];
function Rs(e) {
	var t;
	let n = (t = e.getAttribute) == null || (t = t.call(e, "contenteditable")) == null ? void 0 : t.toLowerCase();
	return n === "true" || n === "" || n === "plaintext-only" || n !== "false" && void 0;
}
function zs(e, t = !1) {
	if (e.isContentEditable) return !0;
	let n = /* @__PURE__ */ new Set(), r = e;
	for (; r;) {
		if (n.size >= 1e3 || n.has(r)) return !0;
		n.add(r);
		let e = Rs(r);
		if (e || !1 === e && t) return e;
		let i = r.assignedSlot || r.parentNode;
		r = ps(i) ? i.host : i && us(i) ? i : null;
	}
	return !1;
}
function Bs(e, t) {
	if (!(typeof window < "u" && window) || Vs(e)) return !1;
	let n, r, i;
	var a;
	if (ye(t) ? (n = !!t && Is, r = void 0, i = !1) : (n = t?.css_selector_ignorelist ?? Is, r = t?.content_ignorelist, i = (a = t?.ignore_text_selection) != null && a), !1 === n || i && function(e) {
		if (!e || !us(e)) return !1;
		if (ds(e, "textarea")) return !0;
		if (ds(e, "input")) return A(Ls, (e.getAttribute("type") || "").toLowerCase());
		let t = e.isContentEditable;
		return ye(t) ? t : zs(e, !0);
	}(e)) return !1;
	let { targetElementList: o, isComplete: s } = Hs(e, !1);
	return !(!s || r && function(e, { safeText: t, ariaLabel: n }) {
		let r;
		if (!0 === e) r = Ds;
		else {
			if (!j(e)) return !1;
			if (e.length > ks) return U.error(`[PostHog] content_ignorelist array cannot exceed ${ks} items. Use css_selector_ignorelist for more complex matching.`), !1;
			r = e.map((e) => e.toLowerCase());
		}
		return r.some((e) => Ms(t, e) || Ms(n, e));
	}(r, function(e, t) {
		for (let e of t) if (Ns(e)) return Fs(e);
		for (let e of t) {
			try {
				if (window?.getComputedStyle(e).getPropertyValue("cursor") !== "pointer") break;
			} catch {
				break;
			}
			let t = Fs(e);
			if (t.safeText || t.ariaLabel) return t;
		}
		return Fs(e);
	}(e, o)) || ws(o, n));
}
var Vs = (e) => !e || ds(e, "html") || !us(e), Hs = (e, t) => {
	let n = typeof window > "u" ? void 0 : window;
	if (!n || Vs(e)) return {
		parentIsUsefulElement: !1,
		targetElementList: [],
		isComplete: !1
	};
	let r = !1, i = [e], a = e, o = /* @__PURE__ */ new Set([e]);
	for (; !ds(a, "body");) {
		let e = a.assignedSlot || a.parentNode, s = ps(e) ? e.host : e && us(e) ? e : null;
		if (!s) break;
		if (o.has(s) || o.size >= 1e3) return {
			parentIsUsefulElement: r,
			targetElementList: i,
			isComplete: !1
		};
		if (o.add(s), ps(e)) i.push(s), a = s;
		else {
			if (t || Ss.indexOf(s.tagName.toLowerCase()) > -1) r = !0;
			else try {
				let e = n.getComputedStyle(s);
				e && e.getPropertyValue("cursor") === "pointer" && (r = !0);
			} catch {}
			i.push(s), a = s;
		}
	}
	return {
		parentIsUsefulElement: r,
		targetElementList: i,
		isComplete: !0
	};
};
function Us(e) {
	let t = /* @__PURE__ */ new Set(), n = 0, r = e;
	for (; r;) {
		if (n++ >= 1e3 || t.has(r)) return !0;
		t.add(r);
		let e = gs(r);
		if (A(e, "ph-sensitive") || A(e, "ph-no-capture")) return !0;
		let i = r.assignedSlot || r.parentNode;
		r = ps(i) ? i.host : i && us(i) ? i : null;
	}
	return !1;
}
function Ws(e) {
	if (Us(e)) return !1;
	if (A(gs(e), "ph-include")) return !0;
	let t = e.type || "";
	if (I(t)) switch (t.toLowerCase()) {
		case "hidden":
		case "password": return !1;
	}
	let n = e.name || e.id || "";
	return !I(n) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(n.replace(/[^a-zA-Z0-9]/g, ""));
}
function Gs(e) {
	return Ks(e) || zs(e);
}
function Ks(e) {
	return ds(e, "input") && ![
		"button",
		"checkbox",
		"submit",
		"reset"
	].includes(e.type) || ds(e, "select") || ds(e, "textarea");
}
var qs = /* @__PURE__ */ RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"), Js = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g, Ys = [
	16,
	15,
	14,
	13
], Xs = /[0-9][0-9\s-]*[0-9]/g, Zs = /([\s-]+)/, Qs = 16, $s = 1e5, ec = 1e4, tc = 1e5, nc = 4, rc = 4096, ic = /* @__PURE__ */ RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"), ac = /* @__PURE__ */ RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"), oc = /[0-9A-Za-z_]/;
function sc(e) {
	let t = 0, n = !1;
	for (let r = e.length - 1; r >= 0; r--) {
		let i = e.charCodeAt(r) - 48;
		n && (i *= 2, i > 9 && (i -= 9)), t += i, n = !n;
	}
	return t % 10 == 0;
}
var cc = 36;
function lc(e, t, n) {
	if (n - t > cc) return !1;
	let r = Math.max(0, t - cc), i = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi, a = e.slice(r, n + cc), o;
	for (; o = i.exec(a);) {
		let e = r + o.index;
		if (t >= e && e + cc >= n) return !0;
		i.lastIndex = o.index + 1;
	}
	return !1;
}
function uc(e) {
	return e.replace(Xs, (t, n) => {
		let r = n + t.length, i = t.split(Zs), a = -1, o = "";
		for (let t = 0; i.length > t; t++) {
			if (t % 2 == 0) {
				let o = "", s = Math.min(i.length, t + 10);
				for (let c = t; s > c && Qs > o.length; c += 2) o += i[c], qs.test(o) && sc(o) && !lc(e, n, r) && (a = Math.max(a, c));
			}
			t > a && (o += i[t]);
		}
		return o;
	});
}
var dc = 3, fc = 2, pc = () => ({
	nodes: ec * dc,
	length: $s * dc,
	extraReadingsGranted: !1
});
function mc(e, t, n) {
	let r = [], i = [e], a = 0, o = 0;
	for (; i.length;) {
		if (++o > ec || 0 > --t.nodes || 0 > t.length) return;
		let e = i.pop();
		if (fs(e)) {
			r.push(e.textContent || "");
			let n = r[r.length - 1].length;
			if (a += n, t.length -= n, a > $s || 0 > t.length) return;
		} else {
			let r = hc(e, n);
			if (i.length + r.length > Math.min(ec - o, t.nodes)) return;
			for (let e = r.length - 1; e >= 0; e--) i.push(r[e]);
		}
	}
	return r;
}
function hc(e, t) {
	let n = e.shadowRoot;
	if (n && (t.hasShadowHost = !0, t.mode !== "light")) return n.childNodes;
	if (t.mode === "light") return e.childNodes || [];
	let r = ds(e, "slot") ? e.assignedNodes?.call(e) : void 0;
	return r && r.length && (t.hasAssignedSlot = !0, t.mode === "assigned") ? r : e.childNodes || [];
}
var gc = (e) => uc(e) !== e;
function _c(e) {
	for (let t = 0; e.length > t; t++) {
		let n = "";
		for (let r = t; e.length > r && Qs >= n.length + e[r].length; r++) if (n += e[r], qs.test(n) && sc(n)) return !0;
	}
	return !1;
}
function vc(e, t, n) {
	let r = uc(t).replace(/[ ]+/g, " ");
	if (!/[0-9]/.test(r)) return r;
	let i = {
		mode: "assigned",
		hasAssignedSlot: !1,
		hasShadowHost: !1
	};
	return yc(mc(e, n, i)) ? "" : ((i.hasAssignedSlot || i.hasShadowHost) && function(e) {
		e.extraReadingsGranted || (e.extraReadingsGranted = !0, e.nodes += ec * dc * fc, e.length += $s * dc * fc);
	}(n), i.hasAssignedSlot && (i.mode = "fallback", yc(mc(e, n, i))) || i.hasShadowHost && (i.mode = "light", yc(mc(e, n, i))) ? "" : r);
}
var yc = (e) => !e || wc(e.join(" ")) || wc(e.join("")) || function(e) {
	let t = [];
	for (let n = 0; e.length >= n; n++) {
		let r = e[n];
		if (!F(r) && /^\s*[0-9]+\s*$/.test(r)) t.push(r.trim());
		else if (F(r) || /\S/.test(r)) {
			if (_c(t)) return !0;
			t.length = 0;
		}
	}
	return !1;
}(e);
function bc(e) {
	return /[%+]/.test(e) ? Cc(e.replace(/\+/g, " ")) : e;
}
var xc = "(?:%[89ab][0-9a-f])", Sc = new RegExp([
	"%[0-7][0-9a-f]",
	`%c[2-9a-f]${xc}`,
	`%d[0-9a-f]${xc}`,
	`%e0%[ab][0-9a-f]${xc}`,
	`%e[1-9a-cef]${xc}{2}`,
	`%ed%[89][0-9a-f]${xc}`,
	`%f0%[9ab][0-9a-f]${xc}{2}`,
	`%f[1-3]${xc}{3}`,
	`%f4%8[0-9a-f]${xc}{2}`
].join("|"), "gi");
function Cc(e) {
	return e.replace(Sc, decodeURIComponent);
}
function wc(e) {
	return gc(e) || Ec(e);
}
var Tc = (e) => qs.test(e.replace(/[- ]/g, "")) || gc(e);
function Ec(e) {
	let t = e;
	for (let n = 0;; n++) {
		let r = bc(t);
		if (r === t) return !1;
		if (n > 0 && Cc(t) !== t && (n >= nc || e.length > rc) || Tc(r)) return !0;
		t = r;
	}
}
function Dc(e, t = !0) {
	if (R(e)) return !1;
	if (I(e)) {
		if (t && e.length > tc) return !1;
		let n;
		if (e = de(e), n = t ? Tc(e) || Ec(e) : function(e) {
			let t;
			for (Js.lastIndex = 0; t = Js.exec(e);) {
				let e = t[2];
				if (!e) continue;
				let n = e.replace(/[- ]/g, "");
				for (let e = 0; n.length > e; e++) for (let t of Ys) {
					let r = e + t;
					if (n.length >= r) {
						let t = n.slice(e, r);
						if (qs.test(t) && sc(t)) return !0;
					}
				}
			}
			return !1;
		}(e), n || (t ? ic.test(e) : function(e) {
			let t;
			for (ac.lastIndex = 0; t = ac.exec(e);) {
				let e = t[1], n = t[3];
				if (!(e && n && oc.test(e) && oc.test(n))) return !0;
			}
			return !1;
		}(e))) return !1;
	}
	return !0;
}
function Oc(e) {
	let t = pc(), n = ys(e, t);
	return n = vc(e, `${n} ${kc(e, t)}`, t).trim(), Dc(n) ? n : "";
}
function kc(e, t) {
	let n = "";
	return e && e.childNodes && e.childNodes.length && W(e.childNodes, function(e) {
		if (e && e.tagName?.toLowerCase() === "span") try {
			let r = ys(e, t);
			n = `${n} ${r}`.trim(), e.childNodes && e.childNodes.length && (n = `${n} ${kc(e, t)}`.trim());
		} catch (e) {
			U.error("[AutoCapture]", e);
		}
	}), n;
}
function Ac(e) {
	return e.replace(/"|\\"/g, "\\\"");
}
function jc(e) {
	let t = e.attr__class;
	if (t) return j(t) ? t : ms(t);
}
var Mc = wo("[Dead Clicks]"), Nc = () => !0, Pc = (e) => {
	let t = !!e.instance.persistence?.get_property(si), n = e.instance.config.capture_dead_clicks;
	return ye(n) ? n : !!N(n) || t;
}, Fc = class {
	get lazyLoadedDeadClicksAutocapture() {
		return this._lazyLoadedDeadClicksAutocapture;
	}
	constructor(e, t, n) {
		this.instance = e, this.isEnabled = t, this.onCapture = n, this.startIfEnabledOrStop();
	}
	onRemoteConfig(e) {
		if (!e.ok) return;
		let t = e.config;
		"captureDeadClicks" in t && (this.instance.persistence && this.instance.persistence.register({ [si]: t.captureDeadClicks }), this.startIfEnabledOrStop());
	}
	startIfEnabledOrStop() {
		this.isEnabled(this) ? this._loadScript(() => {
			this._start();
		}) : this.stop();
	}
	_loadScript(e) {
		var t;
		h.__PosthogExtensions__?.initDeadClicksAutocapture ? e() : (t = g(this.instance)) == null || t(this.instance, "dead-clicks-autocapture", (t) => {
			t ? Mc.error("failed to load script", t) : e();
		});
	}
	_start() {
		if (s) {
			if (!this._lazyLoadedDeadClicksAutocapture && h.__PosthogExtensions__?.initDeadClicksAutocapture) {
				let e = N(this.instance.config.capture_dead_clicks) ? H({}, this.instance.config.capture_dead_clicks) : {};
				e.__onCapture = this.onCapture, this.onCapture && (e.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = h.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, e), this._lazyLoadedDeadClicksAutocapture.start(s), Mc.info("starting...");
			}
		} else Mc.error("`document` not found. Cannot start.");
	}
	stop() {
		this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, Mc.info("stopping..."));
	}
}, Ic = wo("[SegmentIntegration]");
function Lc(e, t, n = !0) {
	let r = e.config.segment;
	if (!r) return t();
	let { analytics: i, filterProperties: a } = ((e) => M(e.register))(o = r) ? { analytics: o } : o;
	var o;
	(function(e, t, n, r) {
		let i = (t) => {
			let i = () => t.anonymousId() || Bo();
			e.config.get_device_id = i, r && t.id() && (e.register({
				distinct_id: t.id(),
				$device_id: i()
			}), e.persistence.set_property(Si, Li)), n(r ? void 0 : t.anonymousId() || void 0);
		}, a = t.user();
		"then" in a && M(a.then) ? a.then(i) : i(a);
	})(e, i, (n) => {
		i.register(((e, t, { filterProperties: n } = {}) => {
			typeof Promise < "u" && Promise.resolve || Ic.warn("This browser does not have Promise support, and can not use the segment integration");
			let r = (r, i) => {
				if (!i) return r;
				let a = !!t && r.event.anonymousId === t && !r.event.userId;
				a || r.event.userId || r.event.anonymousId === e.get_distinct_id() || (Ic.info("No userId set, resetting PostHog"), e.reset()), a || (t = void 0), r.event.userId && r.event.userId !== e.get_distinct_id() && (Ic.info("UserId set, identifying with PostHog"), e.identify(r.event.userId));
				let o = e.calculateEventProperties(i, r.event.properties);
				if (!R(n)) {
					let e = r.event.properties || {}, t = {};
					for (let n of Object.keys(o)) he.call(e, n) || (t[n] = o[n]);
					let i = ((e, t) => {
						let n = j(e) ? e : [e], r = H({}, t);
						for (let e of n) try {
							if (r = e(r), R(r)) return null;
						} catch (e) {
							return Ic.error("Error in Segment filterProperties:", e), null;
						}
						return r;
					})(n, t);
					if (R(i)) return r;
					o = i;
				}
				return r.event.properties = Object.assign({}, o, r.event.properties), r;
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
					return r(e, e.event.event);
				},
				page(e) {
					return r(e, Bi);
				},
				identify(e) {
					return r(e, Hi);
				},
				screen(e) {
					return r(e, "$screen");
				}
			};
		})(e, n, { filterProperties: a })).then(() => {
			t();
		}, (e) => {
			Ic.error("Failed to register the Segment integration", e), t();
		});
	}, n);
}
var Rc = "posthog-js";
function zc(e, { organization: t, projectId: n, prefix: r, severityAllowList: i = ["error"], sendExceptionsToPostHog: a = !0 } = {}) {
	return (o) => {
		if (i !== "*" && !i.includes(o.level) || !e.__loaded) return o;
		o.tags ||= {};
		let s = e.requestRouter.endpointFor("ui", `/project/${e.config.token}/person/${e.get_distinct_id()}`);
		o.tags["PostHog Person URL"] = s, function(e) {
			let t = e.get_property(pi);
			return N(t) && t.sessionId === e.get_session_id() && z(t.size) && t.size > 0;
		}(e) && (o.tags["PostHog Recording URL"] = e.get_session_replay_url({ withTimestamp: !0 }));
		let c = o.exception?.values || [], l = c.map((e) => H(H({}, e), {}, { stacktrace: e.stacktrace ? H(H({}, e.stacktrace), {}, {
			type: "raw",
			frames: (e.stacktrace.frames || []).map((e) => H(H({}, e), {}, { platform: "web:javascript" }))
		}) : void 0 })), u = {
			$exception_message: c[0]?.value || o.message,
			$exception_type: c[0]?.type,
			$exception_level: o.level,
			$exception_list: l,
			$sentry_event_id: o.event_id,
			$sentry_exception: o.exception,
			$sentry_exception_message: c[0]?.value || o.message,
			$sentry_exception_type: c[0]?.type,
			$sentry_tags: o.tags
		};
		var d;
		return t && n && (u.$sentry_url = (r || "https://sentry.io/organizations/") + t + "/issues/?project=" + n + "&query=" + o.event_id), a && ((d = e.exceptions) == null || d.sendExceptionEvent(u)), o;
	};
}
var Bc = class {
	constructor(e, t, n, r, i, a) {
		this.name = Rc, this.setupOnce = function(o) {
			o(zc(e, {
				organization: t,
				projectId: n,
				prefix: r,
				severityAllowList: i,
				sendExceptionsToPostHog: a == null || a
			}));
		};
	}
}, Vc = class {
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
		let n = this._previousPageViewProperties(e, t);
		return this._currentPageview = {
			pathname: i?.location.pathname ?? "",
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
		let n = this._currentPageview;
		if (!n) return { $pageview_id: t };
		let r = {
			$pageview_id: t,
			$prev_pageview_id: n.pageViewId
		}, i = this._instance.scrollManager.getContext();
		if (i && !this._instance.config.disable_scroll_properties) {
			let { maxScrollHeight: e, lastScrollY: t, maxScrollY: n, maxContentHeight: a, lastContentY: o, maxContentY: s } = i;
			if (!(F(e) || F(t) || F(n) || F(a) || F(o) || F(s))) {
				e = Math.ceil(e), t = Math.ceil(t), n = Math.ceil(n), a = Math.ceil(a), o = Math.ceil(o), s = Math.ceil(s);
				let i = e > 1 ? Pe(t / e, 0, 1, U) : 1, c = e > 1 ? Pe(n / e, 0, 1, U) : 1, l = a > 1 ? Pe(o / a, 0, 1, U) : 1, u = a > 1 ? Pe(s / a, 0, 1, U) : 1;
				r = G(r, {
					$prev_pageview_last_scroll: t,
					$prev_pageview_last_scroll_percentage: i,
					$prev_pageview_max_scroll: n,
					$prev_pageview_max_scroll_percentage: c,
					$prev_pageview_last_content: o,
					$prev_pageview_last_content_percentage: l,
					$prev_pageview_max_content: s,
					$prev_pageview_max_content_percentage: u
				});
			}
		}
		return n.pathname && (r.$prev_pageview_pathname = n.pathname), n.timestamp && (r.$prev_pageview_duration = (e.getTime() - n.timestamp.getTime()) / 1e3), r;
	}
}, Hc = ["flags", "surveys"], Uc = {
	[Jr]: { exposure: "hidden" },
	[Qr]: { exposure: "hidden" },
	[$r]: { exposure: "hidden" },
	[ii]: { exposure: "hidden" },
	[ti]: { exposure: "hidden" },
	[ri]: { exposure: "hidden" },
	[ae]: { exposure: "event" },
	[ai]: { exposure: "hidden" },
	[oi]: { exposure: "hidden" },
	[li]: { exposure: "hidden" },
	[oe]: { exposure: "event" },
	[dr]: { exposure: "hidden" },
	[fr]: { exposure: "event" },
	[re]: { exposure: "event" },
	[si]: { exposure: "event" },
	[ci]: { exposure: "hidden" },
	[ie]: { exposure: "event" },
	[xr]: { exposure: "hidden" },
	[ui]: { exposure: "hidden" },
	[di]: { exposure: "hidden" },
	[Dr]: { exposure: "event" },
	[Sr]: {
		exposure: "event",
		shouldSkipFromEventProperties: (e) => L(e)
	},
	[Or]: { exposure: "event" },
	[kr]: { exposure: "event" },
	[Ar]: { exposure: "event" },
	[fi]: { exposure: "event" },
	[pi]: { exposure: "hidden" },
	[w]: {
		exposure: "hidden",
		storageGroup: "flags"
	},
	[v]: {
		exposure: "hidden",
		storageGroup: "flags"
	},
	[_]: { exposure: "hidden" },
	[y]: {
		exposure: "hidden",
		storageGroup: "flags"
	},
	[O]: {
		exposure: "hidden",
		storageGroup: "flags"
	},
	[S]: {
		exposure: "hidden",
		storageGroup: "flags",
		volatile: !0
	},
	[C]: {
		exposure: "hidden",
		storageGroup: "flags"
	},
	[k]: { exposure: "hidden" },
	[te]: { exposure: "hidden" },
	[E]: { exposure: "hidden" },
	[T]: { exposure: "hidden" },
	[Hr]: {
		exposure: "hidden",
		storageGroup: "surveys"
	},
	[Ur]: {
		exposure: "hidden",
		storageGroup: "surveys",
		volatile: !0
	},
	[Gr]: { exposure: "event" },
	[Kr]: { exposure: "hidden" },
	[qr]: { exposure: "hidden" },
	[hi]: { exposure: "hidden" },
	[gi]: { exposure: "hidden" },
	[_i]: { exposure: "hidden" },
	[vi]: { exposure: "event" },
	[yi]: { exposure: "event" },
	[bi]: { exposure: "event" },
	[xi]: { exposure: "event" },
	[ee]: { exposure: "hidden" },
	[D]: { exposure: "hidden" },
	[mi]: { exposure: "event" },
	[b]: { exposure: "hidden" },
	[x]: {
		exposure: "hidden",
		storageGroup: "flags",
		volatile: !0
	},
	[Si]: { exposure: "hidden" },
	[Ci]: { exposure: "event" },
	[wi]: { exposure: "hidden" },
	[Ti]: { exposure: "hidden" },
	[Ei]: { exposure: "hidden" },
	[Di]: { exposure: "hidden" },
	[Oi]: { exposure: "hidden" },
	[ki]: { exposure: "hidden" },
	[Cr]: { exposure: "event" },
	[wr]: { exposure: "event" },
	[Tr]: { exposure: "event" },
	[Er]: { exposure: "event" },
	[Mi]: { exposure: "event" },
	[Ni]: { exposure: "event" },
	[Pi]: { exposure: "hidden" },
	[Fi]: { exposure: "hidden" },
	[jr]: { exposure: "hidden" },
	[Mr]: { exposure: "hidden" },
	[Nr]: { exposure: "hidden" },
	[Pr]: { exposure: "hidden" },
	[Fr]: { exposure: "hidden" },
	[Ir]: { exposure: "hidden" },
	[Lr]: { exposure: "hidden" },
	[Rr]: { exposure: "event" }
}, Wc = [
	["$posthog_sr_group_event_trigger_", { exposure: "hidden" }],
	["$posthog_sr_group_url_trigger_", { exposure: "hidden" }],
	["$posthog_sr_group_sampling_", { exposure: "hidden" }]
], Gc = (e) => {
	let t = Uc[e];
	if (t) return t;
	for (let [t, n] of Wc) if (e.indexOf(t) === 0) return n;
};
function Kc() {
	try {
		return Intl.DateTimeFormat().resolvedOptions().timeZone;
	} catch {
		return;
	}
}
var qc = (e) => {
	let t = (typeof document > "u" ? void 0 : document)?.createElement("a");
	return F(t) ? null : (t.href = e, t);
}, Jc = "<masked>", Yc = [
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
], Xc = ["ScCid", "SsCid"], Zc = [
	...Yc,
	...Xc,
	"sscid"
], Qc = function(e, t, n) {
	if (!(e && t && t.length && e.includes("?"))) return e;
	let r = e.split(/#(.*)/), i = r[1], a = (r[0] || "").split(/\?(.*)/), o = a[1];
	if (o == null) return e;
	let s = new Set(t), c = (e) => !!s.has(e) || (e.includes("%") || e.includes("+")) && s.has(((e) => {
		let t = e.replace(/\+/g, " ");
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
	})(e)), l = a[0], u = o.split("&"), d = [];
	for (let e = 0; u.length > e; e++) {
		let t = u[e].split("?"), r = 0;
		for (; t.length > r && !c(t[r].split("=")[0]);) r++;
		d.push(t.length > r ? t.slice(0, r).concat(t[r].split("=")[0] + "=" + n).join("?") : u[e]);
	}
	let f = l + "?" + d.join("&");
	return i != null && (f += "#" + i), f;
}, $c = () => {
	try {
		return "u" > typeof window && !1 !== window.navigator.onLine;
	} catch {
		return !1;
	}
}, el = (e, t) => e >= t && $c(), tl = (e, t, n, r) => {
	if (e === 0) {
		if ($c()) {
			let e = t + 1;
			return e === n && r(), e;
		}
		return t;
	}
	return 0;
}, nl = (e, t) => {
	try {
		let n;
		return JSON.stringify(e, (e, t) => we(t) ? (n ??= /* @__PURE__ */ new WeakMap(), n.has(t) || n.set(t, ko(t)), n.get(t)) : typeof t == "bigint" ? t.toString() : t, t);
	} catch {
		return pe(e);
	}
}, rl = function(e, t) {
	let n = ((e.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&"), r;
	for (let e = 0; n.length > e; e++) {
		let i = n[e].split(/=(.*)/);
		if (i[0] === t) {
			r = i;
			break;
		}
	}
	if (!j(r) || 2 > r.length) return "";
	{
		let e = r[1].replace(/\+/g, " ");
		try {
			e = decodeURIComponent(e);
		} catch {
			U.error("Skipping decoding for malformed query param: " + e);
		}
		return e;
	}
}, il = function(e, t) {
	let n = e.match(RegExp(t + "=([^&]*)"));
	return n ? n[1] : null;
}, al = { sccid: Xc }, ol = [
	"utm_source",
	"utm_medium",
	"utm_campaign",
	"utm_content",
	"utm_term",
	"gad_source",
	"mc_cid",
	...Yc
], sl = ["li_fat_id"];
function cl(e, t, n) {
	if (!s) return {};
	let r = t ? [...Zc, ...n || []] : [], i = ll(Qc(s.URL, r, Jc), e);
	return G(function() {
		let e = {};
		return W(sl, function(t) {
			let n = No(t);
			e[t] = n || null;
		}), e;
	}(), i);
}
function ll(e, t) {
	let n = ol.concat(t || []), r = {};
	return W(n, function(t) {
		let n = rl(e, t);
		!n && he.call(al, t) && To(al[t], function(t) {
			n ||= rl(e, t);
		}), r[t] = n || null;
	}), r;
}
function ul(e) {
	let t = function(e) {
		return e ? e.search("https?://(.*)google.([^/?]*)") === 0 ? "google" : e.search("https?://(.*)bing.com") === 0 ? "bing" : e.search("https?://(.*)yahoo.com") === 0 ? "yahoo" : e.search("https?://(.*)duckduckgo.com") === 0 ? "duckduckgo" : null : null;
	}(e), n = t == "yahoo" ? "p" : "q", r = {};
	if (!L(t)) {
		r.$search_engine = t;
		let e = s ? rl(s.referrer, n) : "";
		e.length && (r.ph_keyword = e);
	}
	return r;
}
function dl() {
	return navigator.language || navigator.userLanguage;
}
function fl() {
	let e = dl();
	return typeof e == "string" ? e.split("-")[0] : void 0;
}
var pl = "$direct";
function ml() {
	return s?.referrer || pl;
}
function hl(e, t, n = !1) {
	let r = e ? [...Zc, ...t || []] : [], i = (n ? qt(c?.href) : c?.href)?.substring(0, 1e3);
	return {
		r: ml().substring(0, 1e3),
		u: i ? Qc(i, r, Jc) : void 0
	};
}
function gl(e, t = !1, n, r) {
	let { r: i, u: a } = e, o = t ? qt(a) : a, s = o && n ? Qc(o, [...Zc, ...r || []], Jc) : o, c = {
		$referrer: i,
		$referring_domain: i == null ? void 0 : i == pl ? pl : qc(i)?.host
	};
	if (s) {
		c.$current_url = s;
		let e = qc(s);
		c.$host = e?.host, c.$pathname = e?.pathname, G(c, ll(s));
	}
	return i && G(c, ul(i)), c;
}
function _l() {
	try {
		return (/* @__PURE__ */ new Date()).getTimezoneOffset();
	} catch {
		return;
	}
}
var vl = {
	flags: x,
	surveys: Ur
}, yl = [
	"cookie",
	"localstorage",
	"localstorage+cookie",
	"sessionstorage",
	"memory"
], bl = (e) => `${e}_cookie_identity_change_pending`, xl = (e) => {
	let t = "", n = 0;
	for (let r of e) {
		let e = encodeURIComponent(JSON.stringify(r).slice(1, -1)).length;
		if (n + e > 1e3) break;
		t += r, n += e;
	}
	return t;
}, Sl = "main", Cl = [
	w,
	v,
	y,
	O,
	S,
	x,
	C,
	E
], wl = (e) => Cl.indexOf(e) !== -1, Tl = [ti, ri], El = (e) => Tl.indexOf(e) !== -1, Dl = (e, t) => {
	try {
		return JSON.stringify(e) === JSON.stringify(t);
	} catch {
		return e === t;
	}
}, Ol = (e) => {
	if (!e) return {};
	let t = JSON.parse(e);
	return N(t) ? t : {};
}, kl = (e) => {
	let t = e[y];
	return N(t) ? H(H({}, e), {}, { [y]: Object.fromEntries(Object.entries(t).map(([e, t]) => {
		if (!N(t) || !("value" in t) || t.metadata?.config_version !== 1) return [e, t];
		let n = H(H({}, t), {}, { metadata: H({}, t.metadata) });
		delete n.value;
		for (let e of [
			"config_version",
			"rule_type",
			"rule_id",
			"variant_key",
			"forced_variant"
		]) delete n.metadata[e];
		return [e, n];
	})) }) : e;
}, Al = (e, t) => {
	W(e, (n, r) => {
		let i = Gc(r);
		i && i.exposure !== "event" || {}.hasOwnProperty.call(t, r) || delete e[r];
	});
}, jl = class {
	constructor(e, t, n = !0, r = !e.cookieless_mode) {
		if (this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = /* @__PURE__ */ new Map(), this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = /* @__PURE__ */ new Set(), this._crossTabFeatureFlagHandlers = /* @__PURE__ */ new Set(), this._config = e, this._ownsSplitStorage = n, this.props = {}, this._campaign_params_url = void 0, this._name = ((e) => {
			let t = "";
			return e.token && (t = e.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), e.persistence_name ? "ph_" + e.persistence_name : "ph_" + t + "_posthog";
		})(e), this._disabled = e.disable_persistence || !!t, this._storage = this._buildStorage(e), this._splitStorage = this._resolveSplitStorage(e), this.load(r), this._markLoadedCrossTabFeatureFlagChangesPending(), e.debug && U.info("Persistence loaded", e.persistence, H({}, this.props)), this.update_config(e, e, t), this.save(), i) {
			let e = () => this.flush();
			K(i, "beforeunload", e, { capture: !1 }), K(i, "pagehide", e, { capture: !1 }), this._onStorage = (e) => {
				if (this._splitStorageEligible && (!e.storageArea || e.storageArea === i?.localStorage) && e.key) {
					if (e.key !== this._name) {
						if (this._splitStorage) {
							let t = Hc.find((t) => e.key === this._groupEntryName(t));
							t && this._syncCrossTabFeatureFlagProperties(e.key, t);
						}
					} else this._syncCrossTabFeatureFlagProperties(e.key, Sl);
				}
			}, K(i, "storage", this._onStorage);
		}
	}
	reconcileFeatureFlagsBeforeMerge() {
		return !(this._disabled || this._cookieSyncSuppressed || this._storageMigrationInProgress) && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
	}
	markCrossTabFeatureFlagChanges(e) {
		Object.entries(e).forEach(([e, t]) => {
			let n = this._pendingCrossTabFeatureFlagChanges.get(e);
			if (!wl(e) || !0 === n) return;
			if (!0 === t) return void this._setCrossTabFeatureFlagChangesPending(e, !0);
			let r = new Set(n || []);
			t.forEach((e) => r.add(e)), r.size && this._setCrossTabFeatureFlagChangesPending(e, r);
		});
	}
	onCrossTabFeatureFlagChange(e) {
		return this._crossTabFeatureFlagHandlers.add(e), () => this._crossTabFeatureFlagHandlers.delete(e);
	}
	destroy() {
		this._onStorage && i && (i.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear();
	}
	_syncCrossTabFeatureFlagProperties(e, t, n = !0) {
		if (this._disabled) return !1;
		let r, i;
		try {
			if (i = J._get(e), L(i)) {
				let e = this._slotWriteState(t);
				return e.storageValue = null, t === Sl ? this._mergeMetaIdentifierProperties({}) : e.persisted = !1, !1;
			}
			r = Ol(i);
		} catch {
			return !1;
		}
		t === Sl && this._mergeMetaIdentifierProperties(r);
		let a = t === Sl ? r : J._parse(this._name);
		if (a && this._hasCrossTabFeatureFlagIdentityMismatch(a)) return !1;
		let o = this._mergeCrossTabFeatureFlagProperties(r, t, n);
		return t === Sl && this._splitStorage && !Dl(this._partitionProps().main, r) || this._rememberCrossTabStorageFingerprint(r, t, !0, i), o;
	}
	_hasCrossTabFeatureFlagIdentityMismatch(e) {
		let t = this.props[Yr], n = e[Yr];
		return !F(t) && !F(n) && t !== n;
	}
	_rememberCrossTabStorageFingerprint(e, t, n, r) {
		let i = this._slotWriteState(t);
		i.storageValue = r, t !== Sl && (i.persisted = n);
		try {
			i.fingerprint = this._entryFingerprint(e, t);
		} catch {
			i.fingerprint = void 0;
		}
	}
	_mergeCrossTabFeatureFlagProperties(e, t, n) {
		let r = !1;
		return Cl.forEach((n) => {
			let i = Gc(n)?.storageGroup;
			if (t === Sl && this._splitStorage && i || t !== Sl && i !== t) return;
			let a = n in e, o = this._mergePendingCrossTabFeatureFlagChanges(n, a ? e[n] : void 0), s = this._pendingCrossTabFeatureFlagChanges.has(n) ? n in this.props : a;
			s === n in this.props && Dl(o, this.props[n]) || (s ? this._setProp(n, o, !1) : this._deleteProp(n, !1), r = !0);
		}), r && n && this._crossTabFeatureFlagHandlers.forEach((e) => e()), r;
	}
	_mergeMetaIdentifierProperties(e) {
		let t = this._storesIdentityInCookie && this._config.cookieWinsOnConflict ? [...qo, ...this._config.cookie_persisted_properties || []] : [];
		Tl.forEach((n) => {
			this._metaIdentifierChangePending.has(n) || t.indexOf(n) !== -1 || (n in e ? Dl(e[n], this.props[n]) || this._setProp(n, e[n], !1) : n in this.props && this._deleteProp(n, !1));
		});
	}
	_metaIdentifierCookieSyncEnabled() {
		return this._storesIdentityInCookie && this._splitStorageEligible && !this._config.cookieWinsOnConflict;
	}
	_adoptMetaIdentifiersFromCookie() {
		if (!this._metaIdentifierCookieSyncEnabled()) return;
		let e, t;
		try {
			e = q._get(this._name) || void 0;
		} catch {
			return;
		}
		if (e && e !== this._lastSeenMetaIdentifierCookieValue) {
			this._lastSeenMetaIdentifierCookieValue = e;
			try {
				t = Xo(JSON.parse(e));
			} catch {
				return;
			}
			Tl.forEach((e) => {
				!(e in t) || e in this.props || this._metaIdentifierChangePending.has(e) || this._setProp(e, t[e], !1);
			});
		}
	}
	_rememberMetaIdentifierCookieValue(e) {
		if (this._metaIdentifierCookieSyncEnabled()) try {
			let t = JSON.stringify(Zo(e, this._config.cookie_persisted_properties || [])), n = q._get(this._name) || void 0;
			n === t && (this._lastSeenMetaIdentifierCookieValue = n);
		} catch {}
	}
	_reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
		if (!this._splitStorageEligible) return !1;
		try {
			this._crossTabFeatureFlagIdentityMismatch = !1;
			let e = J._get(this._name), t = this._slotWriteState(Sl), n, r = !1, i = !1;
			if (e !== t.storageValue) {
				if (L(e)) I(t.storageValue) && this._mergeMetaIdentifierProperties({}), t.storageValue = null;
				else {
					if (n = Ol(e), this._mergeMetaIdentifierProperties(n), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(n), this._crossTabFeatureFlagIdentityMismatch) return !1;
					i = this._mergeCrossTabFeatureFlagProperties(n, Sl, !1), !this._splitStorage || Dl(this._partitionProps().main, n) ? this._rememberCrossTabStorageFingerprint(n, Sl, !0, e) : t.storageValue = e, r = !0;
				}
			}
			return this._splitStorage && Hc.forEach((e) => {
				let t = J._get(this._groupEntryName(e)), a = this._slotWriteState(e), o = n || {}, s = r && Cl.some((t) => Gc(t)?.storageGroup === e && t in o);
				if (t === a.storageValue && !s) return;
				if (L(t)) return a.storageValue = null, a.persisted = !1, void (s && (i = this._mergeCrossTabFeatureFlagProperties(o, e, !1) || i));
				let c = Ol(t);
				i = this._mergeCrossTabFeatureFlagProperties(c, e, !1) || i, this._rememberCrossTabStorageFingerprint(c, e, !0, t);
			}), i;
		} catch {
			return !1;
		}
	}
	_setCrossTabFeatureFlagChangesPending(e, t) {
		this._pendingCrossTabFeatureFlagChanges.set(e, t);
		let n = Gc(e);
		n != null && n.volatile || (this._slotWriteState((this._splitStorage ? n?.storageGroup : void 0) || Sl).fingerprint = void 0, this._markGroupDirty(e));
	}
	_markAllCrossTabFeatureFlagChangesPending() {
		Cl.forEach((e) => this._pendingCrossTabFeatureFlagChanges.set(e, !0));
	}
	_markLoadedCrossTabFeatureFlagChangesPending() {
		if (this._splitStorageEligible) try {
			let e = J._get(this._name), t = Ol(e);
			this._slotWriteState(Sl).storageValue = e, Cl.forEach((e) => {
				let n = this._splitStorage ? Gc(e)?.storageGroup : void 0, r = n ? J._get(this._groupEntryName(n)) : null;
				if (n) {
					let e = this._slotWriteState(n);
					e.storageValue = r, e.persisted = !L(r);
				}
				let i = n && !L(r) ? Ol(r) : t;
				e in this.props ? this._markPendingCrossTabFeatureFlagChanges(e, i[e], this.props[e]) : e in i && this._setCrossTabFeatureFlagChangesPending(e, !0);
			});
		} catch {}
	}
	_mergePendingCrossTabFeatureFlagChanges(e, t) {
		let n = this._pendingCrossTabFeatureFlagChanges.get(e);
		if (!n) return t;
		if (!0 === n) return this.props[e];
		if (e === "$active_feature_flags") {
			let r = new Set(j(t) ? t : []), i = new Set(j(this.props[e]) ? this.props[e] : []);
			return n.forEach((e) => i.has(e) ? r.add(e) : r.delete(e)), Array.from(r);
		}
		let r = N(t) ? H({}, t) : {}, i = N(this.props[e]) ? this.props[e] : {};
		return n.forEach((e) => {
			e in i ? r[e] = i[e] : delete r[e];
		}), r;
	}
	_markPendingCrossTabFeatureFlagChanges(e, t, n) {
		if (!wl(e)) return;
		let r = this._pendingCrossTabFeatureFlagChanges.get(e);
		if (!0 === r) return;
		let i = t;
		if (this._splitStorageEligible) try {
			let t = this._splitStorage ? Gc(e)?.storageGroup : void 0, n = t ? this._groupEntryName(t) : this._name;
			i = Ol(J._get(n))[e];
		} catch {}
		let a = new Set(r || []);
		if (e === "$active_feature_flags") {
			if (!F(t) && !j(t) || !F(i) && !j(i) || !j(n)) return void this._setCrossTabFeatureFlagChangesPending(e, !0);
			let r = new Set(t || []), o = new Set(i || []), s = new Set(n);
			(/* @__PURE__ */ new Set([...r, ...s])).forEach((e) => {
				r.has(e) !== s.has(e) && a.add(e);
			}), a.forEach((e) => {
				o.has(e) === s.has(e) && a.delete(e);
			});
		} else {
			if (!N(n)) return void (Dl(i, n) ? this._pendingCrossTabFeatureFlagChanges.delete(e) : this._setCrossTabFeatureFlagChangesPending(e, !0));
			{
				if (!F(t) && !N(t) || F(t) && P(n) && F(i)) return void this._setCrossTabFeatureFlagChangesPending(e, !0);
				let r = N(t) ? t : {}, o = N(i) ? i : {};
				(/* @__PURE__ */ new Set([...Object.keys(r), ...Object.keys(n)])).forEach((e) => {
					e in r == e in n && Dl(r[e], n[e]) || a.add(e);
				}), a.forEach((e) => {
					e in o == e in n && Dl(o[e], n[e]) && a.delete(e);
				});
			}
		}
		a.size ? this._setCrossTabFeatureFlagChangesPending(e, a) : this._pendingCrossTabFeatureFlagChanges.delete(e);
	}
	_saveDebounceMs() {
		let e = this._config?.persistence_save_debounce_ms;
		return z(e) && e > 0 ? e : 0;
	}
	_rememberCurrentCookieProperties(e) {
		if (this._config.cookieWinsOnConflict && this._config.persistence.toLowerCase() === "localstorage+cookie") {
			if (e) try {
				let t = Zo(e, this._config.cookie_persisted_properties || []), n = $o(t, this._config.cookie_persisted_properties || []), r = JSON.stringify(t) + "|" + JSON.stringify(n), i = q._get(this._name) || void 0;
				i && ts(this._name, i) === r && (this._lastSeenCookiePropertiesFingerprint = r, this._lastSeenMainCookieValue = i);
			} catch {}
			else try {
				let e = q._get(this._name) || void 0;
				this._lastSeenCookiePropertiesFingerprint = e ? ts(this._name, e) : void 0, this._lastSeenMainCookieValue = e;
			} catch {}
		}
	}
	syncCookieProperties() {
		return this._syncCookieProperties(this._config);
	}
	_syncCookieProperties(e, t = !1) {
		if (this._disabled && !t || this._cookieSyncSuppressed || !e.cookieWinsOnConflict || e.persistence.toLowerCase() !== "localstorage+cookie") return !1;
		let n;
		try {
			n = q._get(this._name) || void 0;
		} catch {}
		if (!n || n === this._lastSeenMainCookieValue) return !1;
		let r = ts(this._name, n), i;
		try {
			i = Xo(JSON.parse(n));
		} catch {
			return !1;
		}
		if ((q._get(this._name) || void 0) !== n) return !1;
		this._lastSeenCookiePropertiesFingerprint = r, this._lastSeenMainCookieValue = n;
		let a = es(this._name, n), o = [...qo, ...a.properties], s = {};
		if (Object.keys(i).forEach((e) => {
			let t = i[e];
			(F(t) || L(t) || t === "" || e === "$user_state" && t !== "anonymous" && t !== "identified") && (s[e] = !0, delete i[e]);
		}), P(i)) return !1;
		let c = "distinct_id" in i || i.$user_state === "anonymous" || i.$user_state === "identified", l = this.props, u = l[Yr], d = l[Si], f = G({}, l);
		[...qo, ...e.cookie_persisted_properties || []].forEach((e) => {
			if (o.indexOf(e) !== -1 && !(e in i) && !s[e] && (c || e !== "distinct_id" && e !== "$user_state")) {
				let t = f[e];
				(a.isValid || qo.indexOf(e) === -1 || !1 !== t && t !== 0) && delete f[e];
			}
		}), this.props = G(f, i), Cl.forEach((e) => {
			let t = e in this.props;
			e in l === t && Dl(l[e], this.props[e]) || (t ? this._markPendingCrossTabFeatureFlagChanges(e, l[e], this.props[e]) : this._setCrossTabFeatureFlagChangesPending(e, !0));
		}), !c || "$user_state" in i || "$user_state" in this.props || this._setProp(Si, Ii);
		let p = this.props[Yr], m = this.props[Si];
		return !c || p === u && m === d || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, Y._set(bl(this._name), !0), this._deleteProp(E), this._deleteProp(v), this._deleteProp(w), this._deleteProp(y), this._deleteProp(O), this._deleteProp(S), this._deleteProp(x), this._deleteProp(b), this._deleteProp(ee), m !== "anonymous" || d !== "identified" && i.$user_state !== "anonymous" && (F(u) || p === u) || (Al(this.props, i), this._deleteProp(T)), m === "identified" ? this.props.$user_id = p : delete this.props.$user_id, this._deleteProp(Qr)), !0;
	}
	consumeCookieIdentityChange() {
		let e = bl(this._name), t = this._cookieIdentityChangePending || !!Y._get(e);
		return this._cookieIdentityChangePending = !1, t && Y._remove(e), t;
	}
	_beginCookieSyncSuppression(e = !1) {
		return !(this._cookieSyncSuppressed || this._disabled && !e || !this._config.cookieWinsOnConflict || this._config.persistence.toLowerCase() !== "localstorage+cookie" || (this._cookieSyncSuppressed = !0, 0));
	}
	_publishSuppressedCookieSnapshot() {
		this._cookieSyncSuppressed && (F(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[Sl], this._writeNow(!0));
	}
	_endCookieSyncSuppression(e = !0) {
		if (this._cookieSyncSuppressed) try {
			e ? this._publishSuppressedCookieSnapshot() : F(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0);
		} finally {
			this._cookieSyncSuppressed = !1;
		}
	}
	isDisabled() {
		return !!this._disabled;
	}
	_buildStorage(e) {
		yl.indexOf(e.persistence.toLowerCase()) === -1 && (U.critical("Unknown persistence type " + e.persistence + "; falling back to localStorage+cookie"), e.persistence = "localStorage+cookie");
		let t = ((e = [], t = !1, n = () => !1) => {
			let r = [...qo, ...e];
			return H(H({}, J), {}, {
				_parse(e) {
					try {
						let i, a = {};
						try {
							i = q._get(e) || void 0, a = i ? Xo(JSON.parse(i)) : {};
						} catch {}
						let o = JSON.parse(J._get(e) || "{}"), s;
						if (t) {
							let t = es(e, i), n = [...qo, ...t.properties], c = {};
							Object.keys(a).forEach((e) => {
								let t = a[e];
								L(t) || t === "" || e === "$user_state" && t !== "anonymous" && t !== "identified" || (c[e] = t);
							});
							let l = "distinct_id" in c || c.$user_state === "anonymous" || c.$user_state === "identified";
							if (Object.keys(c).length > 0) {
								let e = o[Yr], i = o.$user_state ?? Ii;
								r.forEach((e) => {
									if (n.indexOf(e) !== -1 && !(e in a) && (l || e !== "distinct_id" && e !== "$user_state")) {
										let n = o[e];
										(t.isValid || qo.indexOf(e) === -1 || !1 !== n && n !== 0) && delete o[e];
									}
								}), !l || "$user_state" in a || "$user_state" in o || (o[Si] = Ii), !l || ("distinct_id" in c ? c[Yr] : o[Yr]) === e && ("$user_state" in c ? c[Si] : o[Si]) === i || (Ko.forEach((e) => delete o[e]), c.$user_state === "identified" && "distinct_id" in c ? o.$user_id = c[Yr] : delete o.$user_id, c.$user_state !== "identified" && (delete o[mi], delete o[T]), delete o.__alias);
							}
							s = G(o, c);
						} else s = G(a, o);
						return n() || J._set(e, s), s;
					} catch {}
					return null;
				},
				_set(n, r, i, a, o, s) {
					let c = J._set(n, r, void 0, void 0, s);
					try {
						let l = Zo(r, e);
						if (Object.keys(l).length) {
							if (t) {
								let t = Jo(n), u = $o(l, e);
								if (q._set(t, u, i, a, o, s), q._get(t) !== JSON.stringify(u)) {
									q._remove(t, a);
									let e = Zo(r);
									return q._set(n, e, i, a, o, s), c;
								}
							}
							q._set(n, l, i, a, o, s);
						}
					} catch (e) {
						J._error(e);
					}
					return c;
				},
				_remove(e, t) {
					try {
						i?.localStorage.removeItem(e), q._remove(e, t), q._remove(Jo(e), t);
					} catch (e) {
						J._error(e);
					}
				}
			});
		})(e.cookie_persisted_properties || [], e.cookieWinsOnConflict, () => !!this._disabled), n, r = !1, a = !1, o = e.persistence.toLowerCase();
		return o === "localstorage" && J._is_supported() ? (n = J, a = !0) : o === "localstorage+cookie" && t._is_supported() ? (n = t, a = !0, r = !0) : o === "sessionstorage" && Y._is_supported() ? n = Y : o === "memory" ? n = rs : o === "cookie" && q._is_supported() ? (n = q, r = !0) : t._is_supported() ? (n = t, a = !0, r = !0) : q._is_supported() ? (n = q, r = !0) : n = rs, this._splitStorageEligible = a, this._storesIdentityInCookie = r, n;
	}
	_groupEntryName(e) {
		return `${this._name}__${e}`;
	}
	_resolveSplitStorage(e) {
		return this._splitStorageEligible && !!e.split_storage;
	}
	_isCookieOnly() {
		return this._storage === q;
	}
	properties() {
		let e = {};
		return W(this.props, (t, n) => {
			let r = Gc(n);
			if (!r || r.exposure === "event") {
				var i;
				if (r != null && (i = r.shouldSkipFromEventProperties) != null && i.call(r, t)) return;
				e[n] = t;
			}
		}), e;
	}
	load(e = !1) {
		if (this._disabled && !e) return;
		let t = this._config.cookieWinsOnConflict && this._config.persistence.toLowerCase() === "localstorage+cookie", n = t ? J._parse(this._name) : null, r = {};
		if (t) try {
			r = Xo(q._parse(this._name)), W(r, (e, t) => {
				(F(e) || L(e) || e === "") && delete r[t];
			});
		} catch {}
		let i = this._storage._parse(this._name);
		if (i && (this.props = G({}, i)), this._splitStorage && this._loadGroupEntries(), t && i) {
			let e = n?.[Yr], t = n?.$user_state ?? Ii, a = i[Yr], o = i.$user_state ?? Ii, s = Y._parse(this._name), c = !F(e) || !F(n?.$user_state) || !!s && !P(s);
			if (a !== e || o !== t) {
				c && (this._cookieIdentityChangePending = !0, this._disabled || Y._set(bl(this._name), !0));
				let n = G({}, this.props);
				Ko.forEach((e) => delete n[e]), c && o === "anonymous" && (t === "identified" || r.$user_state === "anonymous" || !F(e) && a !== e) && (Al(n, r), delete n[T]), this.props = n;
				let i = /* @__PURE__ */ new Set();
				Ko.forEach((e) => {
					let t = Gc(e)?.storageGroup;
					t && i.add(t);
				}), i.forEach((e) => {
					if (this._disabled) return;
					let t = {};
					W(this.props, (n, r) => {
						Gc(r)?.storageGroup === e && (t[r] = n);
					});
					let n = kl(t);
					P(t) ? (J._remove(this._groupEntryName(e)), this._slotState[e] = {}) : J._set(this._groupEntryName(e), n) && (this._slotState[e] = {
						persisted: !0,
						fingerprint: this._entryFingerprint(n, e)
					});
				});
			}
		}
		Y._get(bl(this._name)) && (this._cookieIdentityChangePending = !0);
	}
	_loadGroupEntries() {
		for (let e of Hc) {
			let t = J._parse(this._groupEntryName(e));
			if (t && !P(t)) {
				let n = this._slotWriteState(e);
				n.persisted = !0, this._mainCarriesGroupKey(e) || (n.fingerprint = this._entryFingerprint(t, e)), this._groupEntryIsStale(e, t) || G(this.props, t);
			}
		}
	}
	_mainCarriesGroupKey(e) {
		return Object.keys(this.props).some((t) => Gc(t)?.storageGroup === e);
	}
	_groupEntryIsStale(e, t) {
		let n = vl[e];
		if (!n) return !1;
		let r = t[n], i = this.props[n];
		return z(r) && z(i) && i > r;
	}
	refreshKey(e) {
		this._refreshKeys([e]);
	}
	_refreshKeys(e) {
		if (this._disabled) return;
		let t, n = !1, r = () => (n ||= (t = this._storage._parse(this._name), !0), t);
		e.forEach((e) => {
			if (this._metaIdentifierChangePending.has(e)) return;
			let t = this._splitStorage ? Gc(e)?.storageGroup : void 0, n = t ? J._parse(this._groupEntryName(t)) : r();
			if (n && e in n) this._setProp(e, n[e], !1);
			else {
				if (t) {
					let t = r();
					if (t && e in t) return void this._setProp(e, t[e], !1);
				}
				this._deleteProp(e, !1);
			}
		});
	}
	refreshMetaIdentifiers() {
		this._disabled || (this._usesMetaIdentifierSnapshotRefresh() ? this._refreshMetaIdentifiersIfStorageChanged() : this._refreshKeys(Tl));
	}
	_refreshMetaIdentifiersIfStorageChanged() {
		let e = this._storageSnapshot();
		(F(e) || e !== this._metaIdentifierStorageSnapshot) && (this._refreshKeys(Tl), this._rememberMetaIdentifierStorageSnapshot(e));
	}
	_rememberMetaIdentifierStorageSnapshot(e = this._storageSnapshot()) {
		this._metaIdentifierStorageSnapshot = this._metaIdentifierChangePending.size === 0 ? e : void 0;
	}
	refreshMetaIdentifiersBeforeCapture() {
		this._disabled || this._cookieSyncSuppressed || (this._usesMetaIdentifierSnapshotRefresh() || this._adoptMetaIdentifiersFromCookie(), this._refreshMetaIdentifiersIfStorageChanged());
	}
	_usesMetaIdentifierSnapshotRefresh() {
		return this._storage === q || this._storage === Y || this._storage === rs;
	}
	_storageSnapshot() {
		let e = this._storage._get(this._name);
		return I(e) ? e : void 0;
	}
	save() {
		if (this._disabled) return;
		let e = this._saveDebounceMs();
		e > 0 ? F(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout(() => {
			this._pendingSaveTimer = void 0, this._writeNow();
		}, e)) : this._writeNow();
	}
	flush() {
		F(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow());
	}
	_writeNow(e = !1) {
		if (this._disabled || this._cookieSyncSuppressed && !e) return;
		e || (this.syncCookieProperties(), this._usesMetaIdentifierSnapshotRefresh() && this.refreshMetaIdentifiers());
		let t = !e && !this._storageMigrationInProgress;
		t || (this._crossTabFeatureFlagIdentityMismatch = !1);
		let n = !!t && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
		if (this._crossTabFeatureFlagIdentityMismatch) return void (this._config.debug && U.warn("skipping persistence write because storage belongs to a different distinct ID"));
		if (e || this._adoptMetaIdentifiersFromCookie(), this._splitStorage) return this._writeNowSplit(), void (n && this._crossTabFeatureFlagHandlers.forEach((e) => e()));
		let r = this._writeEntry(this._storage, this._name, this.props, Sl);
		r === "written" && (this._rememberCurrentCookieProperties(this.props), this._rememberMetaIdentifierCookieValue(this.props)), r !== "failed" && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), r === "written" && this._rememberMetaIdentifierStorageSnapshot(), n && this._crossTabFeatureFlagHandlers.forEach((e) => e());
	}
	_writeNowSplit() {
		let { main: e, groups: t } = this._partitionProps(), n = this._writeEntry(this._storage, this._name, e, Sl);
		n === "written" && (this._rememberCurrentCookieProperties(e), this._rememberMetaIdentifierCookieValue(e)), n !== "failed" && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), Cl.forEach((e) => {
			var t;
			(t = Gc(e)) != null && t.storageGroup || this._pendingCrossTabFeatureFlagChanges.delete(e);
		})), n === "written" && this._rememberMetaIdentifierStorageSnapshot();
		for (let e of Hc) {
			let n = t[e];
			if (P(n) && !this._slotState[e]?.persisted) {
				Cl.forEach((t) => {
					Gc(t)?.storageGroup === e && this._pendingCrossTabFeatureFlagChanges.delete(t);
				});
				continue;
			}
			let r = this._writeEntry(J, this._groupEntryName(e), n, e);
			r !== "failed" && Cl.forEach((t) => {
				let n = Gc(t);
				n?.storageGroup !== e || r !== "written" && n.volatile || this._pendingCrossTabFeatureFlagChanges.delete(t);
			});
		}
	}
	_partitionProps() {
		let e = {}, t = {
			flags: {},
			surveys: {}
		};
		return W(this.props, (n, r) => {
			let i = Gc(r)?.storageGroup;
			i ? t[i][r] = n : e[r] = n;
		}), {
			main: e,
			groups: t
		};
	}
	_entryFingerprint(e, t) {
		if (t === Sl) return JSON.stringify(e) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
		let n = {};
		return W(e, (e, t) => {
			n[t] = Gc(t)?.volatile ? "__volatile__" : e;
		}), JSON.stringify(n);
	}
	_writeEntry(e, t, n, r) {
		let i = this._slotWriteState(r);
		if (r !== Sl && !i.dirty && !F(i.fingerprint)) return "skipped";
		let a, o = n;
		try {
			if (o = kl(n), a = this._entryFingerprint(o, r), a === i.fingerprint) return i.dirty = !1, "skipped";
		} catch {
			a = void 0;
		}
		return e._set(t, o, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (i.dirty = !1, r !== Sl && (i.persisted = !0), F(a) || (i.fingerprint = a), this._splitStorageEligible && (i.storageValue = J._get(t)), "written") : (this._config.debug && U.warn(`failed to persist storage entry "${t}"; will retry on next save`), "failed");
	}
	remove({ keepGroupEntries: e = !1 } = {}) {
		if (this._markAllCrossTabFeatureFlagChangesPending(), F(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this._storage._remove(this._name, !1), this._storage._remove(this._name, !0), !e && this._ownsSplitStorage) for (let e of Hc) J._remove(this._groupEntryName(e));
		e ? delete this._slotState[Sl] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._lastSeenMetaIdentifierCookieValue = void 0;
	}
	clear() {
		this.remove(), this.props = {}, this._campaign_params_url = void 0;
	}
	register_once(e, t, n) {
		if (N(e)) {
			this.syncCookieProperties(), F(t) && (t = "None"), this._expire_days = F(n) ? this._default_expiry : n;
			let r = !1;
			if (W(e, (e, n) => {
				this.props.hasOwnProperty(n) && this.props[n] !== t || (this._setProp(n, e), r = !0);
			}), r) return this.save(), !0;
		}
		return !1;
	}
	register(e, t) {
		if (N(e)) {
			this.syncCookieProperties(), this._expire_days = F(t) ? this._default_expiry : t;
			let n = !1;
			if (W(e, (t, r) => {
				e.hasOwnProperty(r) && (this.props[r] !== t || N(t) || j(t)) && (this._setProp(r, t), n = !0);
			}), n) return this.save(), !0;
		}
		return !1;
	}
	unregister(e) {
		this.syncCookieProperties();
		let t = typeof e == "string" ? [e] : e, n = !1;
		for (let e of t) e in this.props && (this._deleteProp(e), n = !0);
		n && this.save();
	}
	update_campaign_params() {
		let e = s?.URL;
		if (e === this._campaign_params_url) return;
		let t = cl(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties), n = !P(Oo(t));
		return n && this.register(t), this._campaign_params_url = e, n ? t : void 0;
	}
	update_search_keyword() {
		this.register(function() {
			let e = s?.referrer;
			return e ? ul(e) : {};
		}());
	}
	update_referrer_info() {
		this.register_once({
			$referrer: ml(),
			$referring_domain: s?.referrer && qc(s.referrer)?.host || pl
		}, void 0);
	}
	set_initial_person_info() {
		if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
		let e = hl(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
		this.register_once({ [Oi]: this._storesIdentityInCookie ? {
			r: xl(e.r),
			u: e.u ? xl(e.u) : void 0
		} : e }, void 0);
	}
	get_initial_props() {
		let e = {};
		W([Di, Ei], (t) => {
			let n = this.props[t];
			n && W(n, function(t, n) {
				e["$initial_" + fe(n)] = t;
			});
		});
		let t = this.props[Oi];
		return t && G(e, function(e, t = !1, n, r) {
			let i = gl(e, t, n, r), a = {};
			return W(i, function(e, t) {
				a[`$initial_${fe(t)}`] = e;
			}), a;
		}(t, this._config.disable_capture_url_hashes, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties)), e;
	}
	safe_merge(e) {
		return W(this.props, function(t, n) {
			n in e || (e[n] = t);
		}), e;
	}
	update_config(e, t, n) {
		let r = e.persistence !== t.persistence, i = !((e, t) => {
			if (e.length !== t.length) return !1;
			let n = [...e].sort(), r = [...t].sort();
			return n.every((e, t) => e === r[t]);
		})(e.cookie_persisted_properties || [], t.cookie_persisted_properties || []), a = r || i, o = e.cookieWinsOnConflict !== t.cookieWinsOnConflict, s = e.disable_persistence || !!n, c = !!this._disabled && !s;
		s || this._syncCookieProperties(t, c), this._config = e, !s && (r || i || o) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._lastSeenMetaIdentifierCookieValue = void 0, this._syncCookieProperties(H(H({}, e), {}, { cookie_persisted_properties: t.cookie_persisted_properties }), c));
		let l = a || o ? this._buildStorage(e) : this._storage;
		this._truncateExistingPersonInfoForCookie();
		let u = this._resolveSplitStorage(e), d = a || u !== this._splitStorage, f = !s && (d || e.cross_subdomain_cookie !== this._cross_subdomain || e.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(c);
		this._storageMigrationInProgress = d;
		try {
			if (this._default_expiry = this._expire_days = e.cookie_expiration, this.set_disabled(s), this.set_cross_subdomain(e.cross_subdomain_cookie), this.set_secure(e.secure_cookie), d) {
				let e = this.props;
				this.clear(), this._storage = l, this._splitStorage = u, this.props = e, this.save();
			} else o && (this._storage = l, s || (delete this._slotState[Sl], this._writeNow()));
		} finally {
			this._storageMigrationInProgress = !1, f && this._endCookieSyncSuppression();
		}
	}
	_truncateExistingPersonInfoForCookie() {
		let e = this.props[Oi];
		if (!this._storesIdentityInCookie || !N(e) || typeof e.r != "string") return;
		let t = xl(e.r), n = typeof e.u == "string" ? xl(e.u) : e.u;
		t === e.r && n === e.u || this._setProp(Oi, H(H({}, e), {}, {
			r: t,
			u: n
		}));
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
		let n = this.props.__timers || {};
		n[e] = t, this._setProp(ii, n), this.save();
	}
	remove_event_timer(e) {
		let t = this.props.__timers || {}, n = t[e];
		return F(n) || (delete t[e], this._setProp(ii, t), this.save()), n;
	}
	get_property(e) {
		return this.props[e];
	}
	set_property(e, t) {
		this._setProp(e, t), this.save();
	}
	_setProp(e, t, n = !0) {
		var r;
		let i = this.props[e];
		this.props[e] = t, n && (e !== "distinct_id" && e !== "$user_state" || i === t || (this._localIdentityChangePending = !0), El(e) && !Dl(i, t) && this._metaIdentifierChangePending.add(e), this._markPendingCrossTabFeatureFlagChanges(e, i, t), (r = Gc(e)) != null && r.volatile || this._markGroupDirty(e));
	}
	_deleteProp(e, t = !0) {
		delete this.props[e], t && (wl(e) && this._setCrossTabFeatureFlagChangesPending(e, !0), El(e) && this._metaIdentifierChangePending.add(e), this._markGroupDirty(e));
	}
	_markGroupDirty(e) {
		let t = Gc(e)?.storageGroup;
		t && (this._slotWriteState(t).dirty = !0);
	}
	_slotWriteState(e) {
		return this._slotState[e] || (this._slotState[e] = {});
	}
}, Ml = {
	GZipJS: "gzip-js",
	Base64: "base64"
}, Nl = {
	Activation: "events",
	Cancellation: "cancelEvents"
}, Pl = {
	Popover: "popover",
	API: "api",
	Widget: "widget",
	ExternalSurvey: "external_survey"
}, Fl = {
	SHOWN: "survey shown",
	DISMISSED: "survey dismissed",
	SENT: "survey sent",
	ABANDONED: "survey abandoned"
}, Il = {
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
}, Ll = {
	Popover: "popover",
	Inline: "inline"
};
function Rl(e) {
	let t = !0;
	return { dispose() {
		if (t) {
			t = !1;
			let n = e();
			n && M(n.then) && n.then(void 0, () => {});
		}
	} };
}
var zl = {
	SHOWN: "product tour shown",
	DISMISSED: "product tour dismissed",
	COMPLETED: "product tour completed",
	STEP_SHOWN: "product tour step shown",
	STEP_COMPLETED: "product tour step completed",
	BUTTON_CLICKED: "product tour button clicked",
	STEP_SELECTOR_FAILED: "product tour step selector failed",
	BANNER_CONTAINER_SELECTOR_FAILED: "product tour banner container selector failed",
	BANNER_ACTION_CLICKED: "product tour banner action clicked"
}, Bl = {
	TOUR_ID: "$product_tour_id",
	TOUR_NAME: "$product_tour_name",
	TOUR_ITERATION: "$product_tour_iteration",
	TOUR_RENDER_REASON: "$product_tour_render_reason",
	TOUR_STEP_ID: "$product_tour_step_id",
	TOUR_STEP_ORDER: "$product_tour_step_order",
	TOUR_STEP_TYPE: "$product_tour_step_type",
	TOUR_DISMISS_REASON: "$product_tour_dismiss_reason",
	TOUR_BUTTON_TEXT: "$product_tour_button_text",
	TOUR_BUTTON_ACTION: "$product_tour_button_action",
	TOUR_BUTTON_LINK: "$product_tour_button_link",
	TOUR_BUTTON_TOUR_ID: "$product_tour_button_tour_id",
	TOUR_STEPS_COUNT: "$product_tour_steps_count",
	TOUR_STEP_SELECTOR: "$product_tour_step_selector",
	TOUR_STEP_SELECTOR_FOUND: "$product_tour_step_selector_found",
	TOUR_STEP_ELEMENT_TAG: "$product_tour_step_element_tag",
	TOUR_STEP_ELEMENT_ID: "$product_tour_step_element_id",
	TOUR_STEP_ELEMENT_CLASSES: "$product_tour_step_element_classes",
	TOUR_STEP_ELEMENT_TEXT: "$product_tour_step_element_text",
	TOUR_ERROR: "$product_tour_error",
	TOUR_MATCHES_COUNT: "$product_tour_matches_count",
	TOUR_FAILURE_PHASE: "$product_tour_failure_phase",
	TOUR_WAITED_FOR_ELEMENT: "$product_tour_waited_for_element",
	TOUR_WAIT_DURATION_MS: "$product_tour_wait_duration_ms",
	TOUR_BANNER_SELECTOR: "$product_tour_banner_selector",
	TOUR_LINKED_SURVEY_ID: "$product_tour_linked_survey_id",
	USE_MANUAL_SELECTOR: "$use_manual_selector",
	INFERENCE_DATA_PRESENT: "$inference_data_present",
	TOUR_LAST_SEEN_DATE: "$product_tour_last_seen_date",
	TOUR_TYPE: "$product_tour_type"
}, Vl = wo("[RateLimiter]"), Hl = class {
	constructor(e) {
		this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = (e) => {
			let t = e.text;
			if (t && t.length) try {
				(JSON.parse(t).quota_limited || []).forEach((e) => {
					Vl.info(`${e || "events"} is quota limited.`), this.serverLimits[e] = (/* @__PURE__ */ new Date()).getTime() + 6e4;
				});
			} catch (e) {
				Vl.warn(`could not rate limit - continuing. Error: "${e?.message}"`, { text: t });
				return;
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
	clientRateLimitContext(e = !1) {
		var t;
		let n = this._refilledBucket(), r = 1 > n.tokens;
		if (r || e || (n.tokens = Math.max(0, n.tokens - 1)), r && !e) {
			let e = (z(n.dropped) ? n.dropped : 0) + 1;
			n.dropped = e, !this.lastEventRateLimited && this._captureWarning(e) && (n.dropped = 0);
		}
		return this.lastEventRateLimited = r, (t = this.instance.persistence) == null || t.set_property("$capture_rate_limit", n), {
			isRateLimited: r,
			remainingTokens: n.tokens
		};
	}
	_refilledBucket() {
		let { captureEventsBurstLimit: e, captureEventsPerSecond: t } = this, n = (/* @__PURE__ */ new Date()).getTime(), r = this.instance.persistence?.get_property(Ti), i = r ? H({}, r) : {
			tokens: e,
			last: n
		};
		return i.tokens += Math.max(0, n - i.last) / 1e3 * t, i.last = Math.max(i.last, n), i.tokens > e && (i.tokens = e), i;
	}
	_isPropertyAllowed(e) {
		let t = this.instance.config.property_denylist;
		return !j(t) || !t.includes(e);
	}
	_triggeringPage() {
		if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && c?.pathname) return `${c.origin ?? ""}${c.pathname}`;
	}
	_captureWarning(e) {
		var t;
		let { captureEventsBurstLimit: n, captureEventsPerSecond: r } = this, i = this._triggeringPage(), a = this._isPropertyAllowed("$session_id") ? (t = this.instance).get_session_id?.call(t) : void 0, o = [
			`${e} event(s) dropped since the last warning`,
			i ? `triggered on ${i}` : void 0,
			a ? `session ${a}` : void 0
		].filter(Boolean).join(", ");
		return !!this.instance.capture("$$client_ingestion_warning", { $$client_ingestion_warning_message: `posthog-js client rate limited: ${o}. Config is set to ${r} events per second and ${n} events burst limit.` }, { skip_client_rate_limiting: !0 });
	}
	isServerRateLimited(e) {
		let t = this.serverLimits[e || "events"] || !1;
		return !1 !== t && (/* @__PURE__ */ new Date()).getTime() < t;
	}
}, Ul = wo("[RemoteConfig]"), Wl = class {
	constructor(e) {
		this._instance = e;
	}
	get remoteConfig() {
		var e;
		return (e = h._POSTHOG_REMOTE_CONFIG) == null || (e = e[this._instance.config.token]) == null ? void 0 : e.config;
	}
	_loadRemoteConfigJs(e) {
		let t = g(this._instance);
		t ? t(this._instance, "remote-config", () => e(this.remoteConfig)) : e();
	}
	_loadRemoteConfigJSON(e) {
		let t = this._instance.__pending_remote_config_callbacks;
		if (t) return void t.push(e);
		let n = [e];
		this._instance.__pending_remote_config_callbacks = n;
		try {
			this._instance._send_request({
				method: "GET",
				url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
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
	load() {
		try {
			if (this.remoteConfig) return Ul.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
			if (this._instance._shouldDisableFlags()) return void Ul.warn("Remote config is disabled. Falling back to local config.");
			if (!this._instance.config.opt_in_site_apps) return void this._loadRemoteConfigJSON((e) => {
				this._onRemoteConfig(e.json, e);
			});
			this._loadRemoteConfigJs((e) => {
				if (!e) return Ul.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((e) => {
					this._onRemoteConfig(e.json, e);
				});
				this._onRemoteConfig(e);
			});
		} catch (e) {
			Ul.error("Error loading remote config", e), this._onRemoteConfig();
		}
	}
	_onRemoteConfig(e, t) {
		!e && t && (t.statusCode === 0 ? t.error || Ul.warn("Failed to fetch remote config from PostHog.") : Ul.error("Failed to fetch remote config from PostHog."));
		try {
			this._instance._onRemoteConfig(e ? {
				ok: !0,
				config: e
			} : { ok: !1 });
		} catch (e) {
			Ul.error("Error applying remote config", e);
		}
		if (!1 !== e?.hasFeatureFlags && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
			var n;
			(n = this._instance.featureFlags) == null || n.ensureFlagsLoaded();
		} catch (e) {
			Ul.error("Error loading feature flags", e);
		}
	}
}, Gl = Uint8Array, Kl = Uint16Array, ql = Uint32Array, Jl = new Gl([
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
]), Yl = new Gl([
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
]), Xl = new Gl([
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
]), Zl = function(e, t) {
	for (var n = new Kl(31), r = 0; 31 > r; ++r) n[r] = t += 1 << e[r - 1];
	var i = new ql(n[30]);
	for (r = 1; 30 > r; ++r) for (var a = n[r]; n[r + 1] > a; ++a) i[a] = a - n[r] << 5 | r;
	return [n, i];
}, Ql = Zl(Jl, 2), $l = Ql[1];
Ql[0][28] = 258, $l[258] = 28;
for (var eu = Zl(Yl, 0)[1], tu = new Kl(32768), X = 0; 32768 > X; ++X) {
	var nu = (43690 & X) >>> 1 | (21845 & X) << 1;
	tu[X] = ((65280 & (nu = (61680 & (nu = (52428 & nu) >>> 2 | (13107 & nu) << 2)) >>> 4 | (3855 & nu) << 4)) >>> 8 | (255 & nu) << 8) >>> 1;
}
var ru = function(e, t, n) {
	for (var r = e.length, i = 0, a = new Kl(t); r > i; ++i) ++a[e[i] - 1];
	var o, s = new Kl(t);
	for (i = 0; t > i; ++i) s[i] = s[i - 1] + a[i - 1] << 1;
	if (n) {
		o = new Kl(1 << t);
		var c = 15 - t;
		for (i = 0; r > i; ++i) if (e[i]) for (var l = i << 4 | e[i], u = t - e[i], d = s[e[i] - 1]++ << u, f = d | (1 << u) - 1; f >= d; ++d) o[tu[d] >>> c] = l;
	} else for (o = new Kl(r), i = 0; r > i; ++i) o[i] = tu[s[e[i] - 1]++] >>> 15 - e[i];
	return o;
}, iu = new Gl(288);
for (X = 0; 144 > X; ++X) iu[X] = 8;
for (X = 144; 256 > X; ++X) iu[X] = 9;
for (X = 256; 280 > X; ++X) iu[X] = 7;
for (X = 280; 288 > X; ++X) iu[X] = 8;
var au = new Gl(32);
for (X = 0; 32 > X; ++X) au[X] = 5;
var ou = ru(iu, 9, 0), su = ru(au, 5, 0), cu = function(e) {
	return (e / 8 | 0) + (7 & e && 1);
}, lu = function(e, t, n) {
	(t == null || 0 > t) && (t = 0), (n == null || n > e.length) && (n = e.length);
	var r = new (e instanceof Kl ? Kl : e instanceof ql ? ql : Gl)(n - t);
	return r.set(e.subarray(t, n)), r;
}, uu = function(e, t, n) {
	var r = t / 8 | 0;
	e[r] |= n <<= 7 & t, e[r + 1] |= n >>> 8;
}, du = function(e, t, n) {
	var r = t / 8 | 0;
	e[r] |= n <<= 7 & t, e[r + 1] |= n >>> 8, e[r + 2] |= n >>> 16;
}, fu = function(e, t) {
	for (var n = [], r = 0; e.length > r; ++r) e[r] && n.push({
		s: r,
		f: e[r]
	});
	var i = n.length, a = n.slice();
	if (!i) return [new Gl(0), 0];
	if (i == 1) {
		var o = new Gl(n[0].s + 1);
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
	var p = new Kl(f + 1), m = pu(n[u - 1], p, 0);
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
	return [new Gl(p), m];
}, pu = function(e, t, n) {
	return e.s == -1 ? Math.max(pu(e.l, t, n + 1), pu(e.r, t, n + 1)) : t[e.s] = n;
}, mu = function(e) {
	for (var t = e.length; t && !e[--t];);
	for (var n = new Kl(++t), r = 0, i = e[0], a = 1, o = function(e) {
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
}, hu = function(e, t) {
	for (var n = 0, r = 0; t.length > r; ++r) n += e[r] * t[r];
	return n;
}, gu = function(e, t, n) {
	var r = n.length, i = cu(t + 2);
	e[i] = 255 & r, e[i + 1] = r >>> 8, e[i + 2] = 255 ^ e[i], e[i + 3] = 255 ^ e[i + 1];
	for (var a = 0; r > a; ++a) e[i + a + 4] = n[a];
	return 8 * (i + 4 + r);
}, _u = function(e, t, n, r, i, a, o, s, c, l, u) {
	uu(t, u++, n), ++i[256];
	for (var d = fu(i, 15), f = d[0], p = d[1], m = fu(a, 15), h = m[0], g = m[1], _ = mu(f), v = _[0], y = _[1], b = mu(h), x = b[0], S = b[1], C = new Kl(19), w = 0; v.length > w; ++w) C[31 & v[w]]++;
	for (w = 0; x.length > w; ++w) C[31 & x[w]]++;
	for (var T = fu(C, 7), E = T[0], ee = T[1], D = 19; D > 4 && !E[Xl[D - 1]]; --D);
	var O, k, te, ne, re = l + 5 << 3, ie = hu(i, iu) + hu(a, au) + o, ae = hu(i, f) + hu(a, h) + o + 14 + 3 * D + hu(C, E) + (2 * C[16] + 3 * C[17] + 7 * C[18]);
	if (ie >= re && ae >= re) return gu(t, u, e.subarray(c, c + l));
	if (uu(t, u, 1 + (ie > ae)), u += 2, ie > ae) {
		O = ru(f, p, 0), k = f, te = ru(h, g, 0), ne = h;
		var oe = ru(E, ee, 0);
		for (uu(t, u, y - 257), uu(t, u + 5, S - 1), uu(t, u + 10, D - 4), u += 14, w = 0; D > w; ++w) uu(t, u + 3 * w, E[Xl[w]]);
		u += 3 * D;
		for (var se = [v, x], ce = 0; 2 > ce; ++ce) {
			var le = se[ce];
			for (w = 0; le.length > w; ++w) uu(t, u, oe[ue = 31 & le[w]]), u += E[ue], ue > 15 && (uu(t, u, le[w] >>> 5 & 127), u += le[w] >>> 12);
		}
	} else O = ou, k = iu, te = su, ne = au;
	for (w = 0; s > w; ++w) if (r[w] > 255) {
		var ue;
		du(t, u, O[257 + (ue = r[w] >>> 18 & 31)]), u += k[ue + 257], ue > 7 && (uu(t, u, r[w] >>> 23 & 31), u += Jl[ue]);
		var A = 31 & r[w];
		du(t, u, te[A]), u += ne[A], A > 3 && (du(t, u, r[w] >>> 5 & 8191), u += Yl[A]);
	} else du(t, u, O[r[w]]), u += k[r[w]];
	return du(t, u, O[256]), u + k[256];
}, vu = new ql([
	65540,
	131080,
	131088,
	131104,
	262176,
	1048704,
	1048832,
	2114560,
	2117632
]), yu = new Gl(0), bu = function() {
	for (var e = new ql(256), t = 0; 256 > t; ++t) {
		for (var n = t, r = 9; --r;) n = (1 & n && 0xedb88320) ^ n >>> 1;
		e[t] = n;
	}
	return e;
}(), xu = function(e, t, n) {
	for (; n; ++t) e[t] = n, n >>>= 8;
};
function Su(e, t) {
	t === void 0 && (t = {});
	var n = function() {
		var e = 0xffffffff;
		return {
			p(t) {
				for (var n = e, r = 0; t.length > r; ++r) n = bu[255 & n ^ t[r]] ^ n >>> 8;
				e = n;
			},
			d() {
				return 0xffffffff ^ e;
			}
		};
	}(), r = e.length;
	n.p(e);
	var i, a, o, s, c, l, u = (s = 10 + ((i = t).filename && i.filename.length + 1 || 0), c = 8, function(e, t, n, r, i, a) {
		var o = e.length, s = new Gl(r + o + 5 * (1 + Math.floor(o / 7e3)) + i), c = s.subarray(r, s.length - i), l = 0;
		if (!t || 8 > o) for (var u = 0; o >= u; u += 65535) {
			var d = u + 65535;
			o > d ? l = gu(c, l, e.subarray(u, d)) : (c[u] = a, l = gu(c, l, e.subarray(u, o)));
		}
		else {
			for (var f = vu[t - 1], p = f >>> 13, m = 8191 & f, h = (1 << n) - 1, g = new Kl(32768), _ = new Kl(h + 1), v = Math.ceil(n / 3), y = 2 * v, b = function(t) {
				return (e[t] ^ e[t + 1] << v ^ e[t + 2] << y) & h;
			}, x = new ql(25e3), S = new Kl(288), C = new Kl(32), w = 0, T = 0, E = (u = 0, 0), ee = 0, D = 0; o > u; ++u) {
				var O = b(u), k = 32767 & u, te = _[O];
				if (g[k] = te, _[O] = k, u >= ee) {
					var ne = o - u;
					if ((w > 7e3 || E > 24576) && ne > 423) {
						l = _u(e, c, 0, x, S, C, T, E, D, u - D, l), E = w = T = 0, D = u;
						for (var re = 0; 286 > re; ++re) S[re] = 0;
						for (re = 0; 30 > re; ++re) C[re] = 0;
					}
					var ie = 2, ae = 0, oe = m, se = k - te & 32767;
					if (ne > 2 && O == b(u - se)) for (var ce = Math.min(p, ne) - 1, le = Math.min(32767, u), ue = Math.min(258, ne); le >= se && --oe && k != te;) {
						if (e[u + ie] == e[u + ie - se]) {
							for (var A = 0; ue > A && e[u + A] == e[u + A - se]; ++A);
							if (A > ie) {
								if (ie = A, ae = se, A > ce) break;
								var de = Math.min(se, A - 2), fe = 0;
								for (re = 0; de > re; ++re) {
									var pe = u - se + re + 32768 & 32767, me = pe - g[pe] + 32768 & 32767;
									me > fe && (fe = me, te = pe);
								}
							}
						}
						se += (k = te) - (te = g[k]) + 32768 & 32767;
					}
					if (ae) {
						x[E++] = 268435456 | $l[ie] << 18 | eu[ae];
						var he = 31 & $l[ie], ge = 31 & eu[ae];
						T += Jl[he] + Yl[ge], ++S[257 + he], ++C[ge], ee = u + ie, ++w;
					} else x[E++] = e[u], ++S[e[u]];
				}
			}
			l = _u(e, c, a, x, S, C, T, E, D, u - D, l), a || (l = gu(c, l, yu));
		}
		return lu(s, 0, r + cu(l) + i);
	}(a = e, (o = t).level == null ? 6 : o.level, o.mem == null ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(a.length)))) : 12 + o.mem, s, c, !l)), d = u.length;
	return function(e, t) {
		var n = t.filename;
		if (e[0] = 31, e[1] = 139, e[2] = 8, e[8] = 2 > t.level ? 4 : t.level == 9 ? 2 : 0, e[9] = 3, t.mtime != 0 && xu(e, 4, Math.floor(new Date(t.mtime || Date.now()) / 1e3)), n) {
			e[3] = 8;
			for (var r = 0; n.length >= r; ++r) e[r + 10] = n.charCodeAt(r);
		}
	}(u, t), xu(u, d - 8, n.d()), xu(u, d - 4, r), u;
}
var Cu = !!u || !!l, wu = /* @__PURE__ */ new WeakMap(), Tu = "text/plain", Eu = 0, Du = !1, Ou = (e, t) => {
	let [n, r] = e.split("#"), [i, a] = n.split("?");
	if (!a) return e;
	let o = a.split("&").filter((e) => e.split("=")[0] !== t).join("&");
	return `${i}${o ? `?${o}` : ""}${r ? `#${r}` : ""}`;
}, ku = (e, t, n = !0) => {
	let r = e.indexOf("#"), i = r === -1 ? "" : e.slice(r), a = r === -1 ? e : e.slice(0, r), o = a.indexOf("?"), s = o === -1 ? a : a.slice(0, o), c = o === -1 ? "" : a.slice(o + 1), l = H({}, t), u = c.split("&").filter((e) => e !== "").map((e) => {
		let t = e.indexOf("="), r = t === -1 ? e : e.slice(0, t), i = n ? l[r] : void 0;
		return delete l[r], R(i) ? e : `${r}=${i}`;
	}), d = function(e, t = "&") {
		let n, r, i = [];
		return W(e, function(e, t) {
			F(e) || F(t) || t === "undefined" || (n = encodeURIComponent(((e) => e instanceof File)(e) ? e.name : e.toString()), r = encodeURIComponent(t), i[i.length] = r + "=" + n);
		}), i.join(t);
	}(l);
	return d && u.push(d), `${u.length > 0 ? `${s}?${u.join("&")}` : s}${i}`;
}, Au = (e) => {
	if (e._encodedBody) return e._encodedBody;
	let { data: t, compression: n } = e;
	if (!t) return;
	if (n === Ml.GZipJS) {
		let e = Su(function(e) {
			var t = e.length;
			if (typeof TextEncoder < "u") return new TextEncoder().encode(e);
			for (var n = new Gl(e.length + (e.length >>> 1)), r = 0, i = function(e) {
				n[r++] = e;
			}, a = 0; t > a; ++a) {
				if (r + 5 > n.length) {
					var o = new Gl(r + 8 + (t - a << 1));
					o.set(n), n = o;
				}
				var s = e.charCodeAt(a);
				128 > s ? i(s) : 2048 > s ? (i(192 | s >>> 6), i(128 | 63 & s)) : s > 55295 && 57344 > s ? (i(240 | (s = 65536 + (0xffc00 & s) | 1023 & e.charCodeAt(++a)) >>> 18), i(128 | s >>> 12 & 63), i(128 | s >>> 6 & 63), i(128 | 63 & s)) : (i(224 | s >>> 12), i(128 | s >>> 6 & 63), i(128 | 63 & s));
			}
			return lu(n, 0, r);
		}(nl(t)), { mtime: 0 });
		return {
			contentType: Tu,
			body: e.buffer.slice(e.byteOffset, e.byteOffset + e.byteLength),
			estimatedSize: e.byteLength
		};
	}
	if (n === Ml.Base64) {
		let n = function(e) {
			return e && btoa(encodeURIComponent(e).replace(/%([0-9A-F]{2})/g, (e, t) => String.fromCharCode(parseInt(t, 16))));
		}(nl(t)), r = e.transport === "sendBeacon", i = r ? n : ((e) => "data=" + encodeURIComponent(typeof e == "string" ? e : nl(e)))(n);
		return {
			contentType: r ? Tu : "application/x-www-form-urlencoded",
			body: i,
			estimatedSize: new Blob([i]).size
		};
	}
	let r = nl(t);
	return {
		contentType: "application/json",
		body: r,
		estimatedSize: new Blob([r]).size
	};
}, ju = (e) => {
	let t = () => e.transport === "sendBeacon" ? {
		url: ku(e.url, { compression: Ml.Base64 }),
		encodedBody: Au(H(H({}, e), {}, {
			compression: Ml.Base64,
			_encodedBody: void 0
		}))
	} : {
		url: Ou(e.url, "compression"),
		encodedBody: Au(H(H({}, e), {}, {
			compression: void 0,
			_encodedBody: void 0
		}))
	}, n;
	try {
		n = Au(e);
	} catch (n) {
		if (Xi(e.compression, rl(e.url, "compression"))) return U.error("Failed to gzip request body, sending uncompressed payload", n), t();
		throw n;
	}
	return n && Xi(e.compression, rl(e.url, "compression")) && !((r = n.body) instanceof ArrayBuffer ? Yi(new Uint8Array(r)) : ArrayBuffer.isView(r) && Yi(new Uint8Array(r.buffer, r.byteOffset, r.byteLength))) ? (Du = !0, t()) : {
		url: e.url,
		encodedBody: n
	};
	var r;
}, Mu = (e) => {
	try {
		return ju(e);
	} catch (n) {
		var t;
		U.error(n), (t = e.callback) == null || t.call(e, {
			statusCode: 0,
			error: n
		});
		return;
	}
}, Nu = function() {
	var e = B(function* (e) {
		let t = yield function(e) {
			return ra.apply(this, arguments);
		}(nl(e.data), r.DEBUG, { rethrow: !0 });
		if (!t) return e;
		let n = yield t.arrayBuffer();
		return H(H({}, e), {}, { _encodedBody: {
			contentType: Tu,
			body: n,
			estimatedSize: n.byteLength
		} });
	});
	return function(t) {
		return e.apply(this, arguments);
	};
}(), Pu = (e) => Kt("AbortError", "PostHog request timed out" + (e ? ` after ${e}ms` : "")), Fu = /Failed to fetch|NetworkError|Load failed/i, Iu = (e) => e?.name === "TypeError" && Fu.test(e?.message || ""), Lu = (e) => {
	try {
		let t = function(e, t = Date.now(), n = 3e5) {
			if (typeof e != "string" || !e) return;
			let r = e.trim(), i = /^\d+\s*,/.test(r) ? r.slice(0, r.indexOf(",")).trim() : r;
			if (/^\d+$/.test(i)) {
				let e = 1e3 * Math.min(Number(i), n / 1e3);
				return e > 0 ? e : void 0;
			}
			if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(i)) return;
			let a = /^\w{3} \w{3} /.test(i) ? i + " GMT" : i, o = Date.parse(a) - t;
			return Number.isFinite(o) && o > 0 ? Math.min(o, n) : void 0;
		}(e());
		return F(t) ? void 0 : Math.min(t, 3e4);
	} catch {
		return;
	}
}, Ru = (e) => {
	var t;
	let n = Mu(e);
	if (!n) return;
	let r = new u();
	wu.set(r, !0);
	let { url: i, encodedBody: a } = n;
	r.open(e.method || "GET", i, !0);
	let { contentType: o, body: s } = a ?? {};
	W(e.headers, function(e, t) {
		r.setRequestHeader(t, e);
	}), o && r.setRequestHeader("Content-Type", o), e.timeout && (r.timeout = e.timeout);
	let c = !1;
	r.ontimeout = () => {
		c = !0;
	}, r.onloadend = () => {
		var t;
		if (c) {
			var n;
			let t = Pu(e.timeout);
			U.warn(t), (n = e.callback) == null || n.call(e, {
				statusCode: 0,
				error: t
			});
			return;
		}
		let i = {
			statusCode: r.status,
			text: r.responseText
		};
		if (r.status === 200) try {
			i.json = JSON.parse(r.responseText);
		} catch {}
		(t = e.callback) == null || t.call(e, i, Lu(() => r.getResponseHeader("Retry-After")));
	}, (t = e.onSend) == null || t.call(e, i), r.send(s);
}, zu = (e) => {
	let t = Mu(e);
	if (!t) return;
	let { url: n, encodedBody: r } = t, { contentType: i, body: a, estimatedSize: o } = r ?? {}, s = new Headers();
	W(e.headers, function(e, t) {
		s.append(t, e);
	}), i && s.append("Content-Type", i);
	let c = null, u = !1;
	if (d) {
		let t = new d();
		c = {
			signal: t.signal,
			timeout: setTimeout(() => {
				u = !0;
				try {
					t.abort(Pu(e.timeout));
				} catch (e) {
					p(e);
				}
			}, e.timeout)
		};
	}
	let f = !1, p = (t) => {
		var n;
		f || (f = !0, u && t?.name === "AbortError" || Iu(t) ? U.warn(t) : U.error(t), (n = e.callback) == null || n.call(e, {
			statusCode: 0,
			error: t
		}));
	}, m = 0, h = () => {
		Eu -= m, m = 0, c && clearTimeout(c.timeout);
	};
	try {
		var g;
		let t = H({
			method: e?.method || "GET",
			headers: s,
			referrerPolicy: "strict-origin",
			body: a,
			signal: c?.signal
		}, e.fetchOptions);
		(g = e.onSend) == null || g.call(e, n);
		let r = o ?? (F(a) ? 0 : void 0);
		t.keepalive = t.method === "POST" && !e._keepaliveDisabled && !1 !== t.keepalive && t.body === a && !F(r) && r >= 0 && 52428.8 > Eu + r, t.keepalive && (m = r, Eu += m), l(n, t).then((t) => t.text().then((n) => {
			var r;
			if (f) return;
			let i = {
				statusCode: t.status,
				text: n
			};
			if (t.status === 200) try {
				i.json = JSON.parse(n);
			} catch (e) {
				U.error(e);
			}
			f = !0, h(), (r = e.callback) == null || r.call(e, i, Lu(() => t.headers.get("Retry-After")));
		})).catch((e) => {
			h(), p(e);
		}).finally(h);
	} catch (e) {
		h(), p(e);
	}
}, Bu = (e) => {
	try {
		let { url: t, encodedBody: n } = ju(e), { contentType: r, body: i, estimatedSize: a } = n ?? {};
		if (!i) return;
		let s = i instanceof Blob ? i : new Blob([i], { type: r });
		if (o.sendBeacon(t, s)) return;
		let c = j(e.data) ? e.data : e.data?.batch;
		if (j(c) && c.length > 1 && (a ?? 0) > 16384) {
			let t = Math.ceil(c.length / 2), n = (t) => j(e.data) ? t : H(H({}, e.data), {}, { batch: t });
			Bu(H(H({}, e), {}, { data: n(c.slice(0, t)) })), Bu(H(H({}, e), {}, { data: n(c.slice(t)) }));
			return;
		}
		U.warn(`Beacon of ~${a ?? 0} bytes was rejected by the browser, falling back to ${l ? "fetch" : "XHR"}`), l ? zu(H(H({}, e), {}, { _keepaliveDisabled: !0 })) : Ru(e);
	} catch (e) {
		U.warn("Beacon send failed", e);
	}
}, Vu = (e, t, n, r) => {
	let i = r === "query" ? t === "POST" ? "sent_at" : "_" : void 0;
	return ku(n === Ml.GZipJS ? Ou(e, "compression") : e, H(H({}, i ? { [i]: Date.now().toString() } : {}), n === Ml.GZipJS ? {} : { compression: n }));
}, Hu = (() => {
	let e = [];
	return l && e.push({
		transport: "fetch",
		method: zu
	}), u && e.push({
		transport: "XHR",
		method: Ru
	}), o != null && o.sendBeacon && e.push({
		transport: "sendBeacon",
		method: Bu
	}), e;
})(), Uu = !Cu && p?.indexOf("MSIE") === -1 && p?.indexOf("Mozilla") === -1;
function Wu(e, t, n) {
	var r, i, a;
	n && (t = H(H({}, t), {}, { callback: (e) => n(e) })), e.__loaded ? Uu ? e.__request_queue.push(t) : e.rateLimiter.isServerRateLimited(t.batchKey) ? t.fireCallbackOnDrop && ((i = t.callback) == null || i.call(t, { statusCode: 429 })) : (t.transport = t.transport || e.config.api_transport, t.headers = H(H({}, e.config.request_headers), t.headers), t.compression = t.compression === "best-available" ? e.compression ?? t.compressionFallback : t.compression, (F(e.config.disable_beacon) ? e.config.__preview_disable_beacon : e.config.disable_beacon) && (t.disableTransport = ["sendBeacon"]), t.fetchOptions = t.fetchOptions || e.config.fetch_options, (r = t.onDispatch) == null || r.call(t), ((e, t) => {
		let n = H(H({}, e), {}, { callback: t ?? ((t) => e.callback?.call(e, t)) });
		n.timeout = n.timeout || 6e4;
		let r = n.transport ?? "fetch";
		r === "sendBeacon" && F(n.compression) && n.data && (n.compression = Ml.Base64), n.method === "POST" && n.data && (n.timestampMode === "capture-body" ? n.data = ((e) => {
			var t;
			let n = (j(e) ? e : [e]).map((e) => H(H({}, e), e.timestamp instanceof Date && !isNaN(e.timestamp.getTime()) ? { timestamp: e.timestamp.toISOString() } : {})), r = n[0];
			return {
				api_key: (r == null || (t = r.properties) == null ? void 0 : t.token) ?? r?.token,
				batch: n,
				sent_at: (/* @__PURE__ */ new Date()).toISOString()
			};
		})(n.data) : n.timestampMode === "body" && (n.data = ((e, t = (/* @__PURE__ */ new Date()).toISOString()) => j(e) ? e.map((e) => H(H({}, e), {}, { sent_at: t })) : H(H({}, e), {}, { sent_at: t }))(n.data))), n.url = Vu(n.url, n.method, n.compression, n.timestampMode);
		let i = Hu.filter((e) => !n.disableTransport || !e.transport || !n.disableTransport.includes(e.transport)), a = function(e, t) {
			for (let n = 0; e.length > n; n++) if (t(e[n])) return e[n];
		}(i, (e) => e.transport === r)?.method ?? i[0].method;
		if (!a) throw Error("No available transport method");
		let o = (e) => {
			try {
				a(e);
			} catch (e) {
				var t;
				Iu(e) ? U.warn(e) : U.error(e), (t = n.callback) == null || t.call(n, {
					statusCode: 0,
					error: e
				});
			}
		};
		r !== "sendBeacon" && !n.preferSyncCompression && n.data && n.compression === Ml.GZipJS && f && typeof Promise < "u" && !Du ? Nu(n).then((e) => {
			o(e);
		}).catch((t) => {
			if (Zi(t)) return Du = !0, void o(H(H({}, n), {}, {
				compression: void 0,
				url: Vu(e.url, e.method, void 0, e.timestampMode)
			}));
			((e) => {
				if (!e || typeof e != "object") return !1;
				let t = "name" in e ? String(e.name) : "";
				return Zi(e) || t === Ji;
			})(t) && (Du = !0), o(n);
		}) : o(n);
	})(t, (r, i) => {
		var a, o, s;
		e.rateLimiter.checkForLimiting(r), 400 > r.statusCode || (a = (o = e.config).on_request_error) == null || a.call(o, r), n ? n(r, i) : (s = t.callback) == null || s.call(t, r);
	})) : t.fireCallbackOnDrop && ((a = t.callback) == null || a.call(t, { statusCode: 0 }));
}
var Gu = class {
	constructor(e, t) {
		this._isPaused = !0, this._queue = [], this._flushTimeoutMs = Pe(t?.flush_interval_ms || 3e3, 250, 5e3, U.createLogger("flush interval"), 3e3), this._sendRequest = e;
	}
	enqueue(e) {
		this._queue.push(e), this._flushTimeout || this._setFlushTimeout();
	}
	unload() {
		this._clearFlushTimeout();
		let e = this._queue.length > 0 ? this._formatQueue() : {}, t = Object.values(e);
		[...t.filter((e) => e.url.indexOf("/e") === 0), ...t.filter((e) => e.url.indexOf("/e") !== 0)].map((e) => {
			this._sendRequestSafely(H(H({}, e), {}, { callback: void 0 }), "sendBeacon");
		});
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
			let e = this._formatQueue();
			for (let t in e) this._sendRequestSafely(e[t]);
		}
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
		let e = {}, t = {};
		W(this._queue, (n) => {
			var r;
			let i = n, a = ((i ? i.batchKey : null) || i.url) + (i.batchGroup ? `:${i.batchGroup}` : "");
			F(e[a]) && (e[a] = H(H({}, i), {}, {
				data: [],
				callback: void 0,
				fireCallbackOnDrop: void 0
			}), t[a] = []), (r = e[a].data) == null || r.push(i.data), i.callback && t[a].push(i.callback);
		});
		for (let n in t) {
			let r = t[n];
			r.length && (e[n].callback = (e) => {
				for (let t of r) t(e);
			});
		}
		return this._queue = [], e;
	}
}, Ku = ["retriesPerformedSoFar"], qu = class {
	constructor(e) {
		this._instance = e, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume();
	}
	resume() {
		if (!F(i) && "onLine" in i.navigator) {
			if (this._areWeOnline = i.navigator.onLine, this._onlineListener) return;
			this._onlineListener = () => {
				this._areWeOnline = !0, this._flush();
			}, this._offlineListener = () => {
				this._areWeOnline = !1;
			}, K(i, "online", this._onlineListener), K(i, "offline", this._offlineListener);
		}
	}
	get length() {
		return this._queue.length;
	}
	retriableRequest(e, t) {
		let { retriesPerformedSoFar: n } = e, r = ia(e, Ku);
		ve(n) && (r.url = ku(r.url, { retry_count: n })), Wu(this._instance, t ? H(H({}, r), {}, { transport: t }) : r, (e, t) => {
			var i;
			if (e.statusCode !== 200 && (400 > e.statusCode || e.statusCode >= 500)) {
				if ((e.statusCode === 0 ? 3 : 10) > (n ?? 0)) return void this._enqueue(H({ retriesPerformedSoFar: n }, r), t);
				e.statusCode === 0 && U.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${n ?? 0} retries.`);
			}
			(i = r.callback) == null || i.call(r, e);
		});
	}
	_enqueue(e, t) {
		let n = e.retriesPerformedSoFar || 0;
		e.retriesPerformedSoFar = n + 1;
		let r = Math.max(function(e) {
			let t = 3e3 * 2 ** e, n = t / 2, r = Math.min(18e5, t), i = (Math.random() - .5) * (r - n);
			return Math.ceil(r + i);
		}(n), t ?? 0), i = Date.now() + r;
		this._queue.push({
			retryAt: i,
			requestOptions: e
		});
		let a = `Enqueued failed request for retry in ${r}`;
		navigator.onLine || (a += " (Browser is offline)"), U.warn(a), this._isPolling || (this._isPolling = !0, this._poll());
	}
	_poll() {
		if (this._poller && clearTimeout(this._poller), this._queue.length === 0) return this._isPolling = !1, void (this._poller = void 0);
		this._poller = setTimeout(() => {
			this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll();
		}, this._pollIntervalMs);
	}
	_flush() {
		let e = Date.now(), t = [], n = this._queue.filter((n) => e > n.retryAt || (t.push(n), !1));
		if (this._queue = t, n.length > 0) for (let { requestOptions: e } of n) this.retriableRequest(e);
	}
	unload() {
		this._poller &&= (clearTimeout(this._poller), void 0), this._isPolling = !1, F(i) || (this._onlineListener &&= (i.removeEventListener("online", this._onlineListener), void 0), this._offlineListener &&= (i.removeEventListener("offline", this._offlineListener), void 0));
		for (let { requestOptions: e } of this._queue) try {
			this._instance._send_request(H(H({}, e), {}, {
				callback: j(e.data) ? void 0 : e.callback,
				transport: "sendBeacon"
			}));
		} catch (e) {
			U.error(e);
		}
		this._queue = [];
	}
}, Ju = class {
	constructor(e) {
		this._instance = e, this._updateScrollData = () => {
			this._context ||= {};
			let e = this.scrollElement(), t = this.scrollY(), n = e ? Math.max(0, e.scrollHeight - e.clientHeight) : 0, r = t + (e?.clientHeight || 0), i = e?.scrollHeight || 0;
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
		let e = this._context;
		return this._context = void 0, setTimeout(this._updateScrollData, 0), e;
	}
	startMeasuringScrollPosition() {
		K(i, "scroll", this._updateScrollData, { capture: !0 }), K(i, "scrollend", this._updateScrollData, { capture: !0 }), K(i, "resize", this._updateScrollData);
	}
	scrollElement() {
		if (this._scrollRoot) {
			let t = j(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
			for (let n of t) {
				var e;
				let t = i == null || (e = i.document) == null ? void 0 : e.querySelector(n);
				if (t) return t;
			}
		} else {
			var t;
			return i == null || (t = i.document) == null ? void 0 : t.documentElement;
		}
	}
	_scrollPosition(e) {
		var t, n;
		let r = e === "y" ? "scrollTop" : "scrollLeft";
		if (this._scrollRoot) {
			let e = this.scrollElement();
			return e && e[r] || 0;
		}
		return i ? e === "y" ? i.scrollY || i.pageYOffset || ((t = i.document) == null || (t = t.documentElement) == null ? void 0 : t.scrollTop) || 0 : i.scrollX || i.pageXOffset || ((n = i.document) == null || (n = n.documentElement) == null ? void 0 : n.scrollLeft) || 0 : 0;
	}
	scrollY() {
		return this._scrollPosition("y");
	}
	scrollX() {
		return this._scrollPosition("x");
	}
}, Yu = (e) => hl(e?.config.mask_personal_data_properties, e?.config.custom_personal_data_properties, e?.config.disable_capture_url_hashes), Xu = class {
	constructor(e, t, n, r) {
		this._onSessionIdCallback = (e) => {
			let t = this._getStored();
			if (t && t.sessionId === e) return;
			let n = {
				sessionId: e,
				props: this._sessionSourceParamGenerator(this._instance)
			};
			this._persistence.register({ [wi]: n });
		}, this._instance = e, this._sessionIdManager = t, this._persistence = n, this._sessionSourceParamGenerator = r || Yu, this._sessionIdManager.onSessionId(this._onSessionIdCallback);
	}
	_getStored() {
		return this._persistence.props[wi];
	}
	getSetOnceProps() {
		let e = this._getStored()?.props;
		return e ? "r" in e ? gl(e, this._instance.config.disable_capture_url_hashes, this._instance.config.mask_personal_data_properties, this._instance.config.custom_personal_data_properties) : {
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
		let e = {};
		return W(Oo(this.getSetOnceProps()), (t, n) => {
			n === "$current_url" && (n = "url"), e[`$session_entry_${fe(n)}`] = t;
		}), e;
	}
}, Zu = class {
	on(e, t) {
		return this._events[e] || (this._events[e] = []), this._events[e].push(t), () => {
			this._events[e] = this._events[e].filter((e) => e !== t);
		};
	}
	emit(e, t) {
		for (let n of this._events[e] || []) n(t);
		for (let n of this._events["*"] || []) n(e, t);
	}
	constructor() {
		this._events = {};
	}
}, Qu = wo("[SessionId]"), $u = 864e5, ed = class {
	on(e, t) {
		return this._eventEmitter.on(e, t);
	}
	constructor(e, t, n) {
		var r;
		if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new Zu(), this._sessionHasBeenIdleTooLong = (e, t) => !(!ve(e) || !ve(t)) && Math.abs(e - t) > this.sessionTimeoutMs, !e.persistence) throw Error("SessionIdManager requires a PostHogPersistence instance");
		if (e.config.cookieless_mode === "always") throw Error("SessionIdManager cannot be used with cookieless_mode=\"always\"");
		this._config = e.config, this._persistence = e.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = t || Bo, this._windowIdGenerator = n || Bo;
		let i = this._config.persistence_name || this._config.token;
		if (this._sessionTimeoutMs = 1e3 * Pe(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, Qu.createLogger("session_idle_timeout_seconds"), 1800), e.register({ $configured_session_timeout_ms: this._sessionTimeoutMs }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + i + "_window_id", this._primary_window_exists_storage_key = "ph_" + i + "_primary_window_exists", this._canUseSessionStorage()) {
			let e = Y._parse(this._window_id_storage_key), t = Y._parse(this._primary_window_exists_storage_key);
			e && !t ? this._windowId = e : Y._remove(this._window_id_storage_key), Y._set(this._primary_window_exists_storage_key, !0);
		}
		(r = this._config.bootstrap) != null && r.sessionID && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow();
	}
	get sessionTimeoutMs() {
		return this._sessionTimeoutMs;
	}
	onSessionId(e) {
		return F(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(e), this._sessionId && e(this._sessionId, this._windowId), () => {
			this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((t) => t !== e);
		};
	}
	_canUseSessionStorage() {
		return this._config.persistence !== "memory" && !this._persistence._disabled && Y._is_supported();
	}
	_setWindowId(e) {
		e !== this._windowId && (this._windowId = e, this._canUseSessionStorage() && Y._set(this._window_id_storage_key, e));
	}
	_getWindowId() {
		return this._windowId ? this._windowId : this._canUseSessionStorage() ? Y._parse(this._window_id_storage_key) : null;
	}
	_isActivityChangeBelowGranularity(e) {
		let t = this._lastPersistedActivityTimestamp;
		return !L(t) && !L(e) && 5e3 > Math.abs(e - t);
	}
	_setSessionId(e, t, n) {
		let r = t !== this._sessionActivityTimestamp, i = e === this._sessionId && n === this._sessionStartTimestamp;
		this._sessionStartTimestamp = n, this._sessionActivityTimestamp = t, this._sessionId = e, i && !r || i && this._isActivityChangeBelowGranularity(t) || (this._lastPersistedActivityTimestamp = t, this._persistence.register({ [di]: [
			t,
			e,
			n
		] }));
	}
	_useCrossTabRefreshHardening() {
		let e = this._config?.persistence_save_debounce_ms;
		return ve(e) && e > 0;
	}
	_refreshSessionIdFromStorage() {
		this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(di) : (this._persistence.flush(), this._persistence.load());
	}
	_flushPendingActivityTimestamp() {
		if (L(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
		this._refreshSessionIdFromStorage();
		let [, e, t] = this._getSessionId();
		e === this._sessionId && t === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({ [di]: [
			this._sessionActivityTimestamp,
			this._sessionId ?? null,
			this._sessionStartTimestamp
		] }), this._persistence.flush());
	}
	_freshestActivityTimestamp() {
		let [e] = this._getSessionId(), t = ve(e) ? e : 0, n = ve(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
		return Math.max(t, n);
	}
	_isSessionIdleAfterCrossTabRefresh(e) {
		return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(e, this._freshestActivityTimestamp());
	}
	_getSessionId() {
		let e = this._persistence.props[di];
		return j(e) && e.length === 2 && e.push(e[0]), e || [
			0,
			null,
			0
		];
	}
	resetSessionId() {
		this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null);
	}
	setBootstrapSessionId(e, t = !1) {
		let n = ((e, t = (/* @__PURE__ */ new Date()).getTime()) => {
			try {
				let n = ((e) => {
					let t = e.replace(/-/g, "");
					if (t.length !== 32) throw Error("Not a valid UUID");
					if (t[12] !== "7") throw Error("Not a UUIDv7");
					return parseInt(t.substring(0, 12), 16);
				})(e);
				return n > t + 6e4 ? void Qu.error("Bootstrap sessionID cannot be in the future") : n;
			} catch (e) {
				Qu.error("Invalid sessionID in bootstrap", e);
				return;
			}
		})(e);
		return !F(n) && (t ? this._pendingBootstrapSession = {
			sessionId: e,
			sessionStartTimestamp: n
		} : this._setSessionId(e, (/* @__PURE__ */ new Date()).getTime(), n), !0);
	}
	destroy() {
		this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && i && (i.removeEventListener(zi, this._beforeUnloadListener, { capture: !1 }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = [];
	}
	_listenToReloadWindow() {
		this._beforeUnloadListener = () => {
			this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && Y._remove(this._primary_window_exists_storage_key);
		}, K(i, zi, this._beforeUnloadListener, { capture: !1 });
	}
	checkAndGetSessionAndWindowId(e = !1, t = null, n = !1) {
		if (this._config.cookieless_mode === "always") throw Error("checkAndGetSessionAndWindowId should not be called with cookieless_mode=\"always\"");
		let r = t || (/* @__PURE__ */ new Date()).getTime(), i = this._sessionId;
		if (n) this._lastCookieSyncTimestamp = r;
		else if (L(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > r || r - this._lastCookieSyncTimestamp >= 1e3) {
			var a, o;
			(a = (o = this._persistence).syncCookieProperties) == null || a.call(o), this._lastCookieSyncTimestamp = r;
		}
		let [, s, c] = this._getSessionId(), l = !F(i) && s !== i, u = this._freshestActivityTimestamp(), d = this._getWindowId(), f = this._pendingBootstrapSession, p = !!f && (f.sessionStartTimestamp > r + 6e4 || r - f.sessionStartTimestamp > $u), m = f ? p : ve(c) && Math.abs(r - c) > $u, h = !1, g = l, _ = !s || !!f, v = s, y = !_ && !e && this._sessionHasBeenIdleTooLong(r, u);
		if (y && (y = this._isSessionIdleAfterCrossTabRefresh(r), y || Qu.info("cross-tab refresh kept the session alive", { sessionId: s }), [, s, c] = this._getSessionId(), y || (_ = !s || !!f)), _ || y || m) {
			g = !1;
			let e = f && !p;
			s = e ? f.sessionId : this._sessionIdGenerator(), d = this._windowIdGenerator(), Qu.info("new session ID assigned", {
				sessionId: s,
				windowId: d,
				bootstrapped: !!e,
				changeReason: {
					noSessionId: _,
					activityTimeout: y,
					sessionPastMaximumLength: m
				}
			}), c = e ? f.sessionStartTimestamp : r, this._pendingBootstrapSession = void 0, h = !0;
		} else d || (d = this._windowIdGenerator(), h = !0), g ||= s !== v, g && (Qu.info("adopted cross-tab session id", {
			sessionId: s,
			windowId: d
		}), h = !0);
		let b = ve(u) && e && !m ? u : r, x = ve(c) ? c : (/* @__PURE__ */ new Date()).getTime();
		this._setWindowId(d), this._setSessionId(s, b, x), e || this._resetIdleTimer();
		let S = {
			noSessionId: _,
			activityTimeout: y,
			sessionPastMaximumLength: m,
			crossTabAdoption: g
		};
		return h && this._sessionIdChangedHandlers.forEach((e) => e(s, d, S)), {
			sessionId: s,
			windowId: d,
			sessionStartTimestamp: x,
			changeReason: h ? S : void 0,
			lastActivityTimestamp: u
		};
	}
	_resetIdleTimer() {
		this._destroyed || (clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = setTimeout(() => {
			if (!this._destroyed) {
				if (this._isSessionIdleAfterCrossTabRefresh((/* @__PURE__ */ new Date()).getTime())) {
					let e = this._sessionId;
					this.resetSessionId(), this._eventEmitter.emit("forcedIdleReset", { idleSessionId: e });
				} else this._resetIdleTimer();
			}
		}, 1.1 * this.sessionTimeoutMs));
	}
}, td = Object.freeze([
	"2026-08-30",
	"2026-08-29",
	"2026-06-25",
	"2026-05-30",
	"2026-01-30",
	"2025-11-30",
	"2025-05-24"
]), nd = function(e, t) {
	if (!e) return !1;
	let n = e.userAgent;
	if (n && Ne(n, t)) return !0;
	try {
		let n = e?.userAgentData;
		if (n?.brands && n.brands.some((e) => Ne(e?.brand, t))) return !0;
	} catch {}
	return !!e.webdriver;
};
function rd() {
	return (rd = B(function* () {
		let e = o?.userAgentData;
		if (e?.getHighEntropyValues) try {
			let t = (yield e.getHighEntropyValues(["model"]))?.model;
			return I(t) && t.length > 0 ? t : void 0;
		} catch (e) {
			U.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", e);
			return;
		}
	})).apply(this, arguments);
}
function id(e, t, n) {
	return nl({
		distinct_id: e,
		userPropertiesToSet: t,
		userPropertiesToSetOnce: n
	});
}
var ad = "custom", od = "i.posthog.com", sd = /^\/static\//, cd = [
	"/s/",
	"/e/",
	"/i/",
	"/api/conversations/v1/widget/"
], ld = class {
	constructor(e) {
		this._regionCache = {}, this.instance = e;
	}
	get apiHost() {
		let e = this.instance.config.api_host.trim().replace(/\/$/, "");
		return e === "https://app.posthog.com" ? "https://us.i.posthog.com" : e;
	}
	get flagsApiHost() {
		let e = this.instance.config.flags_api_host;
		return e ? e.trim().replace(/\/$/, "") : this.apiHost;
	}
	get uiHost() {
		let e = this.instance.config.ui_host?.replace(/\/$/, "");
		return e ||= this.apiHost.replace(`.${od}`, ".posthog.com"), e === "https://app.posthog.com" ? "https://us.posthog.com" : e;
	}
	get region() {
		return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : ad), this._regionCache[this.apiHost];
	}
	_staticAssetHostOverride(e) {
		if (!sd.test(e)) return;
		let t = this.instance.config.asset_host;
		return typeof t == "string" && t.trim().replace(/\/$/, "") || void 0;
	}
	_urlKey(e) {
		let t = qc(e);
		return t ? t.protocol + "//" + t.host + t.pathname : void 0;
	}
	_prepareEndpoint(e, t, n) {
		if (e === "ui") return n;
		let r = n, i = this.instance.config.rewriteRequestPath;
		if (i) {
			let e = qc(n)?.href || n;
			r = i(new URL(e)).toString();
		}
		if (i && e === "api" && cd.some((e) => t.indexOf(e) === 0)) {
			let e = this._urlKey(r);
			if (e) {
				let t = this.apiHost, n = this._ingestionEndpoints;
				n?.apiHost === t && n.rewriteRequestPath === i || (n = {
					apiHost: t,
					rewriteRequestPath: i,
					urls: /* @__PURE__ */ new Set()
				}, this._ingestionEndpoints = n), n.urls.add(e);
			}
		}
		return r;
	}
	isIngestionEndpoint(e) {
		let t = this._ingestionEndpoints, n = this._urlKey(e);
		return t?.apiHost === this.apiHost && t.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!n && t.urls.has(n);
	}
	endpointFor(e, t = "") {
		if (t &&= t[0] === "/" ? t : `/${t}`, e === "ui") return this._prepareEndpoint(e, t, this.uiHost + t);
		if (e === "flags") return this._prepareEndpoint(e, t, this.flagsApiHost + t);
		if (e === "assets") {
			let n = this._staticAssetHostOverride(t);
			if (n) return this._prepareEndpoint(e, t, `${n}${t}`);
		}
		if (this.region === ad) return this._prepareEndpoint(e, t, this.apiHost + t);
		let n = od + t;
		switch (e) {
			case "assets": return this._prepareEndpoint(e, t, `https://${this.region}-assets.${n}`);
			case "api": return this._prepareEndpoint(e, t, `https://${this.region}.${n}`);
		}
	}
}, Z = wo("[Surveys]"), ud = (e) => {
	try {
		let t = ((e) => ((e, t) => `seenSurvey_${function(e) {
			return e.current_iteration && e.current_iteration > 0 ? `${e.id}_${e.current_iteration}` : e.id;
		}(t)}`)(0, e))(e);
		if (localStorage.getItem(t)) return;
		localStorage.setItem(t, "true");
	} catch (e) {
		Z.error("Failed to persist survey seen state", e);
	}
}, dd = [
	Pl.Popover,
	Pl.Widget,
	Pl.API
], fd = {
	ignoreConditions: !1,
	ignoreDelay: !1,
	displayType: Ll.Popover
}, pd = wo("[PostHog ExternalIntegrations]"), md = {
	intercom: "intercom-integration",
	crispChat: "crisp-chat-integration"
}, hd = class {
	constructor(e) {
		this._instance = e;
	}
	_loadScript(e, t) {
		var n;
		(n = g(this._instance)) == null || n(this._instance, e, (e) => {
			if (e) return pd.error("failed to load script", e);
			t();
		});
	}
	startIfEnabledOrStop() {
		for (let [r, i] of Object.entries(this._instance.config.integrations ?? {})) {
			var e, t, n;
			i && !((e = h.__PosthogExtensions__) != null && (e = e.integrations) != null && e[r]) && this._loadScript(md[r], () => {
				var e;
				(e = h.__PosthogExtensions__) == null || (e = e.integrations) == null || (e = e[r]) == null || e.start(this._instance);
			}), !i && (t = h.__PosthogExtensions__) != null && (t = t.integrations) != null && t[r] && ((n = h.__PosthogExtensions__) == null || (n = n.integrations) == null || (n = n[r]) == null || n.stop());
		}
	}
}, gd = class {
	constructor(e) {
		this.disabled = !1 === e;
		let t = N(e) ? e : {};
		this.thresholdPx = t.threshold_px || 30, this.timeoutMs = t.timeout_ms || 1e3, this.clickCount = t.click_count || 3, this.clicks = [], this.lastTarget = null, this.lastTimestamp = 0;
	}
	isRageClick(e, t, n, r) {
		if (this.disabled) return !1;
		let i = function(e) {
			if (typeof Node > "u" || !(e instanceof Element)) return null;
			let t = Object.getOwnPropertyDescriptor(Node.prototype, "parentNode")?.get;
			if (!t) return null;
			let n = e;
			for (; n && n.nodeType === 1;) {
				if (n.localName === "label") return n;
				n = t.call(n);
			}
			return null;
		}(this.lastTarget), a = !!i && !!r && i.control === r && 50 > n - this.lastTimestamp;
		if (this.lastTarget = r ?? null, this.lastTimestamp = n, a) return !1;
		let o = this.clicks[this.clicks.length - 1];
		if (o && Math.abs(e - o.x) + Math.abs(t - o.y) < this.thresholdPx && this.timeoutMs > n - o.timestamp) {
			if (this.clicks.push({
				x: e,
				y: t,
				timestamp: n
			}), this.clicks.length === this.clickCount) return !0;
		} else this.clicks = [{
			x: e,
			y: t,
			timestamp: n
		}];
		return !1;
	}
}, _d = () => typeof window > "u" ? void 0 : window, vd = () => typeof document > "u" ? void 0 : document, yd = "$copy_autocapture", bd = [
	"password",
	"hidden",
	"file",
	"checkbox",
	"button",
	"submit",
	"reset",
	"image"
], xd = wo("[AutoCapture]");
function Sd(e, t) {
	return t.length > e ? t.slice(0, e) + "..." : t;
}
function Cd(e) {
	if (e.previousElementSibling) return e.previousElementSibling;
	let t = e;
	do
		t = t.previousSibling;
	while (t && !us(t));
	return t;
}
function wd(e, { e: t, maskAllElementAttributes: n, maskAllText: r, elementAttributeIgnoreList: i, elementsChainAsString: a, disableCaptureUrlHashes: o }) {
	if (!us(e)) return { props: {} };
	let s = [e], c = /* @__PURE__ */ new Set([e]), l = e;
	for (; !ds(l, "body") && 1e3 > s.length;) {
		let e = l.assignedSlot || l.parentNode, t = ps(e) ? e.host : e && us(e) ? e : null;
		if (!t || c.has(t)) break;
		c.add(t), s.push(t), l = t;
	}
	let u = t.type === "click" && e.namespaceURI === "http://www.w3.org/2000/svg" ? s.findIndex((e) => ds(e, "button") || ds(e, "a")) : -1;
	u > 0 && (r ||= s.slice(0, u + 1).some((e) => !Ws(e) || Gs(e)));
	let d = [], f = {}, p, m = !1, h = !1;
	if (W(s, (e) => {
		let t = Ws(e);
		if (t && ds(e, "a") && !Gs(e) && !n && !i?.includes("href")) {
			let n = e.getAttribute("href");
			m = !!(t && n && Dc(n)) && (o ? qt(n) : n);
		}
		A(gs(e), "ph-no-capture") && (h = !0), d.push(function(e, t, n, r, i = !1) {
			let a = e.tagName.toLowerCase(), o = { tag_name: a };
			Ss.indexOf(a) > -1 && !n && (o.$el_text = a.toLowerCase() === "a" || a.toLowerCase() === "button" ? Sd(1024, Oc(e)) : Sd(1024, vs(e)));
			let s = gs(e);
			!t && !(r != null && r.includes("class")) && s.length > 0 && Dc(e.getAttribute("class") ?? "") && (o.classes = s.filter(function(e) {
				return e !== "";
			}));
			let c = Gs(e);
			W(Us(e) ? [] : e.attributes, function(e) {
				var n;
				if ((!c || [
					"name",
					"id",
					"class",
					"aria-label"
				].indexOf(e.name) !== -1) && !r?.includes(e.name) && !t && Dc(e.value) && (!I(n = e.name) || n.substring(0, 10) !== "_ngcontent" && n.substring(0, 7) !== "_nghost")) {
					let t = e.value;
					e.name === "class" && (t = ms(t).join(" ")), o["attr__" + e.name] = Sd(1024, e.name === "href" && i ? qt(t) : t);
				}
			});
			let l = 1, u = 1, d = e;
			for (; d = Cd(d);) l++, d.tagName === e.tagName && u++;
			return o.nth_child = l, o.nth_of_type = u, o;
		}(e, n, r, i, o)), W(function(e) {
			if (!Ws(e)) return {};
			let t = {};
			return W(e.attributes, function(e) {
				if (e.name && e.name.indexOf("data-ph-capture-attribute") === 0) {
					let n = e.name.replace("data-ph-capture-attribute-", ""), r = e.value;
					n && r && Dc(r) && (t[n] = r);
				}
			}), t;
		}(e), (e, t) => {
			({}).hasOwnProperty.call(f, t) || (f[t] = e);
		});
	}), h) return {
		props: {},
		explicitNoCapture: h
	};
	if (u > 0 && (e = s[u], d.splice(0, u)), r || (d[0].$el_text = ds(e, "a") || ds(e, "button") ? Oc(e) : vs(e)), m) {
		var g;
		d[0].attr__href = m;
		let e = qc(m)?.host, t = (g = _d()) == null || (g = g.location) == null ? void 0 : g.host;
		e && t && e !== t && (p = m);
	}
	return {
		props: G((v = t.type, {
			$event_type: v,
			$ce_version: 1
		}), a ? {} : { $elements: d }, { $elements_chain: (_ = d, j(_) ? function(e) {
			return e.map((e) => {
				let t = "";
				if (e.tag_name && (t += e.tag_name), e.attr_class) {
					e.attr_class.sort();
					for (let n of e.attr_class) t += `.${n.replace(/"/g, "")}`;
				}
				let n = H(H(H(H({}, e.text ? { text: e.text } : {}), {}, {
					"nth-child": e.nth_child ?? 0,
					"nth-of-type": e.nth_of_type ?? 0
				}, e.href ? { href: e.href } : {}), e.attr_id ? { attr_id: e.attr_id } : {}), e.attributes), r = {};
				return Eo(n).sort(([e], [t]) => function(e, t) {
					return t > e ? -1 : +(e > t);
				}(e, t)).forEach(([e, t]) => r[Ac(e.toString())] = Ac(t.toString())), t += ":", t += Eo(r).map(([e, t]) => `${e}="${t}"`).join(""), t;
			}).join(";");
		}(function(e) {
			return e.map((e) => {
				let t = {
					text: e.$el_text?.slice(0, 400),
					tag_name: e.tag_name,
					href: e.attr__href?.slice(0, 2048),
					attr_class: jc(e),
					attr_id: e.attr__id,
					nth_child: e.nth_child,
					nth_of_type: e.nth_of_type,
					attributes: {}
				};
				return Eo(e).filter(([e]) => e.indexOf("attr__") === 0).forEach(([e, n]) => t.attributes[e] = n), t;
			});
		}(_)) : "") }, d[0]?.$el_text ? { $el_text: d[0]?.$el_text } : {}, p && t.type === "click" ? { $external_click_url: p } : {}, f),
		target: e
	};
	var _, v;
}
var Td = "autocapture", Ed = class {
	_clearPointer() {
		this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0;
	}
	_isExcludedPointerTarget(e) {
		if (!Ws(e)) return !0;
		let t = this._refreshConfig().css_selector_ignorelist ?? Es, n = /* @__PURE__ */ new Set(), r = e;
		for (; r;) {
			if (n.size >= 1e3 || n.has(r)) return !0;
			n.add(r);
			let e = r, i = gs(e);
			if (A(i, "ph-no-capture") || A(i, "ph-sensitive") || Gs(e) || t.some((t) => Cs(e, t))) return !0;
			let a = r.assignedSlot || r.parentNode;
			r = ps(a) ? a.host : a && us(a) ? a : null;
		}
		return !1;
	}
	_trackPointer(e) {
		if (!this.isEnabled || e.type === "pointercancel") return void this._clearPointer();
		if (e.type === "pointerdown") {
			this._clearPointer();
			let t = xs(e);
			e.isPrimary && e.button === 0 && !e.ctrlKey && t && us(t) && (this._pointerDown = {
				target: t,
				excluded: this._isExcludedPointerTarget(t),
				id: e.pointerId,
				x: e.clientX,
				y: e.clientY,
				released: !1,
				distinctId: this._client?.distinctId
			});
			return;
		}
		let t = this._pointerDown;
		t && (e.pointerId !== t.id || Math.abs(e.clientX - t.x) > 5 || Math.abs(e.clientY - t.y) > 5 ? this._clearPointer() : e.type === "pointerup" && (t.released = !0, this._pointerExpiry = setTimeout(() => this._clearPointer(), 0)));
	}
	_recoverClickTarget(e) {
		let t = this._pointerDown;
		this._clearPointer();
		let n = xs(e);
		if (t?.released && t.target.isConnected && t.distinctId === this._client?.distinctId && e.pointerId === t.id && (e.detail > 0 || e.pointerType === "touch" || e.pointerType === "pen") && e.button === 0 && 5 >= Math.abs(e.clientX - t.x) && 5 >= Math.abs(e.clientY - t.y) && n && (ds(n, "html") || ds(n, "body"))) {
			if (t.excluded) return null;
			let e = this._refreshConfig().css_selector_ignorelist ?? Es;
			return [
				n,
				vd()?.documentElement,
				vd()?.body
			].some((t) => {
				if (!t) return !1;
				let n = gs(t);
				return A(n, "ph-no-capture") || A(n, "ph-sensitive") || !Ws(t) || Gs(t) || e.some((e) => Cs(t, e));
			}) ? null : t.target;
		}
	}
	constructor(e) {
		this._configSource = e, this.name = Td, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = /* @__PURE__ */ new Map(), this._elementsChainAsString = !1, this._config = {
			enabled: !1,
			rageclick: !1,
			maskAllElementAttributes: !1,
			maskAllText: !1,
			disableCaptureUrlHashes: !1,
			remoteRequestsDisabled: !1
		}, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new gd(this._config.rageclick), this._elementSelectors = null;
	}
	setup(e) {
		this._compileUrlPatterns(), this._client = e;
		let t = e.onRemoteConfig(this.onRemoteConfig.bind(this));
		this._disposed ? t.dispose() : (this._remoteConfigSubscription = t, this.startIfEnabled());
	}
	dispose() {
		var e;
		this._disposed || (this._disposed = !0, this._client = void 0, (e = this._remoteConfigSubscription) == null || e.dispose(), this._remoteConfigSubscription = void 0, this._elementSelectorsByOwner.clear(), this._elementSelectors = null, this._removeDomEventHandlers());
	}
	_refreshConfig() {
		return this._configSource.refresh(this._config), this._config;
	}
	_compileUrlPatterns() {
		return this._refreshConfig(), this._config.url_allowlist = this._config.url_allowlist?.map((e) => new RegExp(e)), this._config.url_ignorelist = this._config.url_ignorelist?.map((e) => new RegExp(e)), this._config;
	}
	_addDomEventHandlers() {
		let e = _d(), t = vd();
		if (!this.isBrowserSupported()) return void xd.info("Disabling Automatic Event Collection because this browser is not supported");
		if (!e || !t) return;
		this._listenerWindow = e, this._listenerDocument = t;
		let n = this._domEventHandler = (t) => {
			t ||= e?.event;
			try {
				if (t.type === "blur") return void this._clearPointer();
				if (t.type.indexOf("pointer") === 0) return void this._trackPointer(t);
				let e = t.type === "click" ? this._recoverClickTarget(t) : void 0;
				if (L(e)) return;
				this._captureEvent(t, "$autocapture", e);
			} catch (e) {
				xd.error("Failed to capture event", e);
			}
		};
		if (K(e, "blur", n), K(t, "submit", n, { capture: !0 }), K(t, "change", n, { capture: !0 }), K(t, "click", n, { capture: !0 }), W([
			"pointerdown",
			"pointermove",
			"pointerup",
			"pointercancel"
		], (e) => {
			K(t, e, n, { capture: !0 });
		}), this._refreshConfig().capture_copied_text) {
			let n = this._copiedTextHandler = (t) => {
				t ||= e?.event;
				try {
					this._captureEvent(t, yd);
				} catch (e) {
					xd.error("Failed to capture clipboard event", e);
				}
			};
			K(t, "copy", n, { capture: !0 }), K(t, "cut", n, { capture: !0 }), K(t, "paste", n, { capture: !0 });
		}
	}
	_removeDomEventHandlers() {
		let e = this._listenerWindow, t = this._listenerDocument;
		this._clearPointer(), this._domEventHandler &&= (e?.removeEventListener("blur", this._domEventHandler), W([
			"pointerdown",
			"pointermove",
			"pointerup",
			"pointercancel"
		], (e) => {
			t?.removeEventListener(e, this._domEventHandler, !0);
		}), t?.removeEventListener("submit", this._domEventHandler, !0), t?.removeEventListener("change", this._domEventHandler, !0), t?.removeEventListener("click", this._domEventHandler, !0), void 0), this._copiedTextHandler &&= (t?.removeEventListener("copy", this._copiedTextHandler, !0), t?.removeEventListener("cut", this._copiedTextHandler, !0), t?.removeEventListener("paste", this._copiedTextHandler, !0), void 0), this._listenerWindow = void 0, this._listenerDocument = void 0, this._initialized = !1;
	}
	startIfEnabled() {
		this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0);
	}
	onRemoteConfig(e) {
		if (this._disposed) return;
		if (this._hasReceivedConfigResponse = !0, !e.ok) return void this.startIfEnabled();
		let t = e.config;
		t.elementsChainAsString && (this._elementsChainAsString = t.elementsChainAsString);
		let n = t.autocapture_opt_out;
		var r;
		ye(n) && ((r = this._client) == null || r.kv.set("$autocapture_disabled_server_side", n), this._isDisabledServerSide = n), this.startIfEnabled();
	}
	setElementSelectors(e, t = this) {
		if (this._disposed) return;
		e.size ? this._elementSelectorsByOwner.set(t, new Set(e)) : this._elementSelectorsByOwner.delete(t);
		let n = /* @__PURE__ */ new Set();
		this._elementSelectorsByOwner.forEach((e) => {
			e.forEach((e) => n.add(e));
		}), this._elementSelectors = n;
	}
	getElementSelectors(e, t) {
		var n;
		let r = [];
		return (n = this._elementSelectors) == null || n.forEach((n) => {
			(vd()?.querySelectorAll(n))?.forEach((i) => {
				e !== i && t !== i || A(r, n) || r.push(n);
			});
		}), r;
	}
	get isEnabled() {
		if (this._disposed) return !1;
		let e = this._client?.kv.get(ae), t = this._isDisabledServerSide, n = this._refreshConfig();
		if (!n.remoteRequestsDisabled && !this._hasReceivedConfigResponse) return !1;
		let r = n.remoteRequestsDisabled && !this._hasReceivedConfigResponse;
		if (L(t) && !ye(e) && !r) return !1;
		let i = this._isDisabledServerSide ?? !!e;
		return !!n.enabled && !i;
	}
	_captureEvent(e, t = "$autocapture", n) {
		if (!this.isEnabled) return void this._clearPointer();
		let r = n || xs(e);
		fs(r) && (r = r.parentNode || null);
		let i = this._compileUrlPatterns();
		var a;
		t === "$autocapture" && e.type === "click" && e instanceof MouseEvent && i.rageclick && (a = this.rageclicks) != null && a.isRageClick(e.clientX, e.clientY, e.timeStamp || (/* @__PURE__ */ new Date()).getTime(), r) && Bs(r, i.rageclick) && this._captureEvent(e, "$rageclick", n);
		let o = t === yd, s = o ? H(H({}, i), {}, { dom_event_allowlist: void 0 }) : i;
		if (r && function(e, t, n, r, i, a) {
			let o = typeof window > "u" ? void 0 : window;
			if (!o || Vs(e) || n?.url_allowlist && !hs(n.url_allowlist, a) || n?.url_ignorelist && hs(n.url_ignorelist, a)) return !1;
			if (n?.dom_event_allowlist) {
				let e = n.dom_event_allowlist;
				if (e && !e.some((e) => t.type === e)) return !1;
			}
			let { parentIsUsefulElement: s, targetElementList: c, isComplete: l } = Hs(e, r);
			if (!l || !function(e, t) {
				let n = t?.element_allowlist;
				if (F(n)) return !0;
				for (let t of e) if (n.some((e) => t.tagName.toLowerCase() === e)) return !0;
				return !1;
			}(c, n) || !ws(c, n?.css_selector_allowlist) || ws(c, n?.css_selector_ignorelist ?? Es)) return !1;
			try {
				let n = o.getComputedStyle(e);
				if (n && n.getPropertyValue("cursor") === "pointer" && t.type === "click") return !0;
			} catch {}
			let u = e.tagName.toLowerCase();
			switch (u) {
				case "html": return !1;
				case "form": return (i || ["submit"]).indexOf(t.type) >= 0;
				case "input":
				case "select":
				case "textarea": return (i || ["change", "click"]).indexOf(t.type) >= 0;
				default: return s ? (i || ["click"]).indexOf(t.type) >= 0 : (i || ["click"]).indexOf(t.type) >= 0 && (Ss.indexOf(u) > -1 || e.getAttribute("contenteditable") === "true");
			}
		}(r, e, s, o, o ? [
			"copy",
			"cut",
			"paste"
		] : void 0, { config: { get_current_url: i.getCurrentUrl } })) {
			var c;
			let { props: n, explicitNoCapture: a, target: o } = wd(r, {
				e,
				maskAllElementAttributes: i.maskAllElementAttributes,
				maskAllText: i.maskAllText,
				elementAttributeIgnoreList: i.element_attribute_ignorelist,
				elementsChainAsString: this._elementsChainAsString,
				disableCaptureUrlHashes: i.disableCaptureUrlHashes
			});
			if (a) return !1;
			let s = this.getElementSelectors(r, o);
			if (s && s.length > 0 && (n.$element_selectors = s), t === yd) {
				let t = e.type || "clipboard";
				if (t !== "paste") {
					var l;
					let e = (l = _d()) == null || (l = l.getSelection()) == null ? void 0 : l.toString(), t = R(d = e) ? null : _s(d).trim();
					if (!t) return !1;
					n.$selected_content = t, n.$clipboard_text_length = e?.length ?? 0;
				}
				n.$copy_type = t;
			}
			if (t === "$autocapture" && e.type === "change" && i.capture_value_css_selector_allowlist && !i.maskAllText && (ds(u = r, "input") ? !A(bd, u.type) : ds(u, "textarea") || ds(u, "select") && !u.multiple) && function(e, t) {
				if (!Ws(e)) return !1;
				let n = t.css_selector_ignorelist ?? Es, r = /* @__PURE__ */ new Set(), i = e;
				for (ds(e, "select") && (i = e.options[e.selectedIndex] || e); i;) {
					let e = i, t = gs(e);
					if (r.size >= 1e3 || r.has(i) || A(t, "ph-sensitive") || A(t, "ph-no-capture") || n.some((t) => Cs(e, t))) return !1;
					r.add(i);
					let a = i.assignedSlot || i.parentNode;
					i = ps(a) ? a.host : a && us(a) ? a : null;
				}
				return !0;
			}(r, i) && !r.querySelector(".ph-no-capture, .ph-sensitive")) {
				let e = i.capture_value_css_selector_allowlist, t = !1;
				try {
					t = M(e) ? !!e(r) : j(e) && e.some((e) => Cs(r, e));
				} catch (e) {
					xd.error("capture_value_css_selector_allowlist threw", e);
				}
				t && (n.$input_value = r.value);
			}
			return (c = this._client) == null || c.capture(t, n), !0;
		}
		var u, d;
	}
	isBrowserSupported() {
		return M(vd()?.querySelectorAll);
	}
}, Dd = "featureFlags", Od = "logs", kd = () => {
	var e;
	return i != null && (e = i.performance) != null && e.now ? i.performance.now() : Date.now();
}, Ad = [], jd = [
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
], Md = [
	5,
	10,
	25,
	...jd
], Nd = class {
	constructor(e) {
		this._instance = e;
	}
	initialize() {}
	get(e) {
		let t = this._instance.persistence;
		if (typeof e == "string") return t?.get_property(e);
		let n = {};
		for (let r of e) {
			let e = t?.get_property(r);
			F(e) || (n[r] = e);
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
}, Pd = class {
	constructor(e) {
		this.instance = e, this._logger = U, this.kv = new Nd(e), this.onSession = (e) => Rl(this.instance.onSessionId((t) => {
			try {
				e(t);
			} catch (e) {
				this._logger.error("Browser extension session listener failed", e);
			}
		})), this.onEvent = (e) => Rl(this.instance._addCaptureHook((t, n) => {
			if (n) try {
				e({
					event: t,
					properties: n.properties
				});
			} catch (e) {
				this._logger.error("Browser extension event listener failed", e);
			}
		})), this.onRemoteConfig = (e) => {
			let t = (t) => {
				try {
					e(t);
				} catch (e) {
					this._logger.error("Browser extension remote config listener failed", e);
				}
			}, n = this.instance._internalEventEmitter.on("extensionsRemoteConfig", t);
			return this.instance._lastRemoteConfig && t(this.instance._lastRemoteConfig), Rl(n);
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
		let e = this.instance.get_property(Xr);
		return typeof e == "string" ? e : void 0;
	}
	get library() {
		return {
			name: r.LIB_NAME,
			version: r.LIB_VERSION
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
			let e = this.instance.sessionManager?.checkAndGetSessionAndWindowId(!0);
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
		return M(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut;
	}
	get isRateLimited() {
		return !!this.instance.rateLimiter?.isClientRateLimited;
	}
	get projectToken() {
		return this.instance.config.token;
	}
	getExtension(e) {
		let t;
		switch (e) {
			case Dd:
			case "featureFlagsCommon":
				t = this.instance.featureFlags;
				break;
			case Od:
				t = this.instance.logs;
				break;
			case "surveys":
				t = this.instance.surveys;
				break;
			case Td: t = this.instance.autocapture;
		}
		return t;
	}
	capture(e, t, n) {
		if (!n) return this._notRateLimited(this.instance.capture(e, t));
		let r = H(H({
			timestamp: n.timestamp,
			uuid: n.uuid,
			$set: n.set,
			$set_once: n.setOnce
		}, n.delivery === "unload" ? {
			transport: "sendBeacon",
			send_instantly: !0
		} : {}), n.delivery === "immediate" ? { send_instantly: !0 } : {});
		return this._notRateLimited(this.instance.capture(e, t, r));
	}
	_notRateLimited(e) {
		return !F(e) || !this.instance.rateLimiter?.lastEventRateLimited;
	}
	registerDynamicEventProperties(e) {
		return Rl(this.instance._registerExtensionEventProperties(e));
	}
	sendRequest(e) {
		var t = this;
		return B(function* (e, n = {}) {
			let r = n.target ?? "api", a = n.query ? ku(e, n.query) : e, o = t.instance.requestRouter.endpointFor(r, a), s = {
				method: n.method,
				url: o,
				data: n.body,
				headers: n.headers,
				timeout: n.timeoutMs,
				fireCallbackOnDrop: !0,
				transport: n.transport,
				compression: n.compression,
				compressionFallback: n.target === "flags" && n.compression === "best-available" ? ce.Base64 : void 0,
				timestampMode: n.sentAt
			};
			return r === "api" && e === "/i/v1/logs" && (s.batchKey = "logs"), n.transport === "sendBeacon" ? (t.instance._send_request(s), { statusCode: 202 }) : new Promise((e) => {
				if (s.callback = e, r === "flags" && t.instance.config.metrics?.flags) {
					let n, r;
					s.onDispatch = () => {
						n = kd();
					}, s.onSend = (e) => {
						r = ((e) => {
							try {
								return ((e) => {
									let t = i?.PerformanceObserver, n = qc(e)?.href;
									if (!t || !n) return;
									let r = kd(), a = {
										name: n,
										before: 1 / 0,
										inFlight: !0
									}, o, s, c, l = 1 / 0, u = !1, d = () => {
										u || (u = !0, clearTimeout(c), m.disconnect(), Ad.splice(Ad.indexOf(a), 1));
									}, f = !1, p = (e) => {
										for (let t of e) {
											let e = t.startTime;
											t.name !== n || (f ? r >= e : r > e) || e >= a.before || o && e >= o.startTime || (o = t);
										}
										if (o && s && l >= o.startTime) {
											let e = s;
											d(), e(o);
										}
									}, m = new t((e) => p(e.getEntriesByName(n, "resource")));
									m.observe({ entryTypes: ["resource"] });
									for (let e of Ad) e.name === n && (e.before = Math.min(e.before, r), f ||= e.inFlight);
									return Ad.push(a), {
										take(e, t) {
											u || (l = e, a.inFlight = !1, s = t, c = setTimeout(d, 5e3), M(m.takeRecords) && p(m.takeRecords()));
										},
										stop: d
									};
								})(e);
							} catch {
								return;
							}
						})(e);
					}, s.callback = (i) => {
						if (e(i), F(n)) return;
						let a = n, s = kd();
						try {
							let e = ((e, t) => {
								let n = t.statusCode || void 0, r = { "server.address": (qc(e)?.hostname ?? e).replace(/^\[(.*)\]$/, "$1") };
								n && (r["http.response.status_code"] = n);
								let i = ((e, t) => e ? 400 > e ? void 0 : String(e) : t?.name === "AbortError" ? "timeout" : "_OTHER")(n, t.error);
								i && (r["error.type"] = i);
								let a = Kc();
								return a && (r["client.timezone"] = a), r;
							})(o, i);
							if (t._recordFlagsHistogram("posthog.flags.request.duration", s - a, jd, e), i.statusCode && r) return void r.take(s, (n) => t._recordFlagsSplit(n, a, s, e));
						} catch (e) {
							U.error("Failed to record the /flags request timing", e);
						}
						r?.stop();
					};
				}
				t.instance._send_request(s);
			});
		}).apply(this, arguments);
	}
	_recordFlagsSplit(e, t, n, r) {
		if (e.responseEnd >= e.startTime) try {
			let i = Math.min(e.responseEnd, n);
			this._recordFlagsHistogram("posthog.flags.request.pre_send_duration", e.startTime - t, Md, r), this._recordFlagsHistogram("posthog.flags.request.network_duration", i - e.startTime, jd, r), this._recordFlagsHistogram("posthog.flags.request.main_thread_duration", n - i, Md, r);
		} catch (e) {
			U.error("Failed to record the /flags request timing split", e);
		}
	}
	_recordFlagsHistogram(e, t, n, r) {
		var i;
		(i = this.instance.metrics) == null || i.histogram(e, t, {
			unit: "ms",
			attributes: H({}, r),
			bounds: n
		});
	}
}, Fd = {}, Id = 0, Ld = () => {}, Rd = (e) => A(["distinct_id", "distinctid"], e.toLowerCase()) || A(["undefined", "null"], e.toLowerCase()), zd = "Consent opt in/out is not valid with cookieless_mode=\"always\" and will be ignored", Bd = "Surveys module not available", Vd = [
	Ci,
	mi,
	T,
	ki,
	Qr
], Hd = "sanitize_properties is deprecated. Use before_send instead", Ud = "Invalid value for property_denylist config: ", Wd = [
	"$recording_status",
	"$sdk_debug_recording_script_not_loaded",
	"$sdk_debug_replay_url_trigger_status",
	"$sdk_debug_replay_event_trigger_status",
	"$sdk_debug_replay_linked_flag_trigger_status",
	"$sdk_debug_replay_rrweb_error",
	"$sdk_debug_replay_internal_buffer_length",
	"$sdk_debug_replay_flushed_size"
], Gd = [
	"$feature_flag_called",
	"$$heatmap",
	"$snapshot"
], Kd = (e) => e.charAt(0) === "$" && !A(Gd, e), qd = /^[A-Za-z0-9_-]{1,400}$/, Jd = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/, Yd = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/, Xd = [
	"token",
	"distinct_id",
	ji
], Zd = "posthog", Qd = [...td].sort()[td.length - 1], $d = (e) => {
	let t = {};
	return e && e !== "unset" && ("2025-11-30" > e || (t.strictMinimumDuration = !0), "2026-05-30" > e || (t.canvasCapture = { resolutionScale: .6 }), "2026-06-25" > e || (t.streamNetworkBody = !0), "2026-08-30" > e || (t.captureJsonLd = !0)), t;
}, ef = (e) => {
	var t;
	return H({
		api_host: "https://us.i.posthog.com",
		flags_api_host: null,
		ui_host: null,
		asset_host: null,
		token: "",
		autocapture: !0,
		cross_subdomain_cookie: jo(s?.location),
		persistence: "localStorage+cookie",
		persistence_name: "",
		cookie_persisted_properties: [],
		loaded: Ld,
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
		debug: c && I(c?.search) && c.search.indexOf("__posthog_debug=true") !== -1 || !1,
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
		secure_cookie: (i == null || (t = i.location) == null ? void 0 : t.protocol) === "https:",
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
			U.error("Bad HTTP status: " + e.statusCode + " " + e.text);
		},
		get_device_id: (e) => e,
		capture_performance: void 0,
		name: "posthog",
		bootstrap: {},
		disable_compression: !1,
		session_idle_timeout_seconds: 1800,
		person_profiles: Ri,
		before_send: void 0,
		get_current_url: void 0,
		request_queue_config: { flush_interval_ms: 3e3 },
		error_tracking: {},
		_onCapture: Ld
	}, ((e) => ({
		rageclick: e && e >= "2026-05-30" ? {
			content_ignorelist: Os,
			ignore_text_selection: !0
		} : !e || "2025-11-30" > e || { content_ignorelist: !0 },
		capture_pageview: !e || "2025-05-24" > e || "history_change",
		session_recording: $d(e),
		external_scripts_inject_target: e && e >= "2026-01-30" ? "head" : "body",
		internal_or_test_user_hostname: e && e >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
		persistence_save_debounce_ms: e && e >= "2026-05-30" ? 250 : 0,
		split_storage: !(!e || "2026-05-30" > e),
		detect_google_search_app: !(!e || "2026-05-30" > e),
		disable_capture_url_hashes: !(!e || "2026-06-25" > e),
		cookieWinsOnConflict: !(!e || e === "unset" || "2026-08-29" > e)
	}))(e));
}, tf = [
	["process_person", "person_profiles"],
	["xhr_headers", "request_headers"],
	["cookie_name", "persistence_name"],
	["disable_cookie", "disable_persistence"],
	["__preview_disable_beacon", "disable_beacon"],
	["store_google", "save_campaign_params"],
	["verbose", "debug"],
	["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
], nf = (e) => {
	let t = {};
	for (let [n, r] of tf) F(e[n]) || (t[r] = e[n]);
	let n = G({}, t, e), r = e.__preview_external_dependency_versioned_paths;
	return F(r) || (F(e.strict_script_versioning) && (n.strict_script_versioning = !!r), I(r) && F(e.asset_host) && (n.asset_host = r)), j(e.property_blacklist) && (F(e.property_denylist) ? n.property_denylist = e.property_blacklist : j(e.property_denylist) ? n.property_denylist = [...e.property_blacklist, ...e.property_denylist] : U.error(Ud + e.property_denylist)), n;
}, rf = class {
	constructor() {
		this.__forceAllowLocalhost = !1;
	}
	get _forceAllowLocalhost() {
		return this.__forceAllowLocalhost;
	}
	set _forceAllowLocalhost(e) {
		U.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = e;
	}
}, af = class e {
	_removeExtension(e) {
		if (!e) return;
		let t = this._extensions.indexOf(e);
		t !== -1 && this._extensions.splice(t, 1);
	}
	_replaceExtension(e, t) {
		var n;
		return this._removeExtension(e), this._extensions.push(t), (n = t.initialize) == null || n.call(t), t;
	}
	_inCookielessMode() {
		return os(this.config, this.consent);
	}
	_warnIfHistoryAutocaptureMissing() {
		if (this._hasWarnedAboutMissingHistoryAutocapture || !this._originalUserConfig || !("capture_pageview" in this._originalUserConfig) || H(H({}, e.__defaultExtensionClasses), this.config.__extensionClasses).historyAutocapture) return;
		let t = this.config.capture_pageview;
		(t === "history_change" || N(t) && (t.path || t.search || t.hash && !this.config.disable_capture_url_hashes)) && (this._hasWarnedAboutMissingHistoryAutocapture = !0, U.warn("capture_pageview is set to capture history changes, but the history autocapture extension is not loaded, so only the first pageview of each page load is captured. With the slim bundle, pass __extensionClasses: { historyAutocapture: AnalyticsExtensions.historyAutocapture } from 'posthog-js/dist/extension-bundles', or set capture_pageview: true to capture page loads only."));
	}
	_warnIfVolatileIdentityWithoutStableId() {
		if (this._hasWarnedAboutVolatileIdentity || this.config.reuseAnonymousId || this.config.segment || this._inCookielessMode()) return;
		let e = this.config.persistence === "memory" || this.config.persistence === "sessionStorage";
		if (!e && !this.config.disable_persistence || this._hasStableInitialDistinctId) return;
		let t, n, r;
		e ? (t = `persistence is set to '${this.config.persistence}'`, n = this.config.persistence === "memory" ? "on every page load" : "for every new browser tab or window", r = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (t = "persistence is disabled (disable_persistence is true)", n = "on every page load", r = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", `${t} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${n}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${r}`);
	}
	_syncCookielessIdentity() {
		let e = this.persistence;
		if (!e || this._isConsentTransition) return;
		if (this._inCookielessMode()) return void (this.config.cookieless_mode === "on_reject" && this.get_distinct_id() !== "$posthog_cookieless" && (this._sync_opt_out_with_persistence(), this._enterCookielessMode()));
		if (this.get_distinct_id() !== "$posthog_cookieless") return;
		this._is_persistence_disabled() || e.load(!0);
		let t = this.get_distinct_id();
		if (!t || t === "$posthog_cookieless") {
			let t = this.config.get_device_id(Bo());
			this.register({
				distinct_id: t,
				$device_id: t
			}), e.set_property(Si, Ii);
		}
		this._sync_opt_out_with_persistence();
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
		this._botFilterWarned = !1, this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new rf(), this._personProcessingSetOncePropertiesSent = !1, this.version = r.LIB_VERSION, this.__loadExternalDependency = void 0, this._sessionRegisteredPropKeys = /* @__PURE__ */ new Set(), this._sessionRegisteredPropKeysUnsaved = !1, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new Zu(), this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._hasWarnedAboutMissingHistoryAutocapture = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = ef(), this.SentryIntegration = Bc, this.sentryIntegration = (e) => function(e, t) {
			let n = zc(e, t);
			return {
				name: Rc,
				processEvent: (e) => n(e)
			};
		}(this, e), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new Ju(this), this.pageViewManager = new Vc(this), this.rateLimiter = new Hl(this), this.requestRouter = new ld(this), this.consent = new ss(this), this.externalIntegrations = new hd(this);
		let t = e.__defaultExtensionClasses ?? {};
		this.featureFlags = t.featureFlags && new t.featureFlags(this), this.toolbar = t.toolbar && new t.toolbar(this), this.surveys = t.surveys && new t.surveys(this), this.conversations = t.conversations && new t.conversations(this), this.logs = t.logs && new t.logs(this), this.metrics = t.metrics && new t.metrics(this), this.experiments = t.experiments && new t.experiments(this), this.exceptions = t.exceptions && new t.exceptions(this), this.people = {
			set: (e, t, n) => {
				let r = I(e) ? { [e]: t } : e;
				this.setPersonProperties(r), n?.({});
			},
			set_once: (e, t, n) => {
				let r = I(e) ? { [e]: t } : e;
				this.setPersonProperties(void 0, r), n?.({});
			}
		}, this.on("eventCaptured", (e) => U.info(`send "${e?.event}"`, e));
	}
	init(t, n, r) {
		if (r && r !== Zd) {
			let i = Fd[r] ?? new e();
			return i._init(t, n, r), Fd[r] = i, Fd[Zd][r] = i, i;
		}
		return this._init(t, n, r);
	}
	_init(t, n = {}, a) {
		var o;
		let s = I(t) ? t.trim() : "";
		if (!s) return U.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
		if (this.__loaded) return s === this.config?.token ? console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op") : console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${s}', { ... }, 'project2')`), this;
		this.__loaded = !0, this.config = ef(n.defaults), n.debug = this._checkLocalStorageForDebug(n.debug), this._originalUserConfig = n, this._triggered_notifs = [], n.person_profiles ? this._initialPersonProfilesConfig = n.person_profiles : n.process_person && (this._initialPersonProfilesConfig = n.process_person);
		let c = ef(n.defaults), l = nf(n), u = G({}, c, l, {
			name: a,
			token: s
		});
		N(c.rageclick) && N(l.rageclick) && (u.rageclick = G({}, c.rageclick, l.rageclick)), N(c.session_recording) && N(l.session_recording) && (u.session_recording = G({}, c.session_recording, l.session_recording)), this.set_config(u), this.config.on_xhr_error && U.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = n.disable_compression ? void 0 : Ml.GZipJS;
		let d = this._is_persistence_disabled(), f = !this._inCookielessMode();
		if (this.persistence = new jl(this.config, d, !0, f), this.sessionPersistence = this.config.persistence === "sessionStorage" || this.config.persistence === "memory" ? this.persistence : new jl(H(H({}, this.config), {}, { persistence: "sessionStorage" }), d, !1, f), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", this.config.persistence !== "memory" && !d && Y._is_supported()) {
			let e = Y._parse(this._sessionRegisteredPropertiesStorageKey);
			j(e) && e.forEach((e) => {
				I(e) && this._sessionRegisteredPropKeys.add(e);
			});
		} else Y._remove(this._sessionRegisteredPropertiesStorageKey);
		let p = H({}, this.persistence.props), m = H({}, this.sessionPersistence.props);
		this.register({ $initialization_time: (/* @__PURE__ */ new Date()).toISOString() }), this._requestQueue = new Gu((e, t) => this._send_retriable_request(e, t), this.config.request_queue_config), this._retryQueue = new qu(this), this.__request_queue = [];
		let h = this._inCookielessMode();
		h || (this.sessionManager = new ed(this), this.sessionPropsManager = new Xu(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId((e, t, n) => {
			(n != null && n.activityTimeout || n != null && n.sessionPastMaximumLength || n != null && n.crossTabAdoption) && this._clearSessionRegisteredProps();
		})), F(this.get_distinct_id()) || this._hasValidDistinctId() || (this.persistence.syncCookieProperties(), this._hasValidDistinctId() || (this.persistence.unregister(Ko), this.persistence.unregister(Vd))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (U.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout(() => {
			this._extensionInitTimeout = void 0, this._initExtensions(h);
		}, 0)) : (U.info("Initializing extensions synchronously"), this._initExtensions(h)), r.DEBUG = r.DEBUG || this.config.debug, r.DEBUG && U.info("Starting in debug mode", {
			this: this,
			config: n,
			thisC: H({}, this.config),
			p,
			s: m
		}), this.config.identity_distinct_id && !((o = n.bootstrap) != null && o.distinctID) && (n.bootstrap = H(H({}, n.bootstrap), {}, {
			distinctID: this.config.identity_distinct_id,
			isIdentifiedID: !0
		}));
		let g = n.bootstrap?.distinctID;
		if (this._hasStableInitialDistinctId = !!g && !_e(g), n.bootstrap?.distinctID) {
			let e = n.bootstrap.distinctID, t = !F(this.get_distinct_id()) && !this._hasValidDistinctId(), r = t ? void 0 : this.get_distinct_id(), i = this.persistence.get_property(Si);
			if (n.bootstrap.isIdentifiedID && r != null && r !== e && i === "anonymous") this.identify(e);
			else if (n.bootstrap.isIdentifiedID && r != null && r !== e && i === "identified") U.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
			else {
				let r = this.config.get_device_id(Bo()), i = t ? this._getValidStoredDeviceId() : void 0, a = n.bootstrap.isIdentifiedID ? i ?? r : e;
				this.persistence.set_property(Si, n.bootstrap.isIdentifiedID ? Li : Ii), this.register({
					distinct_id: e,
					$device_id: a
				});
			}
		}
		if (h) this.register_once({
			distinct_id: Ai,
			$device_id: null
		}, "");
		else if (!this._hasValidDistinctId()) {
			let e = this.get_distinct_id();
			F(e) || _e(e) || U.warn(`Replacing invalid persisted distinct_id of type ${typeof e} with a new anonymous ID`);
			let t = this.config.get_device_id(Bo());
			this.persistence.syncCookieProperties(), this._hasValidDistinctId() || this.register({
				distinct_id: t,
				$device_id: this._getValidStoredDeviceId() ?? t,
				[Si]: Ii
			});
		}
		let _ = H(H({}, e.__defaultExtensionClasses), this.config.__extensionClasses);
		var v, y;
		return _.exceptions && (this.exceptions = this.exceptions ?? new _.exceptions(this), (v = (y = this.exceptions)._loadSavedSuppressionRules) == null || v.call(y), this._extensions.push(this.exceptions)), _.exceptionObserver && this._extensions.push(this.exceptionObserver = new _.exceptionObserver(this)), K(i, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), { passive: !1 }), K(i, "pageshow", (e) => {
			if (this._isPageUnloading = !1, !this._isShutdown) {
				var t;
				if (e.persisted && this.persistence) {
					let e = this.persistence.get_property(Yr), t = this.persistence.get_property(Si);
					this.persistence.load(), this._processCookieIdentityChange() || e === this.persistence.get_property("distinct_id") && t === this.persistence.get_property("$user_state") || this._processIdentityChange();
				}
				(t = this._retryQueue) == null || t.resume();
			}
		}), n.segment ? Lc(this, () => this._loaded()) : this._loaded(), M(this.config._onCapture) && this.config._onCapture !== Ld && (U.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (e) => this.config._onCapture(e.event, e))), this.config.ip && U.warn("The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or \"Discard IP data\" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information."), this.config.disableDeviceModel || function() {
			return rd.apply(this, arguments);
		}().then((e) => {
			e && this.register({ [Zr]: e });
		}).catch(Ld), this;
	}
	_isSharedExtension(e) {
		let t = e;
		return I(t.name) && M(t.setup);
	}
	_enrollExtension(e, t) {
		var n = this;
		this._isSharedExtension(e) ? t.push(B(function* () {
			try {
				yield e.setup(n._getBrowserClientAdapter());
			} catch (t) {
				U.error(`Failed to set up extension "${e.name}"`, t);
				try {
					yield e.dispose?.call(e);
				} catch (t) {
					U.error(`Failed to dispose extension "${e.name}"`, t);
				}
			}
		})) : this._extensions.push(e);
	}
	_enrollFeatureFlags() {
		var t = this;
		let n = this.config.__extensionClasses?.featureFlags ?? e.__defaultExtensionClasses?.featureFlags;
		var r, i, a;
		if (n) {
			if (this.featureFlags && this.featureFlags instanceof n || ((r = this._featureFlagsReloadingUnsubscribe) == null || r.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new n(this)), M(this.featureFlags.onReloading) && M(this.featureFlags.setup)) {
				if (!this._featureFlagsReloadingUnsubscribe) {
					this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading(() => {
						this._internalEventEmitter.emit("featureFlagsReloading", !0);
					});
					let e = this.featureFlags;
					B(function* () {
						try {
							yield e.setup(t._getBrowserClientAdapter());
						} catch (n) {
							U.error("Failed to set up feature flags", n);
							let r = t._featureFlagsReloadingUnsubscribe;
							t._featureFlagsReloadingUnsubscribe = void 0;
							try {
								r?.();
							} catch (e) {
								U.error("Failed to unsubscribe feature flag reloading", e);
							}
							try {
								yield e.dispose();
							} catch (e) {
								U.error("Failed to dispose feature flags", e);
							}
						}
					})();
				}
			} else (i = (a = this.featureFlags).initialize) == null || i.call(a);
		}
	}
	_initExtensions(t) {
		let n = performance.now(), r = H(H({}, e.__defaultExtensionClasses), this.config.__extensionClasses), i = [];
		r.historyAutocapture && this._extensions.push(this.historyAutocapture = new r.historyAutocapture(this)), this._warnIfHistoryAutocaptureMissing(), r.tracingHeaders && this._extensions.push(this.tracingHeaders = new r.tracingHeaders(this)), r.siteApps && this._extensions.push(this.siteApps = new r.siteApps(this)), r.sessionRecording && !t && this._extensions.push(this.sessionRecording = new r.sessionRecording(this)), r.autocapture && this._enrollExtension(this.autocapture = new r.autocapture(this), i), r.surveys && this._enrollExtension(this.surveys = this.surveys ?? new r.surveys(this), i), r.logs && this._enrollExtension(this.logs = this.logs ?? new r.logs(this), i), r.metrics && this._extensions.push(this.metrics = this.metrics ?? new r.metrics(this)), r.conversations && this._extensions.push(this.conversations = this.conversations ?? new r.conversations(this)), r.productTours && this._extensions.push(this.productTours = new r.productTours(this)), r.heatmaps && this._extensions.push(this.heatmaps = new r.heatmaps(this)), r.webVitalsAutocapture && this._enrollExtension(this.webVitalsAutocapture = new r.webVitalsAutocapture(this), i), r.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new r.deadClicksAutocapture(this, Pc)), r.toolbar && this._extensions.push(this.toolbar = this.toolbar ?? new r.toolbar(this)), r.experiments && this._extensions.push(this.experiments = this.experiments ?? new r.experiments(this)), r.webMCP && this._extensions.push(this.webMCP = this.webMCP ?? new r.webMCP(this));
		let a = this._extensions.length > 0 || i.length > 0;
		this.config.disable_scroll_properties || i.unshift(() => {
			this.scrollManager.startMeasuringScrollPosition();
		}), this._extensions.forEach((e) => {
			e.initialize && i.push(() => {
				var t;
				(t = e.initialize) == null || t.call(e);
			});
		}), i.push(() => {
			if (this._pendingRemoteConfig) {
				let e = this._pendingRemoteConfig;
				this._pendingRemoteConfig = void 0, this._extensions.forEach((t) => t.onRemoteConfig?.call(t, e));
			}
		}), this._processInitTaskQueue(i, n, a);
	}
	_processInitTaskQueue(e, t, n) {
		for (; e.length > 0;) {
			if (this.config.__preview_deferred_init_extensions && performance.now() - t >= 30 && e.length > 0) return void (this._extensionInitTimeout = setTimeout(() => {
				this._extensionInitTimeout = void 0, this._processInitTaskQueue(e, t, n);
			}, 0));
			let r = e.shift();
			if (r) try {
				r();
			} catch (e) {
				U.error("Error initializing extension:", e);
			}
		}
		let r = Math.round(performance.now() - t);
		n && r > 0 ? this.register_for_session({
			[Mi]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
			[Ni]: r
		}) : F(this.sessionPersistence?.props.$sdk_debug_extensions_init_method) && F(this.sessionPersistence?.props.$sdk_debug_extensions_init_time_ms) || (this.unregister_for_session(Mi), this.unregister_for_session(Ni)), this.config.__preview_deferred_init_extensions && U.info(`PostHog extensions initialized (${r}ms)`);
	}
	_onRemoteConfig(e) {
		if (!s || !s.body) return U.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout(() => {
			this._onRemoteConfig(e);
		}, 500);
		if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = e), this._lastRemoteConfig = e, this.compression = void 0, e.ok) {
			var t;
			let n = e.config;
			n.supportedCompression && !this.config.disable_compression && (this.compression = A(n.supportedCompression, Ml.GZipJS) ? Ml.GZipJS : A(n.supportedCompression, Ml.Base64) ? Ml.Base64 : void 0), (t = n.analytics) != null && t.endpoint && (this.analyticsDefaultEndpoint = n.analytics.endpoint);
		}
		this.set_config({ person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : Ri }), this._internalEventEmitter.emit("extensionsRemoteConfig", e), this._extensions.forEach((t) => t.onRemoteConfig?.call(t, e));
	}
	_loaded() {
		try {
			this.config.loaded(this);
		} catch (e) {
			U.critical("`loaded` function failed", e);
		}
		if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && c?.hostname) {
			let e = c.hostname, t = this.config.internal_or_test_user_hostname;
			(typeof t == "string" ? e === t : t.test(e)) && this.setInternalOrTestUser();
		}
		this.config.capture_pageview && setTimeout(() => {
			(this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview();
		}, 1), this._remoteConfigLoader = new Wl(this), this._remoteConfigLoader.load();
	}
	_start_queue_if_opted_in() {
		var e;
		this.is_capturing() && this.config.request_batching && ((e = this._requestQueue) == null || e.enable());
	}
	_dom_loaded() {
		this.is_capturing() && To(this.__request_queue, (e) => this._send_retriable_request(e)), this.__request_queue = [], this._start_queue_if_opted_in();
	}
	_handle_unload() {
		var e, t, n, r, i, a;
		this._isPageUnloading = !0, (e = this.surveys) == null || (t = e.handlePageUnload) == null || t.call(e), (n = this.metrics) == null || n.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(Vi), (r = this.logs) == null || r.flushLogs("sendBeacon"), (i = this._requestQueue) == null || i.unload(), (a = this._retryQueue) == null || a.unload()) : this._shouldCapturePageleave() && this.capture(Vi, null, { transport: "sendBeacon" });
	}
	_send_request(e) {
		Wu(this, e);
	}
	_send_retriable_request(e, t) {
		this._retryQueue ? this._retryQueue.retriableRequest(e, t) : this._send_request(t ? H(H({}, e), {}, { transport: t }) : e);
	}
	_execute_array(e) {
		Id++;
		try {
			let t, n = [], r = [], i = [];
			To(e, (e) => {
				if (e) {
					if (t = e[0], j(t)) i.push(e);
					else if (M(e)) try {
						e.call(this);
					} catch (t) {
						U.error("Error executing queued PostHog call", e, t);
					}
					else j(e) && t === "alias" ? n.push(e) : j(e) && t.indexOf("capture") !== -1 && M(this[t]) ? i.push(e) : r.push(e);
				}
			});
			let a = function(e, t) {
				To(e, function(e) {
					try {
						if (j(e[0])) {
							let n = t;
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
			Id--;
		}
	}
	push(t) {
		if (Id > 0 && j(t) && I(t[0])) {
			let n = e.prototype[t[0]];
			M(n) && n.apply(this, t.slice(1));
		} else this._execute_array([t]);
	}
	get _facebookClickIdChannel() {
		return {
			property: ei,
			persistenceKey: ti,
			cookieName: "_fbc",
			pattern: Jd,
			register: (e, t) => this.persistence?.register({ [ti]: {
				value: e,
				delivered: t
			} }),
			unregister: () => this.persistence?.unregister(ti)
		};
	}
	get _facebookBrowserIdChannel() {
		return {
			property: ni,
			persistenceKey: ri,
			cookieName: "_fbp",
			pattern: Yd,
			register: (e, t) => this.persistence?.register({ [ri]: {
				value: e,
				delivered: t
			} }),
			unregister: () => this.persistence?.unregister(ri)
		};
	}
	_getPersistedMetaIdentifier(e) {
		let t = this.persistence?.get_property(e.persistenceKey);
		return I(t) && e.pattern.test(t) ? {
			value: t,
			delivered: !1
		} : N(t) && I(t.value) && e.pattern.test(t.value) ? {
			value: t.value,
			delivered: !0 === t.delivered
		} : void 0;
	}
	_storeMetaIdentifier(e, t, n) {
		return t === n?.value ? {
			value: t,
			pending: !n.delivered
		} : (e.register(t, !1), {
			value: t,
			pending: !0
		});
	}
	_readMetaCookie(e) {
		if (!this.config.save_campaign_params || this._inCookielessMode()) return;
		let t = No(e.cookieName);
		return I(t) && e.pattern.test(t) ? t : void 0;
	}
	_updateFacebookClickId(e, t, n, r) {
		if (!this.persistence) return;
		let i = this._facebookClickIdChannel, a = this._getPersistedMetaIdentifier(i);
		if (r) return void i.unregister();
		if (n) return I(t) && Jd.test(t) ? this._storeMetaIdentifier(i, t, a) : void i.unregister();
		let o = I(e) && qd.test(e) ? e : void 0, s = this._readMetaCookie(i);
		return s && ((e, t, n) => {
			let r = e.split(".");
			if (t) return r[3] === t;
			if (!n) return !0;
			let i = n.value.split(".");
			return r[3] === i[3] || Number(r[2]) > Number(i[2]);
		})(s, o, a) ? this._storeMetaIdentifier(i, s, a) : o ? a?.value.split(".")[3] === o ? {
			value: a.value,
			pending: !a.delivered
		} : this._storeMetaIdentifier(i, `fb.1.${Date.now()}.${o}`, a) : a ? {
			value: a.value,
			pending: !a.delivered
		} : void 0;
	}
	_updateFacebookBrowserId(e, t, n) {
		if (!this.persistence) return;
		let r = this._facebookBrowserIdChannel, i = this._getPersistedMetaIdentifier(r);
		if (n) return void r.unregister();
		if (t) return I(e) && Yd.test(e) ? this._storeMetaIdentifier(r, e, i) : void r.unregister();
		let a = this._readMetaCookie(r);
		return a ? this._storeMetaIdentifier(r, a, i) : i ? {
			value: i.value,
			pending: !i.delivered
		} : void 0;
	}
	_markMetaIdentifiersDelivered(e) {
		if (!this.persistence) return;
		let t = ({ channel: e, value: t }) => {
			let n = this._getPersistedMetaIdentifier(e);
			return n?.value === t && !n.delivered;
		}, n = e.filter(t);
		n.length && (this.persistence.refreshMetaIdentifiers(), n.filter(t).forEach(({ channel: e, value: t }) => e.register(t, !0)));
	}
	capture(e, t, n) {
		return this._captureEvent(e, t, n);
	}
	_captureEvent(e, t, n, r) {
		var i, a, o;
		if (!(this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue)) return void U.uninitializedWarning("posthog.capture");
		if (!this.is_capturing()) return void U.info(`Event "${e}" was not captured because capturing is disabled (opted out or consent pending).`);
		if (F(e) || !I(e)) return void U.error("No event name provided to posthog.capture");
		if (this._syncCookielessIdentity(), e === "$snapshot" && this._inCookielessMode()) return;
		let s = !this.config.opt_out_useragent_filter && this._is_bot();
		if (s && !this.config.__preview_capture_bot_pageviews) return this._botFilterWarned || (this._botFilterWarned = !0, console.warn("[PostHog.js] Events are being dropped because the user agent looks like a bot. Set `opt_out_useragent_filter: true` to capture them, e.g. in end-to-end tests. Note that logs from `captureLog` are not subject to this filter.")), void U.info(`Event "${e}" was not captured because the user agent looks like a bot. Set \`opt_out_useragent_filter: true\` to capture it.`);
		let c = n?.skip_client_rate_limiting ? void 0 : this.rateLimiter.clientRateLimitContext();
		if (c?.isRateLimited) return void U.critical("This capture call is ignored due to client rate limiting.");
		t != null && t.$current_url && !I(t?.$current_url) && (U.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), t == null || delete t.$current_url), e !== "$exception" || n != null && n._originatedFromCaptureException || U.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.persistence.syncCookieProperties();
		let l = this._processCookieIdentityChange();
		if (r && l && this.persistence.get_property("$user_state") === "anonymous") return;
		let u;
		this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (u = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
		let d = /* @__PURE__ */ new Date(), f = n?.timestamp || d, p = Gt(n?.uuid, Bo);
		r && !0 === r.$process_person_profile && this._hasPersonProcessing() && this._requirePersonProcessing("_calculate_event_properties");
		let m = {
			uuid: p,
			event: e,
			properties: r ?? this._calculateEventProperties(e, t || {}, f, p, !1, !0)
		}, h = (i = this.featureFlags) == null || (a = i.flagEventCapture) == null ? void 0 : a.call(i, t);
		if (h && (W(h.omit, (e) => {
			delete m.properties[e];
		}), !1 === h.resolved?.call(h, m.properties))) return;
		e === "$pageview" && this.config.__preview_capture_bot_pageviews && s && (m.event = "$bot_pageview", m.properties.$browser_type = "bot"), c && (m.properties.$lib_rate_limit_remaining_tokens = c.remainingTokens);
		let g = e === "$feature_flag_called" && !1 === m.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
		n != null && n.$set && !g && (m.$set = n?.$set);
		let _ = N(t?.$set) ? t.$set : void 0, v = j(t?.$unset) ? t.$unset : [], y = n?.$unset || [], b = (e) => {
			var t;
			let r = !!n?.$set && e in n.$set;
			return {
				hasProvided: r || !!_ && e in _,
				provided: r ? n == null || (t = n.$set) == null ? void 0 : t[e] : _?.[e],
				unset: v.indexOf(e) !== -1 || y.indexOf(e) !== -1
			};
		};
		this.persistence.refreshMetaIdentifiersBeforeCapture();
		let x = b(ei), S = b(ni), C = [{
			channel: this._facebookClickIdChannel,
			hasProvided: x.hasProvided,
			update: this._updateFacebookClickId(u?.fbclid, x.provided, x.hasProvided, x.unset)
		}, {
			channel: this._facebookBrowserIdChannel,
			hasProvided: S.hasProvided,
			update: this._updateFacebookBrowserId(S.provided, S.hasProvided, S.unset)
		}];
		for (let { channel: e, hasProvided: t, update: n } of C) n && !0 === m.properties.$process_person_profile && n.pending && !t && !g && (m.$set = H({ [e.property]: n.value }, m.$set));
		let w = n?.$unset;
		w && (m.$unset = w);
		let T = g || r && !1 === m.properties.$process_person_profile ? void 0 : this._calculate_set_once_properties(n?.$set_once, e !== Ui, e === Hi);
		if (T && (m.$set_once = T), n != null && n._noTruncate || (E = this.config.properties_string_max_length, m = function(e, t) {
			let n = /* @__PURE__ */ new Set();
			return function e(r, i) {
				if (r !== Object(r)) return t ? t(r) : r;
				if (n.has(r)) return;
				let a;
				if (n.add(r), j(r)) a = [], To(r, (t) => {
					a.push(e(t));
				});
				else {
					let t = {};
					W(we(r) ? ko(r) : r, (r, i) => {
						n.has(r) || (t[i] = e(r, i));
					}), a = t;
				}
				return a;
			}(e);
		}(m, (e) => I(e) ? e.slice(0, E) : e)), m.timestamp = f, F(n?.timestamp) || (m.properties.$event_time_override_provided = !0, m.properties.$event_time_override_system_time = d), g && (m.properties = ((e, t = []) => {
			let n = {}, r = (t) => {
				e[t] !== void 0 && (n[t] = e[t]);
			};
			return qi.forEach(r), t.forEach(r), n;
		})(m.properties, h ? Xd.concat(h.keep) : Xd)), e === Fl.DISMISSED || e === Fl.SENT) {
			let n = t?.[Il.SURVEY_ID], r = t?.[Il.SURVEY_ITERATION];
			ud({
				id: n,
				current_iteration: r
			}), m.$set = H(H({}, m.$set), {}, { [en({
				id: n,
				current_iteration: r
			}, e === Fl.SENT ? "responded" : "dismissed")]: !0 });
		} else e === Fl.SHOWN && (m.$set = H(H({}, m.$set), {}, { [Il.SURVEY_LAST_SEEN_DATE]: (/* @__PURE__ */ new Date()).toISOString() }));
		var E;
		if (e === zl.SHOWN) {
			let e = t?.[Bl.TOUR_TYPE];
			e && (m.$set = H(H({}, m.$set), {}, { [`${Bl.TOUR_LAST_SEEN_DATE}/${e}`]: (/* @__PURE__ */ new Date()).toISOString() }));
		}
		let ee = H(H({}, m.properties.$set), m.$set), D = this.persistence.get_property("$stored_person_properties") || {};
		if (Object.keys(ee).some((e) => D[e] !== ee[e]) && this.setPersonPropertiesForFlags(ee), !R(this.config.before_send)) {
			let e = this._runBeforeSend(m, h?.failed);
			if (!e) return;
			m = e, m.uuid = Gt(m.uuid, Bo);
		}
		if (e === "$$heatmap" && this.heatmaps?.filterHeatmapEvent) {
			let e = this.heatmaps.filterHeatmapEvent(m);
			if (!e) return;
			m = e;
		}
		this.sessionRecording && !this.sessionRecording.isReplayOff && !this._replayDebugPropertiesPaused && Kd(e) && (this._replayDebugPropertiesPaused = !0, setTimeout(() => this._replayDebugPropertiesPaused = !1, 3e4));
		let O = [];
		C.forEach(({ channel: e, update: t }) => {
			let n = m.$set?.[e.property] ?? (N(m.properties?.$set) ? m.properties.$set[e.property] : void 0);
			t != null && t.pending && n === t.value && O.push({
				channel: e,
				value: t.value
			});
		}), this._internalEventEmitter.emit("eventCaptured", m);
		let k = n?._url ?? this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint), te = n?._batchKey === "recordings" || /\/s\/(?:\?|$)/.test(k), ne = H(H(H({
			method: "POST",
			url: k,
			data: m,
			compression: "best-available",
			preferSyncCompression: n?.send_instantly,
			timestampMode: te ? "body" : "capture-body",
			batchKey: n?._batchKey
		}, te && m.properties?.$session_id ? { batchGroup: m.properties.$session_id + (m.properties.$window_id ? `-${m.properties.$window_id}` : "") } : {}), n?.transport ? { transport: n.transport } : {}), O.length ? {
			fireCallbackOnDrop: !0,
			callback: (e) => {
				e.statusCode >= 200 && 300 > e.statusCode && this._markMetaIdentifiersDelivered(O);
			}
		} : {});
		if (!this.config.request_batching || n && !n?._batchKey || n?.send_instantly) {
			let e;
			!ne.transport && !ne.callback && P(this.config.request_headers ?? {}) && this._isPageUnloading && (e = "sendBeacon"), this._send_retriable_request(ne, e);
		} else this._requestQueue.enqueue(ne);
		return (o = this.featureFlags) == null || o.sendFlagCallsPendingCapture(), m;
	}
	_addCaptureHook(e) {
		return this.on("eventCaptured", (t) => e(t.event, t));
	}
	getExtension(e) {
		return this._browserClientAdapter?.getExtension(e);
	}
	_getBrowserClientAdapter() {
		return this._browserClientAdapter ??= new Pd(this);
	}
	_registerExtensionEventProperties(e) {
		this._extensionEventPropertyProducers.push(e);
		let t = !0;
		return () => {
			if (!t) return;
			t = !1;
			let n = this._extensionEventPropertyProducers.indexOf(e);
			n !== -1 && this._extensionEventPropertyProducers.splice(n, 1);
		};
	}
	_processCookieIdentityChange(e = !0) {
		return !!this.persistence?.consumeCookieIdentityChange() && (this._processIdentityChange(e), !0);
	}
	_processIdentityChange(e = !0) {
		var t, n, r;
		this._cachedPersonProperties = null, this.persistence?.get_property("$user_state") === "anonymous" && ((n = this.sessionPersistence) == null || n.clear(), (r = this.exceptionObserver) == null || r.reset(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), (t = this.featureFlags) == null || t.reset(), e && this.reloadFeatureFlags();
	}
	calculateEventProperties(e, t, n, r, i) {
		return this._calculateEventProperties(e, t, n, r, i, !1);
	}
	_calculateEventProperties(e, t, r, a, o, l = !1) {
		if (r ||= /* @__PURE__ */ new Date(), !this.persistence || !this.sessionPersistence) return t;
		this._syncCookielessIdentity(), l || (this.persistence.syncCookieProperties(), this._processCookieIdentityChange());
		let u = o ? void 0 : this.persistence.remove_event_timer(e), d = H({}, t);
		if (d.token = this.config.token, d.$config_defaults = this.config.defaults === "latest" ? Qd : this.config.defaults, this._inCookielessMode() && (d[ji] = !0), e === "$snapshot") {
			let e = H(H({}, this.persistence.properties()), this.sessionPersistence.properties());
			return d.distinct_id = e.distinct_id, (!I(d.distinct_id) && !z(d.distinct_id) || _e(d.distinct_id)) && U.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), d;
		}
		let f = function(e, t, r, a = !1) {
			var o, s, l;
			if (!p) return {};
			let u = e ? [...Zc, ...t || []] : [], [d, f] = Nt(p), [m, h] = function(e) {
				for (let t = 0; Lt.length > t; t++) {
					let [n, r, i] = Lt[t], a = e.match(n);
					if (a) return [r, (i && e.match(i) || a)?.[1] || ""];
				}
				return ["", ""];
			}(p), g = function() {
				return ("u" > typeof navigator ? navigator : void 0)?.brave ? { brave: !0 } : {};
			}(), _ = {};
			F(r) || (_.detectGoogleSearchApp = r);
			let v = {}, y = (o = navigator) == null || (o = o.userAgentData) == null ? void 0 : o.platform, b = navigator?.maxTouchPoints, x = i == null || (s = i.screen) == null ? void 0 : s.width, S = i == null || (l = i.screen) == null ? void 0 : l.height, C = i?.devicePixelRatio;
			F(y) || (v.userAgentDataPlatform = y), F(b) || (v.maxTouchPoints = b), F(x) || (v.screenWidth = x), F(S) || (v.screenHeight = S), F(C) || (v.devicePixelRatio = C);
			let w = G(Oo({
				$os: d,
				$os_version: f,
				$browser: kt(p, navigator.vendor, g, _),
				$webview_app: m,
				$webview_app_version: h,
				$device: Pt(p),
				$device_type: Ft(p, v),
				$timezone: Kc(),
				$timezone_offset: _l()
			}), {
				$current_url: Qc(a ? qt(c?.href) : c?.href, u, Jc),
				$host: c?.host,
				$pathname: c?.pathname,
				$raw_user_agent: p.length > 1e3 ? p.substring(0, 997) + "..." : p,
				$browser_version: jt(p, navigator.vendor, g, _),
				$browser_language: dl(),
				$browser_language_prefix: fl(),
				$screen_height: i?.screen.height,
				$screen_width: i?.screen.width,
				$viewport_height: i?.innerHeight,
				$viewport_width: i?.innerWidth,
				$lib: n.LIB_NAME,
				$lib_version: n.LIB_VERSION,
				$insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
				$time: Date.now() / 1e3
			});
			return n.SDK_DIST_CHANNEL && (w.$sdk_dist_channel = n.SDK_DIST_CHANNEL), w;
		}(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
		if (this.sessionManager) {
			let { sessionId: e, windowId: t } = this.sessionManager.checkAndGetSessionAndWindowId(o, r.getTime(), !0);
			d.$session_id = e, d.$window_id = t;
		}
		let m, h;
		this.sessionPropsManager && G(d, this.sessionPropsManager.getSessionProps());
		try {
			if (this.sessionRecording) {
				let t = this.sessionRecording.sdkDebugProperties, n = !this._replayDebugPropertiesPaused && Kd(e);
				for (let e in t) (n || A(Wd, e)) && (d[e] = t[e]);
			}
			m = this._retryQueue?.length;
		} catch (e) {
			d.$sdk_debug_error_capturing_properties = String(e);
		}
		if (this.requestRouter.region === ad && (d.$lib_custom_api_host = this.config.api_host), h = e !== "$pageview" || o ? e !== "$pageleave" || o ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(r) : this.pageViewManager.doPageView(r, a), d = G(d, h), e === "$pageview" && s && (d.title = s.title), !F(u)) {
			let e = r.getTime() - u;
			d.$duration = parseFloat((e / 1e3).toFixed(3));
		}
		p && this.config.opt_out_useragent_filter && (d.$browser_type = this._is_bot() ? "bot" : "browser");
		let g = this.persistence.properties(), _ = this.sessionPersistence.properties(), v = d.$groups, y = g.$groups;
		N(v) && !P(v) && (d.$groups = H(H({}, N(y) ? y : {}), v)), W(["$referrer", "$referring_domain"], (e) => {
			e in g && delete _[e];
		});
		let b = {};
		if (this._extensionEventPropertyProducers.length > 0) for (let e of this._extensionEventPropertyProducers.slice()) try {
			G(b, e());
		} catch (e) {
			U.error("Failed to produce browser extension event properties", e);
		}
		d = G({}, f, g, _, H(H({}, b), d)), m ? d.$sdk_debug_retry_queue_size = m : delete d.$sdk_debug_retry_queue_size, d.$is_identified = this._isIdentified(), j(this.config.property_denylist) ? W(this.config.property_denylist, function(e) {
			delete d[e];
		}) : U.error(Ud + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
		let x = this.config.sanitize_properties;
		x && (U.error(Hd), d = x(d, e));
		let S = this._hasPersonProcessing();
		return d.$process_person_profile = S, S && !o && this._requirePersonProcessing("_calculate_event_properties"), d;
	}
	_calculate_set_once_properties(e, t = !0, n = !1) {
		if (!this.persistence || !this._hasPersonProcessing() || this._personProcessingSetOncePropertiesSent && !n) return e;
		let r = G({}, this.persistence.get_initial_props(), this.sessionPropsManager?.getSetOnceProps() || {}, e || {}), i = this.config.sanitize_properties;
		return i && (U.error(Hd), r = i(r, "$set_once")), t && (this._personProcessingSetOncePropertiesSent = !0), P(r) ? void 0 : r;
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
		let n = this.sessionPersistence?.register(e), r = this._sessionRegisteredPropKeys.size;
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
		if (this._sessionRegisteredPropKeysUnsaved = !1, !this._sessionRegisteredPropertiesStorageKey) return;
		if (this.config.persistence === "memory" || this.sessionPersistence?._disabled || !Y._is_supported()) return void Y._remove(this._sessionRegisteredPropertiesStorageKey);
		let e = [];
		this._sessionRegisteredPropKeys.forEach((t) => e.push(t)), e.length > 0 ? this._sessionRegisteredPropKeysUnsaved = !Y._set(this._sessionRegisteredPropertiesStorageKey, e) : Y._remove(this._sessionRegisteredPropertiesStorageKey);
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
	getEarlyAccessFeatures(e, t = !1, n) {
		return this.featureFlags?.getEarlyAccessFeatures(e, t, n);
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
			error: Bd
		}), () => {});
	}
	onSessionId(e) {
		return this.sessionManager?.onSessionId(e) ?? (() => {});
	}
	getSurveys(e, t = !1) {
		this.surveys ? this.surveys.getSurveys(e, t) : e([], {
			isLoaded: !1,
			error: Bd
		});
	}
	getActiveMatchingSurveys(e, t = !1) {
		this.surveys ? this.surveys.getActiveMatchingSurveys(e, t) : e([], {
			isLoaded: !1,
			error: Bd
		});
	}
	onActiveMatchingSurveysChanged(e) {
		return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(e) : (e([], {
			isLoaded: !1,
			error: Bd
		}), () => {});
	}
	renderSurvey(e, t) {
		var n;
		(n = this.surveys) == null || n.renderSurvey(e, t);
	}
	displaySurvey(e, t = fd) {
		var n;
		(n = this.surveys) == null || n.displaySurvey(e, t);
	}
	cancelPendingSurvey(e) {
		var t;
		(t = this.surveys) == null || t.cancelPendingSurvey(e);
	}
	canRenderSurvey(e) {
		return this.surveys?.canRenderSurvey(e) ?? {
			visible: !1,
			disabledReason: Bd
		};
	}
	canRenderSurveyAsync(e, t = !1) {
		return this.surveys?.canRenderSurveyAsync(e, t) ?? Promise.resolve({
			visible: !1,
			disabledReason: Bd
		});
	}
	_hasValidDistinctId() {
		let e = this.get_distinct_id();
		return z(e) ? isFinite(e) : !(!I(e) || _e(e)) && (e === "$posthog_cookieless" ? this._inCookielessMode() : !Rd(e));
	}
	_getValidStoredDeviceId() {
		let e = this.get_property("$device_id");
		return I(e) && !_e(e) ? e : void 0;
	}
	_validateIdentifyId(e) {
		return !e || _e(e) ? (U.critical("Unique user id has not been set in posthog.identify"), !1) : e === "$posthog_cookieless" ? (U.critical(`The string "${e}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !Rd(e) || (U.critical(`The string "${e}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1);
	}
	identify(e, t, n) {
		if (!this.__loaded || !this.persistence) return U.uninitializedWarning("posthog.identify");
		if (z(e) && (e = e.toString(), U.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(e) || !this._requirePersonProcessing("posthog.identify")) return;
		this._syncCookielessIdentity();
		let r = this.get_distinct_id(), i = this.persistence.syncCookieProperties() && this.get_distinct_id() !== r, a = this._processCookieIdentityChange(!1), o = this.persistence._beginCookieSyncSuppression(), s = !1;
		try {
			let r = this.get_distinct_id();
			this.register({ $user_id: e }), this.get_property("$device_id") || this.register_once({
				$had_persisted_distinct_id: !0,
				$device_id: r
			}, ""), e !== r && e !== this.get_property("__alias") && (this.unregister(Qr), this.register({ distinct_id: e }));
			let o = (this.persistence.get_property("$user_state") || "anonymous") === Ii, u = e !== r, d = !u && o;
			var c;
			if (u && !o && ((c = this.sessionRecording) == null || c.discardHeldDataOnStop()), u && o) {
				var l;
				let i = this.config.reuseAnonymousId ? { distinct_id: e } : {
					distinct_id: e,
					$anon_distinct_id: r
				};
				this.persistence.set_property(Si, Li), this.setPersonPropertiesForFlags({
					$set: t || {},
					$set_once: n || {}
				}, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", i, {
					$set: t || {},
					$set_once: n || {}
				}) && (this._cachedPersonProperties = id(e, t, n)), (l = this.featureFlags) == null || l.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : r);
			} else if (d) {
				this.persistence.set_property(Si, Li);
				let r = t || {}, i = n || {};
				this.setPersonPropertiesForFlags({
					$set: r,
					$set_once: i
				}, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
					$set: r,
					$set_once: i
				}) && (this._cachedPersonProperties = id(e, t, n));
			} else (t || n) && this.setPersonProperties(t, n);
			u || i || a ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(ee)) : d && (t || n) && this.reloadFeatureFlags(), s = !0;
		} finally {
			o && this.persistence._endCookieSyncSuppression(s);
		}
	}
	setPersonProperties(e, t) {
		if (!e && !t || !this._requirePersonProcessing("posthog.setPersonProperties")) return;
		let n = id(this.get_distinct_id(), e, t);
		this._cachedPersonProperties === n ? U.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.") : (this.setPersonPropertiesForFlags({
			$set: e || {},
			$set_once: t || {}
		}, !0), this.capture("$set", {
			$set: e || {},
			$set_once: t || {}
		}) && (this._cachedPersonProperties = n));
	}
	unsetPersonProperties(e) {
		var t;
		let n = (j(e) ? e : [e]).filter((e) => I(e) && e.length > 0);
		n.length !== 0 && this._requirePersonProcessing("posthog.unsetPersonProperties") && ((t = this.featureFlags) == null || t.unsetPersonPropertiesForFlags(n, !0), this.capture("$set", { $unset: n }), this._cachedPersonProperties = null);
	}
	group(e, t, n) {
		var r;
		if (!e || !t) return void U.error("posthog.group requires a group type and group key");
		(r = this.persistence) == null || r.syncCookieProperties(), this._processCookieIdentityChange();
		let i = this.getGroups(), a = i[e] !== t;
		if (a && this.resetGroupPropertiesForFlags(e), this.register({ $groups: H(H({}, i), {}, { [e]: t }) }), (a || n) && this._hasPersonProcessing()) {
			let r = {
				$group_type: e,
				$group_key: t
			};
			n && (r.$group_set = n), this.capture(Ui, r);
		}
		n && this.setGroupPropertiesForFlags({ [e]: n }), a && !n && this.reloadFeatureFlags();
	}
	resetGroups() {
		this.register({ $groups: {} }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags();
	}
	setPersonPropertiesForFlags(e, t = !0) {
		var n;
		(n = this.featureFlags) == null || n.setPersonPropertiesForFlags(e, t);
	}
	resetPersonPropertiesForFlags(e = !0) {
		var t;
		(t = this.featureFlags) == null || t.resetPersonPropertiesForFlags(e);
	}
	setGroupPropertiesForFlags(e, t = !0) {
		var n;
		this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && ((n = this.featureFlags) == null || n.setGroupPropertiesForFlags(e, t));
	}
	resetGroupPropertiesForFlags(e) {
		var t;
		(t = this.featureFlags) == null || t.resetGroupPropertiesForFlags(e);
	}
	reset(e) {
		let t = ye(e) ? e : e?.resetDeviceID, n = ye(e) || e == null ? void 0 : e.bootstrap;
		this._reset(t, !1, n);
	}
	_reset(e, t = !1, n) {
		var r, i, a, o, s, c;
		if (U.info("reset"), !this.__loaded) return U.uninitializedWarning("posthog.reset");
		let l = n?.sessionID;
		this.config.bootstrap = n || this._originalUserConfig?.bootstrap || {}, (r = this.featureFlags) == null || (i = r.updateConfig) == null || i.call(r, this.config, this._shouldDisableFlags());
		let u = this.get_property(Xr), d = this.get_property(Zr), f = this.get_property(xr);
		(a = this.sessionRecording) == null || a.flushBeforeIdentityReset();
		let p = this.is_capturing(), m = this.has_opted_out_capturing();
		(o = this.exceptionObserver) == null || o.reset(), t || this.consent.reset(), t || !p || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
		let h = (s = this.persistence) == null || (c = s._beginCookieSyncSuppression) == null ? void 0 : c.call(s), g = this._isConsentTransition;
		this._isConsentTransition = g || t;
		let _ = !1;
		try {
			var v, y, b, x, S, C, w, T, E, ee, D, O;
			if ((v = this.persistence) == null || v.clear(), (y = this.sessionPersistence) == null || y.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), F(f) || (ee = this.persistence) == null || ee.register({ $session_recording_remote_config: f }), (b = this.surveys) == null || b.reset(), (x = this.featureFlags) == null || x.reset(), (S = this.conversations) == null || S.reset(), (C = this.logs) == null || C.reset(), (w = this.metrics) == null || w.reset(), (T = this.persistence) == null || T.set_property("$user_state", "anonymous"), (E = this.sessionManager) == null || E.resetSessionId(), this._cachedPersonProperties = null, this.config.cookieless_mode === "always") this.register_once({
				distinct_id: Ai,
				$device_id: null
			}, "");
			else {
				let t = this.config.get_device_id(Bo());
				this.register_once({
					distinct_id: t,
					$device_id: e ? t : u
				}, ""), e || F(d) || this.register({ [Zr]: d });
			}
			if (this.register({ $last_posthog_reset: (/* @__PURE__ */ new Date()).toISOString() }, 1), n && (n.distinctID && !this._inCookielessMode() && ((O = this.persistence) == null || O.set_property("$user_state", n.isIdentifiedID ? "identified" : "anonymous"), this.register({ distinct_id: n.distinctID })), (D = this.featureFlags) == null || D.initialize(), !R(l) && !this.sessionManager?.setBootstrapSessionId(l, !0))) {
				let e = H({}, n);
				delete e.sessionID, this.config.bootstrap = e;
			}
			delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, _ = !0;
		} finally {
			var k, te;
			this._isConsentTransition = g, h && ((k = this.persistence) == null || (te = k._endCookieSyncSuppression) == null || te.call(k, _));
		}
		var ne;
		this._lastRemoteConfig && ((ne = this.conversations) == null || ne.onRemoteConfig(this._lastRemoteConfig)), !t && m && this._startReplayIfConsentAllows(), this.reloadFeatureFlags();
	}
	shutdown(e) {
		var t = this;
		return B(function* () {
			if (!t.__loaded) return void U.uninitializedWarning("posthog.shutdown");
			t._isShutdown = !0, clearTimeout(t._extensionInitTimeout), t._extensionInitTimeout = void 0;
			let e = t._featureFlagsReloadingUnsubscribe;
			t._featureFlagsReloadingUnsubscribe = void 0;
			for (let n of [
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
			]) try {
				let e = n();
				e && M(e.then) && e.then(void 0, (e) => {
					U.error("Error during shutdown", e);
				});
			} catch (e) {
				U.error("Error during shutdown", e);
			}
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
		let { sessionId: t, sessionStartTimestamp: n } = this.sessionManager.checkAndGetSessionAndWindowId(!0), r = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${t}`);
		if (e?.withTimestamp && n) {
			let t = e.timestampLookBack ?? 10;
			if (!n) return r;
			r += `?t=${Math.max(Math.floor(((/* @__PURE__ */ new Date()).getTime() - n) / 1e3) - t, 0)}`;
		}
		return r;
	}
	alias(e, t) {
		return e === this.get_property("$people_distinct_id") ? (U.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (F(t) && (t = this.get_distinct_id()), e === t ? (U.warn("alias matches current distinct_id - skipping api call."), this.identify(e), -1) : (this._register_single(Qr, e), this.capture("$create_alias", {
			alias: e,
			distinct_id: t
		}))) : void 0;
	}
	set_config(e) {
		let t = H({}, this.config);
		if (N(e)) {
			var n, i, a, o, s, c, l, u, d, f, p, m, h, g;
			let x = nf(e);
			G(this.config, x);
			let S = this._is_persistence_disabled();
			if (this.persistence) {
				let e = this.config.persistence === "sessionStorage" || this.config.persistence === "memory";
				var _, v;
				if (e && this.sessionPersistence !== this.persistence && ((_ = this.sessionPersistence) == null || _.remove(), (v = this.sessionPersistence) == null || v.destroy()), this.persistence.update_config(this.config, t, S), e) this.sessionPersistence = this.persistence;
				else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new jl(H(H({}, this.config), {}, { persistence: "sessionStorage" }), S, !1);
				else {
					var y;
					(y = this.sessionPersistence) == null || y.update_config(H(H({}, this.config), {}, { persistence: "sessionStorage" }), H(H({}, t), {}, { persistence: "sessionStorage" }), S);
				}
			}
			let C = this._checkLocalStorageForDebug(this.config.debug);
			var b;
			ye(C) && (this.config.debug = C), ye(this.config.debug) && (this.config.debug ? (r.DEBUG = !0, J._is_supported() && J._set("ph_debug", !0), U.info("set_config", {
				config: e,
				oldConfig: t,
				newConfig: H({}, this.config)
			})) : (r.DEBUG = !1, J._is_supported() && J._remove("ph_debug"))), (n = this.featureFlags) == null || (i = n.updateConfig) == null || i.call(n, this.config, this._shouldDisableFlags()), (a = this.exceptionObserver) == null || a.onConfigChange(x, t), (o = this.exceptions) == null || o.onConfigChange(), (s = this.metrics) == null || s.onConfigChange(), (c = this.webMCP) == null || c.startIfEnabled(), (l = this.sessionRecording) == null || l.startIfEnabledOrStop(), (u = this.tracingHeaders) == null || u.startIfEnabledOrStop(), (d = this.autocapture) == null || d.startIfEnabled(), (f = this.heatmaps) == null || f.startIfEnabled(), ("capture_pageview" in e || "disable_capture_url_hashes" in e) && ((b = this.historyAutocapture) == null || b.startIfEnabledOrStop()), (p = this.exceptionObserver) == null || p.startIfEnabledOrStop(), (m = this.deadClicksAutocapture) == null || m.startIfEnabledOrStop(), (h = this.surveys) == null || h.loadIfEnabled(), this._sync_opt_out_with_persistence(), (g = this.externalIntegrations) == null || g.startIfEnabledOrStop(), !t.segment && this.config.segment && this.persistence && Lc(this, Ld, !1);
		}
	}
	_overrideSDKInfo(e, t) {
		r.LIB_NAME = e, r.LIB_VERSION = t;
	}
	startSessionRecording(e) {
		let t = !0 === e, n = {
			sampling: t || !!e?.sampling,
			linked_flag: t || !!e?.linked_flag,
			url_trigger: t || !!e?.url_trigger,
			event_trigger: t || !!e?.event_trigger
		};
		var r, i, a, o, s;
		Object.values(n).some(Boolean) && ((r = this.sessionManager) == null || r.checkAndGetSessionAndWindowId(), n.sampling && ((i = this.sessionRecording) == null || i.overrideSampling()), n.linked_flag && ((a = this.sessionRecording) == null || a.overrideLinkedFlag()), n.url_trigger && ((o = this.sessionRecording) == null || o.overrideTrigger("url")), n.event_trigger && ((s = this.sessionRecording) == null || s.overrideTrigger("event"))), this.set_config({ disable_session_recording: !1 });
	}
	stopSessionRecording() {
		this.set_config({ disable_session_recording: !0 });
	}
	sessionRecordingStarted() {
		return !!this.sessionRecording?.started;
	}
	captureException(e, t) {
		try {
			if (!this.exceptions) return;
			let n = this.exceptions.buildProperties(e, {
				handled: !0,
				syntheticException: /* @__PURE__ */ Error("PostHog syntheticException")
			});
			return this.exceptions.sendExceptionEvent(H(H({}, n), t));
		} catch {
			return;
		}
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
		let e = this.config.name ?? Zd;
		return e !== Zd && (e = "posthog." + e), e;
	}
	_isIdentified() {
		return this.persistence?.get_property("$user_state") === "identified" || this.sessionPersistence?.get_property("$user_state") === "identified";
	}
	_hasPersonProcessing() {
		var e, t;
		return !(this.config.person_profiles === "never" || this.config.person_profiles === "identified_only" && !this._isIdentified() && P(this.getGroups()) && !((e = this.persistence) != null && (e = e.props) != null && e.__alias) && !((t = this.persistence) != null && (t = t.props) != null && t.$epp));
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
		return this.config.person_profiles === "never" ? (U.error(e + " was called, but process_person is set to \"never\". This call will be ignored."), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(ki, !0), !0);
	}
	_is_persistence_disabled() {
		if (this.config.cookieless_mode === "always") return !0;
		let e = this.consent.isOptedOut();
		return this.config.disable_persistence || e && !(!this.config.opt_out_persistence_by_default && this.config.cookieless_mode !== "on_reject");
	}
	_sync_opt_out_with_persistence() {
		let e = this._is_persistence_disabled();
		var t, n, r, i, a;
		return this.is_capturing() || ((t = this.logs) == null || t._onOptOut(), (n = this.heatmaps) == null || n.discardPending(), (r = this.exceptionObserver) == null || r.reset()), this.persistence?._disabled !== e && ((i = this.persistence) == null || i.set_disabled(e)), this.sessionPersistence?._disabled !== e && ((a = this.sessionPersistence) == null || a.set_disabled(e)), this._persistSessionRegisteredPropKeys(), e;
	}
	opt_in_capturing(t) {
		var n, r, i;
		if (this.config.cookieless_mode === "always") return void U.warn(zd);
		if (this._inCookielessMode()) {
			var a, o, s;
			(a = this.sessionRecording) == null || a.dispose({ discardBufferedEvents: !0 }), this._reset(!0, !0), (o = this.sessionManager) == null || o.destroy(), (s = this.pageViewManager) == null || s.destroy(), this.sessionManager = new ed(this), this.pageViewManager = new Vc(this), this.persistence && (this.sessionPropsManager = new Xu(this, this.sessionManager, this.persistence));
			let t = this.config.__extensionClasses?.sessionRecording ?? e.__defaultExtensionClasses?.sessionRecording;
			var c, l;
			t && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new t(this)), this._lastRemoteConfig && ((c = this.sessionRecording) == null || (l = c.onRemoteConfig) == null || l.call(c, this._lastRemoteConfig)));
		}
		let u = this.consent.consent === 1;
		var d, f, p;
		u ? this._syncCookielessIdentity() : (d = this.heatmaps) == null || d.discardPending(), this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), (n = this.sessionRecording) == null || n.startIfEnabledOrStop(), this.config.cookieless_mode == "on_reject" && ((f = this.surveys) == null || f.loadIfEnabled(), (p = this.conversations) == null || p.loadIfEnabled()), u || !F(t?.captureEventName) && !(t != null && t.captureEventName) || this.capture(t?.captureEventName ?? "$opt_in", t?.captureProperties, { send_instantly: !0 }), (r = this.persistence) == null || r.syncCookieProperties(), this._processCookieIdentityChange(), (i = this.featureFlags) == null || i.sendFlagCallsPendingCapture(), this.config.capture_pageview && this._captureInitialPageview();
	}
	opt_out_capturing() {
		var e;
		if (this.config.cookieless_mode !== "always") {
			if (this.config.cookieless_mode !== "on_reject" && !this.has_opted_out_capturing()) try {
				var t;
				(t = this.sessionRecording) == null || t.stopBeforeOptOut();
			} catch (e) {
				U.error("could not hand over session recording data before opting out", e);
			}
			var n;
			(e = this.exceptionObserver) == null || e.reset(), this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), this.config.cookieless_mode === "on_reject" ? this._enterCookielessMode() : (n = this.sessionRecording) == null || n.startIfEnabledOrStop();
		} else U.warn(zd);
	}
	_enterCookielessMode() {
		var e, t, n;
		let r = this.sessionRecording;
		r?.dispose({ discardBufferedEvents: !0 }), (e = this.heatmaps) == null || e.discardPending(), this.get_distinct_id() !== "$posthog_cookieless" && this._reset(!0, !0), this.register({
			distinct_id: Ai,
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
		let e = this.consent.consent;
		return e === 1 ? "granted" : e === 0 ? "denied" : "pending";
	}
	is_capturing() {
		return !this._isConsentTransition && (this.config.cookieless_mode === "always" || (this.config.cookieless_mode === "on_reject" ? this.consent.isRejected() || this.consent.isOptedIn() : !this.has_opted_out_capturing()));
	}
	clear_opt_in_out_capturing() {
		this.consent.reset(), this._sync_opt_out_with_persistence(), this._startReplayIfConsentAllows();
	}
	_startReplayIfConsentAllows() {
		var e;
		this.has_opted_out_capturing() || (e = this.sessionRecording) == null || e.startIfEnabledOrStop();
	}
	_is_bot() {
		return o ? nd(o, this.config.custom_blocked_useragents) : void 0;
	}
	_captureInitialPageview() {
		s && (s.visibilityState === "visible" ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(Bi, { title: s.title }, { send_instantly: !0 }), this._visibilityStateListener &&= (s.removeEventListener(ne, this._visibilityStateListener), null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), K(s, ne, this._visibilityStateListener)));
	}
	debug(e) {
		!1 === e ? (i?.console.log("You've disabled debug mode."), this.set_config({ debug: !1 })) : (i?.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({ debug: !0 }));
	}
	_shouldDisableFlags() {
		let e = this._originalUserConfig || {};
		return "advanced_disable_flags" in e ? !!e.advanced_disable_flags : !1 === this.config.advanced_disable_flags ? !0 === this.config.advanced_disable_decide ? (U.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(e, t, n, r, i) {
			let a = t in e && !R(e[t]), o = n in e && !R(e[n]);
			return a ? e[t] : !!o && (i && i.warn(`Config field '${n}' is deprecated. Please use '${t}' instead. The old field will be removed in a future major version.`), e[n]);
		}(e, "advanced_disable_flags", "advanced_disable_decide", 0, U) : !!this.config.advanced_disable_flags;
	}
	_runBeforeSend(e, t) {
		if (R(this.config.before_send)) return e;
		let n = Object.keys(e.properties ?? {}).filter(xe), r = j(this.config.before_send) ? this.config.before_send : [this.config.before_send], i = e;
		for (let n of r) try {
			if (i = n(i), R(i)) {
				let t = `Event '${e.event}' was rejected in beforeSend function`;
				return be(e.event) ? U.warn(`${t}. This can cause unexpected behavior.`) : U.info(t), null;
			}
			i.properties && !P(i.properties) || U.warn(`Event '${e.event}' has no properties after beforeSend function, this is likely an error.`);
		} catch (n) {
			return U.error(`Error in beforeSend function for event '${e.event}':`, n), t?.(), null;
		}
		for (let t of n) if (i.properties && R(i.properties[t])) return U.warn(`Event '${e.event}' had its '${t}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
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
		let t = ye(e) && !e, n = J._is_supported() && J._get("ph_debug") === "true";
		return !t && (!!n || e);
	}
};
af.__defaultExtensionClasses = {}, af._noopLogger = (() => {
	let e = () => {};
	return {
		trace: e,
		debug: e,
		info: e,
		warn: e,
		error: e,
		fatal: e
	};
})(), function(e, t) {
	for (let n = 0; t.length > n; n++) e.prototype[t[n]] = Do(e.prototype[t[n]]);
}(af, ["identify"]);
var of = ["[data-ph-capture-value]"], sf = class {
	constructor(e) {
		this._instance = e;
	}
	refresh(e) {
		let t = this._instance.config, n = N(t.autocapture) ? t.autocapture : void 0;
		e.enabled = !!t.autocapture, e.rageclick = t.rageclick, e.maskAllElementAttributes = t.mask_all_element_attributes, e.maskAllText = t.mask_all_text, e.disableCaptureUrlHashes = t.disable_capture_url_hashes, e.getCurrentUrl = t.get_current_url, e.remoteRequestsDisabled = this._instance._shouldDisableFlags(), e.url_allowlist = n?.url_allowlist, e.url_ignorelist = n?.url_ignorelist, e.dom_event_allowlist = n?.dom_event_allowlist, e.element_allowlist = n?.element_allowlist, e.css_selector_allowlist = n?.css_selector_allowlist, e.css_selector_ignorelist = n?.css_selector_ignorelist, e.element_attribute_ignorelist = n?.element_attribute_ignorelist, e.capture_copied_text = n?.capture_copied_text, e.capture_value_css_selector_allowlist = n?.capture_value_css_selector_allowlist ?? of;
	}
}, cf = (e) => {
	for (; e?.__rrweb_original__;) e = e.__rrweb_original__;
	return e;
}, lf = (e) => M(e) ? e.__posthog_layer__ ?? e.__rrweb_layer__ : void 0, uf = (e, t) => {
	try {
		return e();
	} catch {
		return t;
	}
}, df = (e, t) => uf(() => e(t()), void 0), ff = (e) => uf(() => M(e) && M(e.call), !1), pf = (e, t) => uf(() => {
	e.__POSTHOG_INSTRUMENTED__ = !0, Object.defineProperty(e, "__posthog_layer__", {
		enumerable: !1,
		value: t
	});
}, void 0), mf = (e, t, n, r) => {
	uf(() => {
		delete n.__POSTHOG_INSTRUMENTED__;
	}, void 0), uf(() => {
		let i = e[t];
		if (i === n) return void (e[t] = r.next);
		let a = [], o = lf(i);
		for (; o && a.indexOf(o) === -1;) {
			if (o.next === n) return void ((o.checksNext || ff(r.next)) && (o.next = r.next));
			a.push(o), o = lf(o.next);
		}
	}, void 0);
}, hf = wo("[ExceptionAutocapture]"), gf, _f = () => {}, vf = (e) => {
	if (typeof e == "function") return e.__posthog_layer__ ?? e.__rrweb_layer__;
};
function yf(e, t, n) {
	try {
		if (!(t in e)) return _f;
		let r = { next: e[t] }, i = n(function(...e) {
			return r.next.apply(this, e);
		});
		return typeof i == "function" && (i.prototype = i.prototype || {}, Object.defineProperties(i, {
			__posthog_wrapped__: {
				enumerable: !1,
				value: !0
			},
			__posthog_layer__: {
				enumerable: !1,
				value: r
			}
		})), e[t] = i, () => {
			if (e[t] === i) return void (e[t] = r.next);
			let n = e[t], a = vf(n);
			for (; a;) {
				if (a.next === i) return void (a.next = r.next);
				n = a.next, a = vf(n);
			}
		};
	} catch {
		return _f;
	}
}
var bf = wo("[TracingHeaders]"), xf = (e, t) => e?.then ? e.then(t) : t(e), Sf = () => typeof window > "u" ? void 0 : window, Cf = 9e5, wf = [
	"CLS",
	"FCP",
	"INP",
	"LCP"
], Tf = ["INP", "LCP"], Ef = [
	"interactionTarget",
	"interactionType",
	"inputDelay",
	"processingDuration",
	"presentationDelay",
	"loadState",
	"target",
	"url",
	"timeToFirstByte",
	"resourceLoadDelay",
	"resourceLoadDuration",
	"elementRenderDelay",
	"largestShiftTarget",
	"largestShiftTime",
	"largestShiftValue",
	"firstByteToFCP"
], Df = class {
	constructor(e) {
		this._options = e, this.name = "webVitalsAutocapture", this._disposed = !1, this._enabledServerSide = !1, this._initialized = !1, this._loadRequests = 0, this._buffer = {
			navigationKey: void 0,
			url: void 0,
			metrics: [],
			firstMetricTimestamp: void 0
		}, this._flushToCapture = (e = !1) => {
			var t;
			let n = this._buffer;
			this._clearBuffer(), n.metrics.length !== 0 && ((t = this._client) == null || t.capture("$web_vitals", H({ $current_url: n.url }, n.metrics.reduce((e, t) => H(H({}, e), {}, {
				[`$web_vitals_${t.name}_event`]: H({}, t),
				[`$web_vitals_${t.name}_value`]: t.value
			}), {})), e ? { delivery: "unload" } : void 0));
		}, this._addToBuffer = (e) => {
			if (!this._client || this._disposed) return;
			if (this._buffer = this._buffer || {
				navigationKey: void 0,
				url: void 0,
				metrics: [],
				firstMetricTimestamp: void 0
			}, R(e?.name) || R(e?.value)) return void this._client.logger.error("[Web Vitals] Invalid metric received", e);
			let t = typeof e.navigationURL == "string" ? e.navigationURL : void 0, n = this._maskedURL(t);
			if (F(n)) return;
			let r = z(e.navigationId) || typeof e.navigationId == "string" ? `navigation:${e.navigationId}` : `url:${n}`;
			if (this._maxAllowedValue && e.value >= this._maxAllowedValue) return void this._client.logger.error("[Web Vitals] Ignoring metric with value >= " + this._maxAllowedValue, e);
			if (this._buffer.navigationKey !== r) {
				if (this._flushToCapture(), this._disposed) return;
				this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs);
			}
			F(this._buffer.navigationKey) && (this._buffer.navigationKey = r, this._buffer.url = n), this._buffer.firstMetricTimestamp = F(this._buffer.firstMetricTimestamp) ? Date.now() : this._buffer.firstMetricTimestamp;
			let i = this._client.session, a = H(H(H({}, e), t ? { navigationURL: n } : {}), {}, {
				$current_url: n,
				timestamp: Date.now()
			});
			if (delete a.entries, N(e.attribution) && this.attributionMetrics.indexOf(e.name) > -1) {
				let t = {};
				for (let n of Ef) {
					let r = n === "url" && typeof e.attribution[n] == "string" ? this._maskedURL(e.attribution[n]) : e.attribution[n];
					F(r) || (t[n] = r);
				}
				a.attribution = t;
			} else delete a.attribution;
			i != null && i.sessionId && i.windowId && (a.$session_id = i.sessionId, a.$window_id = i.windowId), this._buffer.metrics.push(a), this._buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture();
		}, this._onVisibilityChange = () => {
			Sf()?.document.visibilityState === "hidden" && this._flushToCapture(!0);
		}, this._onPageHide = () => this._flushToCapture(!0), this._startCapturing = (e) => {
			var t;
			if (this._disposed || this._initialized || !this.isEnabled) return;
			let n, r, i, a, o = !1;
			if (!F(e)) {
				let t = e.withoutAttribution, s = this.attributionMetrics;
				o = !F(t), n = s.indexOf("LCP") > -1 ? e.onLCP : t?.onLCP || e.onLCP, r = s.indexOf("CLS") > -1 ? e.onCLS : t?.onCLS || e.onCLS, i = s.indexOf("FCP") > -1 ? e.onFCP : t?.onFCP || e.onFCP, a = s.indexOf("INP") > -1 ? e.onINP : t?.onINP || e.onINP;
			}
			if (!(n && r && i && a)) return void ((t = this._client) == null || t.logger.error("[Web Vitals] callbacks not loaded - not starting"));
			let s = { reportSoftNavs: this.useSoftNavs }, c = o && this.attributionMetrics.indexOf("INP") > -1 ? H(H({}, s), {}, { includeProcessedEventEntries: !1 }) : s;
			if (this.allowedMetrics.indexOf("LCP") > -1 && n(this._addToBuffer.bind(this), s), this.allowedMetrics.indexOf("CLS") > -1 && r(this._addToBuffer.bind(this), s), this.allowedMetrics.indexOf("FCP") > -1 && i(this._addToBuffer.bind(this), s), this.allowedMetrics.indexOf("INP") > -1 && a(this._addToBuffer.bind(this), c), this._disposed) return;
			let l = Sf();
			K(l?.document, ne, this._onVisibilityChange), K(l, "pagehide", this._onPageHide), this._initialized = !0;
		};
	}
	setup(e) {
		if (!this._disposed) return this._client = e, xf(e.kv.initialize(), () => {
			if (this._disposed) return;
			this._enabledServerSide = !!e.kv.get(re);
			let t = this._loadRequests, n = e.onRemoteConfig((e) => this.onRemoteConfig(e));
			this._disposed ? n.dispose() : (this._remoteConfigSubscription = n, this._loadRequests === t && this.startIfEnabled());
		});
	}
	dispose() {
		var e;
		if (this._disposed) return;
		this._disposed = !0, (e = this._remoteConfigSubscription) == null || e.dispose();
		let t = Sf();
		t?.document.removeEventListener("visibilitychange", this._onVisibilityChange), t?.removeEventListener("pagehide", this._onPageHide), this._clearBuffer(), this._client = void 0;
	}
	clearPendingMetrics() {
		this._clearBuffer();
	}
	get _perfConfig() {
		return this._options.getConfig().capture_performance;
	}
	get allowedMetrics() {
		let e = N(this._perfConfig) ? this._perfConfig?.web_vitals_allowed_metrics : void 0;
		return R(e) ? this._client?.kv.get("$web_vitals_allowed_metrics") || wf : e;
	}
	get flushToCaptureTimeoutMs() {
		return (N(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3;
	}
	get attributionMetrics() {
		let e = N(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
		return ye(e) ? e ? wf : [] : j(e) ? e : Tf;
	}
	get useAttribution() {
		return this.attributionMetrics.length > 0;
	}
	get useSoftNavs() {
		let e = N(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
		return e != null && e;
	}
	get _maxAllowedValue() {
		let e = N(this._perfConfig) && z(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : Cf;
		return e > 0 && 6e4 >= e ? Cf : e;
	}
	get isEnabled() {
		let e = (typeof location > "u" ? void 0 : location)?.protocol;
		var t;
		if (e !== "http:" && e !== "https:") return (t = this._client) == null || t.logger.info("[Web Vitals] disabled on non-http/https protocols"), !1;
		let n = N(this._perfConfig) ? this._perfConfig.web_vitals : ye(this._perfConfig) ? this._perfConfig : void 0;
		return ye(n) ? n : this._enabledServerSide;
	}
	startIfEnabled() {
		this._client && !this._disposed && this.isEnabled && !this._initialized && (this._loadRequests++, this._client.logger.info("[Web Vitals] enabled, starting..."), this._options.loadObservers(() => this._callbackFlavor, this._startCapturing));
	}
	onRemoteConfig(e) {
		if (!this._client || this._disposed || !e.ok) return;
		let t = e.config;
		if (!("capturePerformance" in t)) return;
		let n = N(t.capturePerformance) && !!t.capturePerformance.web_vitals, r = N(t.capturePerformance) ? t.capturePerformance.web_vitals_allowed_metrics : void 0;
		this._client.kv.set({
			[re]: n,
			[ie]: r
		}), this._enabledServerSide = n, this.startIfEnabled();
	}
	get _callbackFlavor() {
		return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals";
	}
	_maskedURL(e) {
		var t;
		let n = e || Sf()?.location.href;
		if (!n) return void ((t = this._client) == null || t.logger.error("[Web Vitals] Could not determine current URL"));
		let r = this._options.getConfig(), i = r.disable_capture_url_hashes ? qt(n) : n, a = r.custom_personal_data_properties;
		return Qc(i, r.mask_personal_data_properties ? [...Zc, ...a || []] : [], Jc);
	}
	_clearBuffer() {
		clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, this._buffer = {
			navigationKey: void 0,
			url: void 0,
			metrics: [],
			firstMetricTimestamp: void 0
		};
	}
}, Of = wo("[SessionRecording]"), kf = [
	Pi,
	Fi,
	jr,
	Mr,
	Nr,
	Pr,
	Fr,
	Ir,
	Lr
];
function Af(e, t) {
	return t.some((t) => function(e, t) {
		let n = t.split("*");
		if (n.length === 1) return e === t;
		let r = n[0], i = n[n.length - 1];
		if (r.length + i.length > e.length || e.slice(0, r.length) !== r) return !1;
		let a = e.length - i.length;
		if (e.slice(a) !== i) return !1;
		let o = r.length;
		for (let t = 1; n.length - 1 > t; t++) {
			let r = n[t], i = e.indexOf(r, o);
			if (i === -1 || i + r.length > a) return !1;
			o = i + r.length;
		}
		return !0;
	}(e, t));
}
var jf = [
	"$current_url",
	"$pathname",
	"$referrer",
	"$referring_domain",
	"$session_entry_url",
	"$session_entry_pathname",
	"$session_entry_referrer",
	"$session_entry_referring_domain"
], Mf = wo("[Heatmaps]");
function Nf(e) {
	return N(e) && "clientX" in e && "clientY" in e && z(e.clientX) && z(e.clientY);
}
function Pf(e) {
	return j(e) && e.every((e) => I(e) && e.length > 0);
}
var Ff = wo("[Product Tours]"), If = (e) => !e.config.disable_product_tours && !!e.persistence?.get_property(ci), Lf = ["$set_once", "$set"], Rf = wo("[SiteApps]"), zf = "Error while initializing PostHog app with config id ";
function Bf(e, t, n) {
	if (R(e)) return !1;
	switch (n) {
		case "exact": return e === t;
		case "contains": {
			let n = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
			return new RegExp(n, "i").test(e);
		}
		case "regex": return gn(e, t);
		default: return !1;
	}
}
var Vf = class {
	constructor(e) {
		this._host = e, this._actionRegistry = /* @__PURE__ */ new Set(), this._actionEvents = /* @__PURE__ */ new Set(), this._debugEventEmitter = new Zu(), this._checkStep = (e, t) => this._checkStepEvent(e, t) && this._checkStepUrl(e, t) && this._checkStepElement(e, t) && this._checkStepProperties(e, t), this._checkStepEvent = (e, t) => !t?.event || e?.event === t?.event;
	}
	init() {
		F(this._host?.subscribeCapture) || (this._captureHookUnsubscribe = this._host?.subscribeCapture((e, t) => {
			this.on(e, t);
		}));
	}
	dispose() {
		var e, t, n;
		(e = this._captureHookUnsubscribe) == null || e.call(this), this._captureHookUnsubscribe = void 0, (t = this._host) == null || (n = t.setElementSelectors) == null || n.call(t, /* @__PURE__ */ new Set(), this), this._debugEventEmitter = new Zu();
	}
	register(e) {
		if (!F(this._host?.subscribeCapture) && (e.forEach((e) => {
			var t;
			this._actionRegistry.add(e), (t = e.steps) == null || t.forEach((e) => {
				this._actionEvents.add(e?.event || "");
			});
		}), this._host?.setElementSelectors)) {
			let e = /* @__PURE__ */ new Set();
			this._actionRegistry.forEach((t) => {
				var n;
				(n = t.steps) == null || n.forEach((t) => {
					t != null && t.selector && e.add(t.selector);
				});
			}), this._host.setElementSelectors(e, this);
		}
	}
	replace(e) {
		this._actionRegistry.clear(), this._actionEvents.clear(), this.register(e);
	}
	on(e, t) {
		t != null && e.length != 0 && (this._actionEvents.has(e) || this._actionEvents.has(t.event)) && this._actionRegistry.forEach((e) => {
			this._checkAction(t, e) && this._debugEventEmitter.emit("actionCaptured", e.name);
		});
	}
	_addActionHook(e) {
		this.onAction("actionCaptured", (t) => e(t));
	}
	_checkAction(e, t) {
		if (t?.steps == null) return !1;
		for (let n of t.steps) if (this._checkStep(e, n)) return !0;
		return !1;
	}
	onAction(e, t) {
		return this._debugEventEmitter.on(e, t);
	}
	_checkStepUrl(e, t) {
		if (t?.url) {
			var n;
			let a = e == null || (n = e.properties) == null ? void 0 : n.$current_url;
			if (!e?.properties || !("$current_url" in e.properties)) try {
				var r, i;
				a = (r = this._host) == null || (i = r.getActionUrl) == null ? void 0 : i.call(r);
			} catch {
				return !1;
			}
			if (!a || typeof a != "string" || !Bf(a, t.url, t.url_matching || "contains")) return !1;
		}
		return !0;
	}
	_checkStepElement(e, t) {
		return !!this._checkStepHref(e, t) && !!this._checkStepText(e, t) && !!this._checkStepSelector(e, t);
	}
	_checkStepHref(e, t) {
		var n;
		if (!t?.href) return !0;
		let r = this._getElementsList(e);
		if (r.length > 0) return r.some((e) => Bf(e.href, t.href, t.href_matching || "exact"));
		let i = (e == null || (n = e.properties) == null ? void 0 : n.$elements_chain) || "";
		return !!i && Bf(function(e) {
			let t = e.match(/(?::|")href="(.*?)"/);
			return t ? t[1] : "";
		}(i), t.href, t.href_matching || "exact");
	}
	_checkStepText(e, t) {
		var n;
		if (!t?.text) return !0;
		let r = this._getElementsList(e);
		if (r.length > 0) return r.some((e) => Bf(e.text, t.text, t.text_matching || "exact") || Bf(e.$el_text, t.text, t.text_matching || "exact"));
		let i = (e == null || (n = e.properties) == null ? void 0 : n.$elements_chain) || "";
		return !!i && (a = function(e) {
			let t = [], n = /(?::|")text="(.*?)"/g, r;
			for (; !R(r = n.exec(e));) t.includes(r[1]) || t.push(r[1]);
			return t;
		}(i), o = t.text, s = t.text_matching || "exact", a.some((e) => Bf(e, o, s)));
		var a, o, s;
	}
	_checkStepSelector(e, t) {
		var n, r;
		if (!t?.selector || (e == null || (n = e.properties) == null ? void 0 : n.$element_selectors)?.includes(t.selector)) return !0;
		let i = (e == null || (r = e.properties) == null ? void 0 : r.$elements_chain) || "";
		if (t.selector_regex && i) try {
			return new RegExp(t.selector_regex).test(i);
		} catch {}
		return !1;
	}
	_getElementsList(e) {
		var t;
		return (e == null || (t = e.properties) == null ? void 0 : t.$elements) == null ? [] : e?.properties.$elements;
	}
	_checkStepProperties(e, t) {
		return !t?.properties || t.properties.length === 0 || yn(t.properties.reduce((e, t) => {
			let n = j(t.value) ? t.value.map(String) : t.value == null ? [] : [String(t.value)];
			return e[t.key] = {
				values: n,
				operator: t.operator || "exact"
			}, e;
		}, {}), e?.properties);
	}
}, Hf = class {
	constructor(e, t) {
		this._onActivationChanged = t, this._pendingActivatedItems = [], this._host = e, this._eventToItems = /* @__PURE__ */ new Map(), this._cancelEventToItems = /* @__PURE__ */ new Map(), this._actionToItems = /* @__PURE__ */ new Map();
	}
	_subscribeSession() {
		var e;
		this._sessionIdUnsubscribe = (e = this._host).subscribeSession?.call(e, (e) => this._onSessionIdChanged(e));
	}
	_shouldPersistArmedActivation(e) {
		return !1;
	}
	_getActivationTimestampsKey() {
		return null;
	}
	_writeActivationTimestamps(e) {}
	_clearActivationTimestampsStore() {}
	_doesEventMatchFilter(e, t) {
		return !!e && yn(e.propertyFilters, t?.properties);
	}
	_buildEventToItemMap(e, t) {
		let n = /* @__PURE__ */ new Map();
		return e.forEach((e) => {
			var r;
			(r = e.conditions) == null || (r = r[t]) == null || (r = r.values) == null || r.forEach((t) => {
				if (t?.name) {
					let r = n.get(t.name) || [];
					r.push(e.id), n.set(t.name, r);
				}
			});
		}), n;
	}
	_getMatchingItems(e, t, n) {
		let r = (n === Nl.Activation ? this._eventToItems : this._cancelEventToItems).get(e), i = [];
		return this._getItems((e) => {
			i = e.filter((e) => r?.includes(e.id));
		}), i.filter((r) => {
			var i;
			let a = (i = r.conditions) == null || (i = i[n]) == null || (i = i.values) == null ? void 0 : i.find((t) => t.name === e);
			return this._doesEventMatchFilter(a, t);
		});
	}
	register(e) {
		this._register(e, !1);
	}
	replace(e) {
		this._register(e, !0);
	}
	_register(e, t) {
		F(this._host.subscribeCapture) || (this._setupEventBasedItems(e, t), this._setupActionBasedItems(e, t));
	}
	_setupActionBasedItems(e, t) {
		let n = e.filter((e) => {
			var t;
			return (t = e.conditions) == null || (t = t.actions) == null || (t = t.values) == null ? void 0 : t.length;
		});
		var r;
		if (t && this._actionToItems.clear(), n.length === 0) return void (t && ((r = this._actionMatcher) == null || r.replace([])));
		this._actionMatcher || (this._actionMatcher = new Vf(this._host), this._actionMatcher.init(), this._actionMatcher._addActionHook((e) => this.onAction(e)));
		let i = [];
		n.forEach((e) => {
			var t;
			(t = e.conditions) == null || (t = t.actions) == null || t.values.forEach((t) => {
				if (i.push(t), t.name) {
					let n = this._actionToItems.get(t.name) ?? [];
					n.includes(e.id) || n.push(e.id), this._actionToItems.set(t.name, n);
				}
			});
		}), t ? this._actionMatcher.replace(i) : this._actionMatcher.register(i);
	}
	_mergeItemMaps(e, t) {
		t.forEach((t, n) => {
			let r = e.get(n) ?? [];
			t.forEach((e) => {
				r.includes(e) || r.push(e);
			}), e.set(n, r);
		});
	}
	_setupEventBasedItems(e, t) {
		var n;
		let r = e.filter((e) => {
			var t;
			return e.conditions?.events && ((t = e.conditions) == null || (t = t.events) == null || (t = t.values) == null ? void 0 : t.length) > 0;
		}), i = e.filter((e) => {
			var t;
			return e.conditions?.cancelEvents && ((t = e.conditions) == null || (t = t.cancelEvents) == null || (t = t.values) == null ? void 0 : t.length) > 0;
		}), a = this._buildEventToItemMap(e, Nl.Activation), o = this._buildEventToItemMap(e, Nl.Cancellation);
		t ? (this._eventToItems = a, this._cancelEventToItems = o) : (this._mergeItemMaps(this._eventToItems, a), this._mergeItemMaps(this._cancelEventToItems, o)), (r.length !== 0 || i.length !== 0 || e.some((e) => {
			var t;
			return (t = e.conditions) == null || (t = t.actions) == null || (t = t.values) == null ? void 0 : t.length;
		})) && (this._captureHookUnsubscribe ??= (n = this._host).subscribeCapture?.call(n, (e, t) => {
			this.onEvent(e, t);
		}));
	}
	onEvent(e, t) {
		var n, r;
		let i = this._getLogger(), a = (t == null || (n = t.properties) == null ? void 0 : n.$survey_id) || (t == null || (r = t.properties) == null ? void 0 : r.$product_tour_id);
		if (a && this.getActivatedIds().includes(a)) {
			let n = this._activationOutcome(e, a, t);
			if (n === "consume") return i.info("event consumed activated item, removing it", {
				event: e,
				itemId: a
			}), void this._deactivateItems([a]);
			if (n === "persist") return i.info("shown item promoted to persisted activation", {
				event: e,
				itemId: a
			}), this._persistActivation(a), void this._clearActivationTimestamps([a]);
		}
		if (this._cancelEventToItems.has(e)) {
			let n = this._getMatchingItems(e, t, Nl.Cancellation);
			n.length > 0 && (i.info("cancel event matched, cancelling items", {
				event: e,
				itemsToCancel: n.map((e) => e.id)
			}), this._deactivateItems(n.map((e) => e.id)), n.forEach((e) => this._cancelPendingItem(e.id)));
		}
		if (!this._eventToItems.has(e)) return;
		i.info("event name matched", {
			event: e,
			eventPayload: t,
			items: this._eventToItems.get(e)
		});
		let o = this._getMatchingItems(e, t, Nl.Activation);
		this._activateItems(o.map((e) => e.id));
	}
	onAction(e) {
		this._actionToItems.has(e) && this._activateItems(this._actionToItems.get(e) || []);
	}
	_activateItems(e) {
		if (e.length === 0) return;
		let t = !!this._host.getSessionId(), n = [];
		for (let r of e) t && this._shouldPersistArmedActivation(r) ? this._persistActivation(r) && this._recordActivationTimestamp(r) : n.push(r);
		n.length > 0 && (this._pendingActivatedItems = [.../* @__PURE__ */ new Set([...this._pendingActivatedItems, ...n])]), this._getLogger().info("updating activated items", { activatedItems: this.getActivatedIds() }), this._notifyActivationChanged();
	}
	_persistActivation(e) {
		this._pendingActivatedItems = this._pendingActivatedItems.filter((t) => t !== e);
		let t = this._getPersistedActivatedIds();
		return !t.includes(e) && (this._setActivatedItems([...t, e]), this._stampActivationSession(), !0);
	}
	_deactivateItems(e) {
		let t = new Set(e);
		this._pendingActivatedItems = this._pendingActivatedItems.filter((e) => !t.has(e));
		let n = this._getRawPersistedActivatedIds(), r = n.filter((e) => !t.has(e));
		r.length !== n.length && (this._setActivatedItems(r), r.length === 0 && this._clearActivationSession()), this._clearActivationTimestamps(e), this._notifyActivationChanged();
	}
	_notifyActivationChanged() {
		try {
			var e;
			(e = this._onActivationChanged) == null || e.call(this);
		} catch (e) {
			this._getLogger().error("Error while handling activated items change", e);
		}
	}
	_getRawActivationTimestamps() {
		let e = this._getActivationTimestampsKey();
		if (!e) return {};
		let t = this._host.getProperty(e);
		return t && typeof t == "object" ? t : {};
	}
	_recordActivationTimestamp(e) {
		if (!this._getActivationTimestampsKey()) return;
		let t = this._getRawActivationTimestamps();
		this._writeActivationTimestamps(H(H({}, t), {}, { [e]: Date.now() }));
	}
	_clearActivationTimestamps(e) {
		if (!this._getActivationTimestampsKey()) return;
		let t = this._getRawActivationTimestamps(), n = {}, r = !1;
		for (let [i, a] of Object.entries(t)) e.includes(i) ? r = !0 : n[i] = a;
		r && (P(n) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(n));
	}
	_clearAllActivationTimestamps() {
		this._getActivationTimestampsKey() && this._clearActivationTimestampsStore();
	}
	getActivationTimestamp(e) {
		if (!this._getPersistedActivatedIds().includes(e)) return;
		let t = this._getRawActivationTimestamps()[e];
		return z(t) ? t : void 0;
	}
	_getRawPersistedActivatedIds() {
		let e = this._getActivatedKey();
		return this._host.getProperty(e) || [];
	}
	_getPersistedActivatedIds() {
		let e = this._getRawPersistedActivatedIds();
		if (e.length === 0) return [];
		let t = this._host.getProperty(this._getActivatedSessionKey()), n = this._host.getSessionId();
		return n && t === n ? e : [];
	}
	_stampActivationSession() {
		let e = this._host.getSessionId();
		e && this._setActivatedSession(e);
	}
	_clearActivationSession() {
		this._clearActivatedSession();
	}
	_onSessionIdChanged(e) {
		let t = this._host.getProperty(this._getActivatedSessionKey());
		if (t && t !== e) {
			let e = this._getRawPersistedActivatedIds(), t = this._getRawActivationTimestamps();
			e.length > 0 && (this._setActivatedItems([]), e.filter((e) => z(t[e])).forEach((e) => this._cancelPendingItem(e))), this._clearActivationSession(), this._clearAllActivationTimestamps(), e.length > 0 && this._notifyActivationChanged();
		}
	}
	getActivatedIds() {
		return [.../* @__PURE__ */ new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((e) => !this._isItemPermanentlyIneligible(e));
	}
	dispose() {
		var e, t, n;
		(e = this._sessionIdUnsubscribe) == null || e.call(this), this._sessionIdUnsubscribe = void 0, (t = this._captureHookUnsubscribe) == null || t.call(this), this._captureHookUnsubscribe = void 0, (n = this._actionMatcher) == null || n.dispose(), this._actionMatcher = void 0;
	}
	reset() {
		this._pendingActivatedItems = [], this._getRawPersistedActivatedIds().length > 0 && this._setActivatedItems([]), this._clearActivationSession(), this._clearAllActivationTimestamps(), this._notifyActivationChanged();
	}
	getEventToItemsMap() {
		return this._eventToItems;
	}
	_getActionMatcher() {
		return this._actionMatcher;
	}
}, Uf = class extends Hf {
	constructor(e, t, n, r) {
		super({
			subscribeCapture(t) {
				let n = e.onEvent((e) => t(e.event, e));
				return () => n.dispose();
			},
			subscribeSession(t) {
				let n = e.onSession(t);
				return () => n.dispose();
			},
			getSessionId() {
				return e.session?.sessionId;
			},
			getProperty: (t) => e.kv.get(t),
			getActionUrl: n?.getActionUrl,
			setElementSelectors: n?.setElementSelectors ?? ((t, n) => e.getExtension("autocapture")?.setElementSelectors(t, n))
		}, r), this._client = e, this._surveys = t, this._subscribeSession();
	}
	_getActivatedKey() {
		return Gr;
	}
	_getActivatedSessionKey() {
		return Kr;
	}
	_getActivationTimestampsKey() {
		return qr;
	}
	_writeActivationTimestamps(e) {
		this._client.kv.set({ [qr]: e });
	}
	_clearActivationTimestampsStore() {
		this._client.kv.remove(qr);
	}
	_shouldPersistArmedActivation(e) {
		var t;
		let n;
		this._getItems((t) => {
			n = t.find((t) => t.id === e);
		});
		let r = n == null || (t = n.appearance) == null ? void 0 : t.surveyPopupDelaySeconds;
		return z(r) && r > 0;
	}
	_getShownEventName() {
		return Fl.SHOWN;
	}
	_getItems(e) {
		this._surveys.getSurveys(e);
	}
	_cancelPendingItem(e) {
		this._surveys.cancelPendingSurvey(e);
	}
	_getLogger() {
		return Z;
	}
	_setActivatedItems(e) {
		this._client.kv.set({ [Gr]: e });
	}
	_setActivatedSession(e) {
		this._client.kv.set({ [Kr]: e });
	}
	_clearActivatedSession() {
		this._client.kv.remove(Kr);
	}
	_isItemPermanentlyIneligible() {
		return !1;
	}
	_activationOutcome(e, t, n) {
		var r;
		if (e === Fl.SENT && !1 === (n == null || (r = n.properties) == null ? void 0 : r.$survey_completed)) return "ignore";
		let i;
		return this._getItems((e) => {
			i = e.find((e) => e.id === t);
		}), !i || function(e) {
			var t;
			return tn(e) && !!((t = e.conditions) != null && (t = t.events) != null && t.repeatedActivation) || e.schedule === "always";
		}(i) ? e === Fl.SHOWN ? "consume" : "ignore" : e === Fl.SHOWN ? "persist" : e === Fl.DISMISSED || e === Fl.SENT ? "consume" : "ignore";
	}
	getSurveys() {
		return this.getActivatedIds();
	}
	getEventToSurveys() {
		return this.getEventToItemsMap();
	}
}, Wf = "SDK is not enabled or survey functionality is not yet loaded", Gf = "Disabled. Not loading surveys.", Kf = class {
	constructor(e) {
		this._configSource = e, this.name = "surveys", this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = [], this._getSurveysInFlightPromise = null, this._lastSurveyRefreshFailedAt = null, this._disposed = !1, this._renderTimeouts = /* @__PURE__ */ new Set(), this.onRemoteConfig = (e) => {
			if (this._disposed || this._config.disableSurveys) return;
			if (!e.ok) return this._surveyInitializationFailed = !0, this._notifyActiveMatchingSurveyCallbacks({
				isLoaded: !1,
				error: "Remote config unavailable. Not loading surveys."
			}), Z.warn("Remote config unavailable. Not loading surveys.");
			let t = e.config.surveys;
			if (R(t)) return Z.warn("Flags not loaded yet. Not loading surveys.");
			this._isSurveysEnabled = ye(t) ? t : t.length > 0, Z.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled();
		}, this._notifyActiveMatchingSurveyCallbacks = (e) => {
			this._activeMatchingSurveyCallbacks.slice().forEach((t) => this._notifyActiveMatchingSurveyCallback(t, e));
		};
	}
	setup(e) {
		if (!this._disposed) return this._initializingClient = e, xf(e.kv.initialize(), () => {
			if (this._initializingClient !== e || this._disposed) return;
			this._initializingClient = void 0, this._client = e;
			let t = e.onRemoteConfig(this.onRemoteConfig);
			this._disposed ? t.dispose() : (this._remoteConfigSubscription = t, this.loadIfEnabled());
		});
	}
	dispose() {
		var e, t, n, r, i;
		this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, (e = this._remoteConfigSubscription) == null || e.dispose(), this._remoteConfigSubscription = void 0, (t = this._surveyEventReceiver) == null || t.dispose(), this._surveyEventReceiver = null, (n = this._surveyManager) == null || (r = n.dispose) == null || r.call(n), this._surveyManager = null, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks.forEach((e) => {
			e.active = !1;
		}), this._activeMatchingSurveyCallbacks = [], (i = this._activeMatchingSurveyConditionsUnsubscribe) == null || i.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach((e) => clearTimeout(e)), this._renderTimeouts.clear());
	}
	get _config() {
		return this._configSource.get();
	}
	getRenderContext() {
		if (!this._client) return;
		let e = this;
		return {
			client: this._client,
			get config() {
				return e._config;
			},
			surveys: e
		};
	}
	initialize() {
		this.loadIfEnabled();
	}
	reset() {
		var e, t;
		(e = this._surveyManager) == null || (t = e.clearInMemoryInProgressSurveyState) == null || t.call(e);
		try {
			var n;
			(n = this._surveyEventReceiver) == null || n.reset(), localStorage.removeItem("lastSeenSurveyDate");
			let e = [];
			for (let t = 0; t < localStorage.length; t++) {
				let n = localStorage.key(t);
				(n != null && n.startsWith("seenSurvey_") || n != null && n.startsWith("inProgressSurvey_")) && e.push(n);
			}
			e.forEach((e) => localStorage.removeItem(e));
		} catch {}
		this._notifyActiveMatchingSurveyCallbacks();
	}
	loadIfEnabled() {
		if (this._disposed || !this._client) return;
		let e = this._config;
		if (this._surveyManager) return;
		if (this._isInitializingSurveys) return void Z.info("Already initializing surveys, skipping...");
		if (e.disableSurveys) return void Z.info(Gf);
		if (e.cookielessMode && this._client.isOptedOut) return void Z.info("Not loading surveys in cookieless mode without consent.");
		let t = this._configSource.getExtensions();
		if (!t) return void this._handleSurveyLoadError("PostHog Extensions not found.");
		if (F(this._isSurveysEnabled) && !e.advancedEnableSurveys) return;
		let n = this._isSurveysEnabled || e.advancedEnableSurveys;
		this._isInitializingSurveys = !0, this._surveyInitializationFailed = !1;
		try {
			let e = t.generateSurveys;
			if (e) return this._completeSurveyInitialization(e, n), void (this._isInitializingSurveys = !1);
			let r = t.loadExternalDependency;
			if (!r) return this._handleSurveyLoadError(Wr), void (this._isInitializingSurveys = !1);
			r((e) => {
				try {
					if (this._disposed) return;
					let t = this._configSource.getExtensions();
					e || !t?.generateSurveys ? this._handleSurveyLoadError("Could not load surveys script", e) : this._completeSurveyInitialization(t.generateSurveys, n);
				} finally {
					this._isInitializingSurveys = !1;
				}
			});
		} catch (e) {
			throw this._isInitializingSurveys = !1, this._handleSurveyLoadError("Error initializing surveys", e), e;
		}
	}
	_completeSurveyInitialization(e, t) {
		if (this._disposed) return;
		this._surveyManager = e(t), this._surveyEventReceiver = this._createEventReceiver(this._client, this._notifyActiveMatchingSurveyCallbacks);
		let n = this._client?.kv.get(Hr);
		n && this._registerEventOrActionBasedSurveys(n), Z.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({ isLoaded: !0 });
	}
	_createEventReceiver(e, t) {
		return new Uf(e, this, void 0, t);
	}
	_handleSurveyLoadError(e, t) {
		this._surveyInitializationFailed = !0, Z.error(e, t), this._notifyActiveMatchingSurveyCallbacks({
			isLoaded: !1,
			error: e
		}), this._notifySurveyCallbacks({
			isLoaded: !1,
			error: e
		});
	}
	onSurveysLoaded(e) {
		return this._surveyCallbacks.push(e), this._surveyManager && this._notifySurveyCallbacks({ isLoaded: !0 }), () => {
			this._surveyCallbacks = this._surveyCallbacks.filter((t) => t !== e);
		};
	}
	getSurveys(e, t = !1) {
		if (this._disposed) return;
		let n = this._client;
		if (!n) return e([], {
			isLoaded: !1,
			error: Wf
		});
		if (this._config.disableSurveys) return Z.info(Gf), e([]);
		let r = n.kv.get(Hr);
		if (r && !t) return e(r, { isLoaded: !0 }), void (this._shouldBackgroundRefreshSurveys() && this.getSurveys(() => {}, !0));
		if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then(({ surveys: t, context: n }) => {
			this._disposed || e(t, n);
		}).catch((e) => Z.error("Error in survey callback", e));
		let i = n.sendRequest("/api/surveys/", {
			method: "GET",
			query: { token: n.projectToken },
			sentAt: "query",
			timeoutMs: this._config.requestTimeoutMs
		}).then((e) => {
			try {
				return this._handleSurveyResponse(n, e);
			} catch (e) {
				return Z.error("Error processing surveys response", e), this._handleSurveyResponse(n, {
					statusCode: 0,
					error: e
				});
			}
		}, (e) => this._handleSurveyResponse(n, {
			statusCode: 0,
			error: e
		}));
		this._getSurveysInFlightPromise = i;
		let a = () => {
			this._getSurveysInFlightPromise === i && (this._getSurveysInFlightPromise = null);
		};
		i.then((t) => {
			a(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(t.context), e(t.surveys, t.context));
		}, a).catch((e) => Z.error("Error in survey callback", e));
	}
	_handleSurveyResponse(e, t) {
		if (this._disposed) return {
			surveys: [],
			context: {
				isLoaded: !1,
				error: Wf
			}
		};
		let n = t.statusCode;
		if (n !== 200 || !t.json) {
			let e = `Surveys API could not be loaded, status: ${n}`;
			return n === 0 ? t.error || Z.warn(e) : Z.error(e), this._lastSurveyRefreshFailedAt = Date.now(), {
				surveys: [],
				context: {
					isLoaded: !1,
					error: e
				}
			};
		}
		this._lastSurveyRefreshFailedAt = null;
		let r = t.json.surveys || [];
		return e.kv.set({
			[Hr]: r,
			[Ur]: Date.now()
		}), this._registerEventOrActionBasedSurveys(r), {
			surveys: r,
			context: { isLoaded: !0 }
		};
	}
	_registerEventOrActionBasedSurveys(e) {
		let t = e.filter((e) => function(e) {
			return !(!e.start_date || e.end_date);
		}(e) && (tn(e) || function(e) {
			var t;
			return !!((t = e.conditions) != null && (t = t.actions) != null && (t = t.values) != null && t.length);
		}(e)));
		this._registerSurveyTriggers(t);
	}
	_registerSurveyTriggers(e) {
		var t;
		(t = this._surveyEventReceiver) == null || t.replace(e);
	}
	_shouldBackgroundRefreshSurveys() {
		return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff();
	}
	_isSurveyCacheStale() {
		let e = this._client?.kv.get(Ur);
		return z(e) && Date.now() - e > 3e5;
	}
	_isSurveyRefreshBackingOff() {
		return z(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt;
	}
	markSurveyAsSeen(e, t) {
		ud({
			id: e,
			current_iteration: t?.iteration ?? null
		});
		try {
			localStorage.setItem("lastSeenSurveyDate", (/* @__PURE__ */ new Date()).toISOString());
		} catch {}
		this._notifyActiveMatchingSurveyCallbacks();
	}
	_notifySurveyCallbacks(e) {
		for (let t of this._surveyCallbacks) {
			if (this._disposed) return;
			try {
				e.isLoaded ? this.getSurveys(t) : t([], e);
			} catch (e) {
				Z.error("Error in survey callback", e);
			}
		}
	}
	getActiveMatchingSurveys(e, t = !1) {
		if (!R(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(e, t);
		Z.warn("init was not called");
	}
	onActiveMatchingSurveysChanged(e) {
		if (this._disposed) return () => {};
		let t = {
			callback: e,
			active: !0,
			revision: 0
		};
		this._activeMatchingSurveyCallbacks.push(t), this._startActiveMatchingSurveyConditions();
		let n = this._client?.kv.get(Hr);
		return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !n && !R(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(t, { isLoaded: !1 }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(t), () => {
			var e;
			t.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((e) => e !== t), this._activeMatchingSurveyCallbacks.length === 0 && ((e = this._activeMatchingSurveyConditionsUnsubscribe) == null || e.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0);
		};
	}
	_startActiveMatchingSurveyConditions() {
		var e;
		this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (this._activeMatchingSurveyConditionsUnsubscribe ??= (e = this._configSource).onMatchingConditionsChanged?.call(e, this._notifyActiveMatchingSurveyCallbacks));
	}
	_notifyActiveMatchingSurveyCallback(e, t) {
		if (this._disposed || !e.active) return;
		let n = ++e.revision, r = (r) => {
			if (!this._disposed && e.active && n === e.revision) try {
				let n = t ?? { isLoaded: !0 }, i = JSON.stringify([r, n]);
				if (i === e.lastResult) return;
				e.lastResult = i, e.callback(r, n);
			} catch (e) {
				Z.error("Error in active matching surveys callback", e);
			}
		};
		try {
			t && !t.isLoaded ? r([]) : this.getActiveMatchingSurveys(r);
		} catch (e) {
			Z.error("Error in active matching surveys callback", e);
		}
	}
	_getSurveyById(e) {
		let t = null;
		return this.getSurveys((n) => {
			t = n.find((t) => t.id === e) ?? null;
		}), t;
	}
	_checkSurveyEligibility(e) {
		if (R(this._surveyManager)) return {
			eligible: !1,
			reason: Wf
		};
		let t = typeof e == "string" ? this._getSurveyById(e) : e;
		return t ? this._surveyManager.checkSurveyEligibility(t) : {
			eligible: !1,
			reason: "Survey not found"
		};
	}
	_checkSurveyRenderability(e) {
		if (!this._client?.canCapture) return {
			eligible: !1,
			reason: "PostHog is not capturing, so a survey response cannot be recorded"
		};
		if (R(this._surveyManager)) return {
			eligible: !1,
			reason: Wf
		};
		let t = typeof e == "string" ? this._getSurveyById(e) : e;
		return t ? this._surveyManager.checkSurveyRenderability(t) : {
			eligible: !1,
			reason: "Survey not found"
		};
	}
	canRenderSurvey(e) {
		if (R(this._surveyManager)) return Z.warn("init was not called"), {
			visible: !1,
			disabledReason: Wf
		};
		let t = this._checkSurveyRenderability(e);
		return {
			visible: t.eligible,
			disabledReason: t.reason
		};
	}
	canRenderSurveyAsync(e, t) {
		return R(this._surveyManager) ? (Z.warn("init was not called"), Promise.resolve({
			visible: !1,
			disabledReason: Wf
		})) : new Promise((n) => {
			this.getSurveys((t) => {
				let r = t.find((t) => t.id === e) ?? null;
				if (r) {
					let e = this._checkSurveyRenderability(r);
					n({
						visible: e.eligible,
						disabledReason: e.reason
					});
				} else n({
					visible: !1,
					disabledReason: "Survey not found"
				});
			}, t);
		});
	}
	renderSurvey(e, t, n) {
		if (!this._client?.canCapture) return;
		if (R(this._surveyManager)) return void Z.warn("init was not called");
		let r = typeof e == "string" ? this._getSurveyById(e) : e;
		if (!r?.id) return void Z.warn("Survey not found");
		if (!dd.includes(r.type)) return void Z.warn(`Surveys of type ${r.type} cannot be rendered in the app`);
		let i = (typeof document > "u" ? void 0 : document)?.querySelector(t);
		if (i) {
			if (r.appearance?.surveyPopupDelaySeconds) {
				Z.info(`Rendering survey ${r.id} with delay of ${r.appearance.surveyPopupDelaySeconds} seconds`);
				let e = setTimeout(() => {
					var t, a;
					this._renderTimeouts.delete(e), !this._disposed && (t = this._client) != null && t.canCapture && (Z.info(`Rendering survey ${r.id} with delay of ${r.appearance?.surveyPopupDelaySeconds} seconds`), (a = this._surveyManager) == null || a.renderSurvey(r, i, n), Z.info(`Survey ${r.id} rendered`));
				}, 1e3 * r.appearance.surveyPopupDelaySeconds);
				this._renderTimeouts.add(e);
				return;
			}
			this._surveyManager.renderSurvey(r, i, n);
		} else Z.warn("Survey element not found");
	}
	displaySurvey(e, t) {
		var n;
		if (!this._client?.canCapture) return;
		if (R(this._surveyManager)) return void Z.warn("init was not called");
		let r = this._getSurveyById(e);
		if (!r) return void Z.warn("Survey not found");
		let i = r;
		if ((n = r.appearance) != null && n.surveyPopupDelaySeconds && t.ignoreDelay && (i = H(H({}, r), {}, { appearance: H(H({}, r.appearance), {}, { surveyPopupDelaySeconds: 0 }) })), t.displayType !== Ll.Popover && t.initialResponses && Z.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === t.ignoreConditions) {
			let e = this._checkSurveyEligibility(r);
			if (!e.eligible) return void Z.warn("Survey is not eligible to be displayed: ", e.reason);
		}
		t.displayType === Ll.Inline ? this.renderSurvey(i, t.selector, t.properties) : this._surveyManager.handlePopoverSurvey(i, t);
	}
	cancelPendingSurvey(e) {
		R(this._surveyManager) ? Z.warn("init was not called") : this._surveyManager.cancelSurvey(e);
	}
	handlePageUnload() {
		var e, t;
		(e = this._surveyManager) == null || (t = e.handlePageUnload) == null || t.call(e);
	}
}, qf = class {
	constructor(e) {
		this._instance = e;
	}
	get() {
		var e, t;
		let n = this._instance?.config;
		return {
			disableSurveys: !!n?.disable_surveys,
			cookielessMode: !!n?.cookieless_mode,
			advancedEnableSurveys: !!n?.advanced_enable_surveys,
			requestTimeoutMs: n?.surveys_request_timeout_ms ?? 1e4,
			prefillFromUrl: !!(n != null && (e = n.surveys) != null && e.prefillFromUrl),
			automaticDisplay: !n?.disable_surveys_automatic_display,
			featureFlagEvaluation: !n?.advanced_disable_feature_flags,
			overrideLanguage: n?.override_display_language,
			prepareStylesheet: n?.prepare_external_dependency_stylesheet,
			get_current_url: n?.get_current_url,
			uiHost: (t = this._instance) == null || (t = t.requestRouter) == null ? void 0 : t.endpointFor("ui", "")
		};
	}
	getExtensions() {
		let e = h?.__PosthogExtensions__;
		if (!e || !this._instance) return;
		let t = this._instance, { generateSurveys: n } = e, r = g(t);
		return {
			generateSurveys: n ? (e) => n(t, e) : void 0,
			loadExternalDependency: r ? (e) => r(t, "surveys", e) : void 0
		};
	}
	onMatchingConditionsChanged(e) {
		let t = this._instance?._addCaptureHook((t) => {
			t !== "$pageview" && t !== Fl.SHOWN && t !== Fl.DISMISSED && t !== Fl.SENT || e();
		}), n = () => e();
		K(i, "PHSurveyShown", n);
		let r = !1, a = this._instance?.onFeatureFlags(() => {
			r && e();
		});
		return r = !0, () => {
			r = !1, t?.(), a?.(), i?.removeEventListener("PHSurveyShown", n);
		};
	}
}, Jf = (e) => {
	try {
		return JSON.parse(e());
	} catch {
		return null;
	}
}, Yf = (e, t, n, r) => {
	let i = r.ph_load_toolbar || r.ph_load_editor;
	typeof i == "function" ? i(e, t) : n.warn("No toolbar load function found");
}, Xf = (e, t, n, r, a) => {
	let o = i;
	if (!o || s?.getElementById("__POSTHOG_TOOLBAR__")) return !1;
	o.localStorage.setItem("_postHogToolbarParams", JSON.stringify(H(H({}, e), {}, { source: void 0 })));
	let c = o.ph_toolbar_state ?? 0;
	if (c === 2) Yf(e, t, n, o);
	else if (c === 0) {
		o.ph_toolbar_state = 1, r((r) => {
			if (r) return n.error("Failed to load the toolbar", r), void (o.ph_toolbar_state = 0);
			o.ph_toolbar_state = 2, Yf(e, t, n, o);
		});
		let i = s?.body;
		a(() => {
			(o.ph_toolbar_state !== 1 || i && i !== s?.body) && (i = s?.body, o.ph_toolbar_state = 0, Xf(e, t, n, r, () => {}));
		});
	}
	return !0;
}, Zf = i?.location ? il(i.location.hash, "__posthog") || il(location.hash, "state") : null, Qf = wo("[Toolbar]"), $f = wo("[FeatureFlags]"), ep = wo("[FeatureFlags]", { debugEnabled: !0 }), tp = "\" failed. Feature flags didn't load in time.", np = [502, 504], rp = [
	"click",
	"keydown",
	"wheel",
	"touchstart",
	"pointerdown"
], ip = "connection_error", ap = (e, t) => {
	let n = Object.keys(t || {}).filter((e) => {
		var n;
		return t == null || (n = t[e]) == null ? void 0 : n.failed;
	});
	if (!n.length) return e || {};
	let r = H({}, e);
	return n.forEach((e) => delete r[e]), r;
}, op = (e, t) => {
	let n = H({}, e);
	return t.forEach((e) => {
		var t;
		(t = n[e]) != null && t.failed && delete n[e];
	}), n;
}, sp = (e, t) => !!t?.partialResponse || !!e.errorsWhileComputingFlags, cp = (e) => {
	let t = {};
	for (let n = 0; e.length > n; n++) t[e[n]] = !0;
	return t;
}, lp = (e) => {
	let t = {};
	for (let [n, r] of Eo(e || {})) r && (t[n] = r);
	return t;
}, up = (e, t) => {
	let n = e.flags;
	if (n) {
		let t = Object.fromEntries(Object.keys(n).filter((e) => !n[e].failed).map((e) => [e, n[e].variant ?? n[e].enabled])), r = Object.fromEntries(Object.keys(n).filter((e) => !n[e].failed && n[e].enabled).filter((e) => !F(n[e].metadata?.payload)).map((e) => [e, n[e].metadata?.payload]));
		return H(H({}, e), {}, {
			featureFlags: t,
			featureFlagPayloads: r
		});
	}
	return e.featureFlags && t.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), e;
}, dp = { version: 2 }, fp = (e, t) => e.distinctId === t.distinctId && e.sessionId === t.sessionId && ((e, t) => {
	let n = Object.keys(e);
	return n.length === Object.keys(t).length && n.every((n) => e[n] === t[n]);
})(e.groups, t.groups), pp = class {
	constructor(e) {
		this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = $f, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = /* @__PURE__ */ new Set(), this._activeReloads = /* @__PURE__ */ new Set(), this._hasLoadedFlags = !1, this._requestInFlight = !1, this._requestGeneration = 0, this._reloadingDisabled = !1, this._additionalReloadRequested = !1, this._firingFeatureFlagsCallbacks = !1, this._flagCallsPendingCapture = /* @__PURE__ */ new Map(), this._sendingFlagCallsPendingCapture = !1, this._flagsLoadedFromRemote = !1, this._staleCacheRefreshTriggered = !1, this._consecutiveStatusZeroFailures = 0, this._hadUserInteraction = !1, this._loggedResponseWithoutTypedValues = !1, this._flagEventCaptures = /* @__PURE__ */ new WeakMap(), this._flagEventCaptureThrows = /* @__PURE__ */ new Map(), this._onOnline = () => {
			let e = this._hasStatusZeroCircuitBreakerTripped();
			this._consecutiveStatusZeroFailures = 0, e && this.reloadFeatureFlags();
		}, this._refreshIfDue = () => {
			let e = this._refreshIntervalMs, t = this._dueRefreshIntervalMs ?? e;
			F(e) || F(t) || this._config.remoteRequestsDisabled || !this._document || this._document.visibilityState === "hidden" || Date.now() - (this._lastRefreshAt ?? 0) < t || (this._dueRefreshIntervalMs = this._hadUserInteraction || !this._config.idleRefreshBackoff ? e : Math.min(2 * t, 36e5), this._hadUserInteraction = !1, this.reloadFeatureFlags(), this._scheduleNextRefresh());
		}, this._onUserInteraction = () => {
			this._hadUserInteraction && this._dueRefreshIntervalMs === this._refreshIntervalMs || this._resumeConfiguredInterval();
		}, this._onVisibilityChange = () => {
			this._document?.visibilityState === "visible" && this._resumeConfiguredInterval();
		}, this._configSource = e;
	}
	get _responseFormat() {
		return dp;
	}
	get _crossTabPersistence() {}
	_onConfigUpdated() {
		this._rearmStaleRefreshIfFresh(), this._client && this._syncAutomaticRefresh();
	}
	setup(e) {
		try {
			this._window = typeof window > "u" ? void 0 : window, this._document = typeof document > "u" ? void 0 : document;
		} catch {
			this._window = void 0, this._document = void 0;
		}
		return this._initializingClient = e, this._logger = e.logger.createLogger("[FeatureFlags]"), xf(e.kv.initialize(), () => {
			this._initializingClient === e && (this._initializingClient = void 0, this._client = e, this._finishSetup(e));
		});
	}
	_finishSetup(e) {
		if (this._client === e) return this._window && K(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = e.registerDynamicEventProperties(() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagValues), this._crossTabPersistenceUnsubscribe = this._crossTabPersistence?.onCrossTabFeatureFlagChange(() => {
			this._clearBootstrapState(), this._rearmStaleRefreshIfFresh(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks();
		}), this._rebuildEventProperties(), this.initialize();
	}
	_resumeConfiguredInterval() {
		this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue();
	}
	_syncAutomaticRefresh() {
		var e;
		let t = this._config.refreshIntervalMs, n = !this._config.remoteRequestsDisabled && this._document && !F(t) && t > 0 ? t : void 0;
		this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = n), n !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), F(n) || (this._refreshIntervalMs = n, this._dueRefreshIntervalMs = n, this._scheduleNextRefresh(), (e = this._document) != null && e.addEventListener && (K(this._document, ne, this._onVisibilityChange), To(rp, (e) => {
			K(this._document, e, this._onUserInteraction, { capture: !0 });
		}))));
	}
	_scheduleNextRefresh() {
		F(this._refreshIntervalMs) || (F(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs));
	}
	_stopAutomaticRefresh() {
		var e, t;
		F(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, (e = this._document) == null || (t = e.removeEventListener) == null || t.call(e, "visibilitychange", this._onVisibilityChange), To(rp, (e) => {
			var t, n;
			(t = this._document) == null || (n = t.removeEventListener) == null || n.call(t, e, this._onUserInteraction, { capture: !0 });
		})), this._refreshIntervalMs = void 0, this._dueRefreshIntervalMs = void 0, this._hadUserInteraction = !1, this._lastRefreshAt = void 0;
	}
	destroy() {
		this._dispose();
	}
	dispose() {
		this._dispose();
	}
	_dispose() {
		var e, t, n;
		this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "cancelled"), this._settleReloads(this._activeReloads, "cancelled"), this._client &&= (this._clearDebouncer(), (e = this._dynamicProperties) == null || e.dispose(), this._dynamicProperties = void 0, (t = this._crossTabPersistenceUnsubscribe) == null || t.call(this), this._crossTabPersistenceUnsubscribe = void 0, this._reloadingHandlers = [], (n = this._window) == null || n.removeEventListener("online", this._onOnline), void 0);
	}
	get _config() {
		return this._configSource.get();
	}
	_prop(e) {
		return this._bootstrapState && e in this._bootstrapState ? this._bootstrapState[e] : this._client?.kv.get(e);
	}
	_clearBootstrapState() {
		return !!this._bootstrapState && (this._bootstrapState = void 0, !0);
	}
	_fallBackToPersistedFlags() {
		return !F(this._client?.kv.get("$enabled_feature_flags")) && this._clearBootstrapState();
	}
	_set(e) {
		this._persist(() => this._client?.kv.set(e));
	}
	_markCrossTabFeatureFlagSnapshot(e, t, n) {
		if (!this._crossTabPersistence || !e.$enabled_feature_flags) return;
		let r = this._prop("$enabled_feature_flags") || {}, i = e.$enabled_feature_flags || {}, a = t.flags || t.featureFlags, o = t.flags ? Object.entries(t.flags).filter(([, e]) => !e?.failed).map(([e]) => e) : [], s = !!t.errorsWhileComputingFlags && !!t.flags, c = s || n && t.flags ? o : n && !j(a) ? Object.keys(a || {}) : Array.from(/* @__PURE__ */ new Set([...Object.keys(r), ...Object.keys(i)])), l = this._prop("$feature_flag_payloads") || {}, u = e.$feature_flag_payloads || {}, d = s || n ? c : Array.from(/* @__PURE__ */ new Set([...Object.keys(l), ...Object.keys(u)])), f = !s && !n, p = !!f || c, m = !!f || d, h = {
			[v]: p,
			[w]: p,
			[O]: m
		};
		e.$feature_flag_details && (h[y] = p);
		for (let t of [
			S,
			x,
			C
		]) F(e[t]) || (h[t] = !0);
		this._crossTabPersistence.markCrossTabFeatureFlagChanges(h);
	}
	_remove(e) {
		this._persist(() => this._client?.kv.remove(e));
	}
	_persist(e) {
		try {
			e();
		} catch (e) {
			this._logger.error("Failed to update feature flag persistence", e);
		}
	}
	_rebuildEventProperties() {
		let e = {}, t = this._prop(y);
		for (let t of [S, k]) {
			let n = this._prop(t);
			F(n) || (e[t] = n);
		}
		let n = this._prop(v);
		n && (e[v] = n.filter((e) => {
			var n;
			return !(t != null && (n = t[e]) != null && n.failed);
		}));
		let r = this._prop(O);
		r && (e[O] = ap(r, t)), this._baseEventProperties = e;
		let i = H({}, e), a = ap(this._prop(w), t);
		if (a) for (let [e, t] of Object.entries(a)) i[`$feature/${e}`] = t;
		this._eventPropertiesWithFlagValues = i;
	}
	_isCacheStale() {
		let e = this._config.cacheTtlMs;
		if (!e || 0 >= e) return !1;
		let t = this._prop(x);
		return typeof t != "number" || Date.now() - t > e;
	}
	_rearmStaleRefreshIfFresh() {
		this._isCacheStale() || (this._staleCacheRefreshTriggered = !1);
	}
	_checkAndTriggerStaleRefresh() {
		return this._isCacheStale() ? (this._staleCacheRefreshTriggered || this._requestInFlight || this._firingFeatureFlagsCallbacks || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0) : (this._staleCacheRefreshTriggered = !1, !1);
	}
	_getValidEvaluationEnvironments() {
		let e = this._config.evaluationContexts;
		return e?.length ? e.filter((e) => {
			let t = e && typeof e == "string" && e.trim().length > 0;
			return t || this._logger.error("Invalid evaluation context found:", e, "Expected non-empty string"), t;
		}) : [];
	}
	_getValidFlagKeys() {
		let e = this._config.flagKeys;
		if (!F(e)) return e.filter((e) => {
			let t = e && typeof e == "string" && e.trim().length > 0;
			return t || this._logger.error("Invalid flag key found:", e, "Expected non-empty string"), t;
		});
	}
	initialize() {
		let e = this._config, t = e.bootstrap?.featureFlags ?? {};
		if (Object.keys(t).length) {
			let n = e.bootstrap?.featureFlagPayloads ?? {}, r = Object.keys(t).filter((e) => !F(t[e])).reduce((e, n) => (e[n] = t[n], e), {}), i = Object.keys(n).filter((e) => r[e]).reduce((t, r) => (t[r] = e.encodeBootstrapPayloads ? JSON.stringify(n[r]) : n[r], t), {});
			return this._receivedFeatureFlags({
				featureFlags: r,
				featureFlagPayloads: i
			}, void 0, { persist: !1 });
		}
	}
	updateFlags(e, t, n) {
		let r = n?.merge ? ap(this._prop(w), this._prop(y)) : {}, i = n?.merge ? ap(this._prop(O), this._prop(y)) : {}, a = H(H({}, r), e), o = H(H({}, i), t), s = {};
		for (let [e, t] of Object.entries(a)) s[e] = {
			key: e,
			enabled: Gi(t),
			variant: Ki(t),
			reason: void 0,
			metadata: F(o?.[e]) ? void 0 : {
				id: 0,
				version: void 0,
				description: void 0,
				payload: o[e]
			}
		};
		this._receivedFeatureFlags({ flags: s });
	}
	get hasLoadedFlags() {
		return this._hasLoadedFlags;
	}
	getFlags() {
		return Object.keys(this.getFlagVariants());
	}
	getFlagsWithDetails() {
		let e = this._flagsWithDetails(), t = this._responseFormat.publicDetail;
		return t ? Object.fromEntries(Object.entries(e).map(([e, n]) => [e, t(n)])) : e;
	}
	_flagsWithDetails() {
		let e = this._prop(y), t = this._prop(k), n = this._prop(te);
		if (!n && !t) return e || {};
		let r = G({}, e || {}), i = [.../* @__PURE__ */ new Set([...Object.keys(n || {}), ...Object.keys(t || {})])];
		for (let e of i) {
			var a, o;
			let i = r[e], s = t?.[e], c = F(s) ? (a = i?.enabled) != null && a : !!s, l = F(s) ? i?.variant : typeof s == "string" ? s : void 0, u = n?.[e], d = H(H({}, i), {}, {
				enabled: c,
				variant: c ? l ?? i?.variant : void 0
			});
			c !== i?.enabled && (d.original_enabled = i?.enabled), l !== i?.variant && (d.original_variant = i?.variant), u && (d.metadata = H(H({}, i?.metadata), {}, {
				payload: u,
				original_payload: i == null || (o = i.metadata) == null ? void 0 : o.payload
			})), r[e] = d;
		}
		return this._override_warning ||= (this._logger.warn(" Overriding feature flag details!", {
			flagDetails: e,
			overriddenPayloads: n,
			finalDetails: r
		}), !0), r;
	}
	getAllFeatureFlags() {
		let e = this.getFlagVariants(), t = this.getFlagPayloads();
		return Object.keys(e).map((n) => {
			let r = e[n];
			return {
				key: n,
				enabled: Gi(r),
				variant: Ki(r),
				payload: Wi(t[n])
			};
		});
	}
	getFlagVariants() {
		let e = ap(this._prop(w), this._prop(y)), t = this._prop(k);
		if (!t) return e || {};
		let n = G({}, e || {}), r = Object.keys(t);
		for (let e = 0; r.length > e; e++) n[r[e]] = t[r[e]];
		return this._override_warning ||= (this._logger.warn(" Overriding feature flags!", {
			enabledFlags: e,
			overriddenFlags: t,
			finalFlags: n
		}), !0), n;
	}
	getFlagPayloads() {
		let e = ap(this._prop(O), this._prop(y)), t = this._prop(te);
		if (!t) return e || {};
		let n = G({}, e || {}), r = Object.keys(t);
		for (let e = 0; r.length > e; e++) n[r[e]] = t[r[e]];
		return this._override_warning ||= (this._logger.warn(" Overriding feature flag payloads!", {
			flagPayloads: e,
			overriddenPayloads: t,
			finalPayloads: n
		}), !0), n;
	}
	reloadFeatureFlags() {
		this._reloadingDisabled || this._config.featureFlagsDisabled || this._hasStatusZeroCircuitBreakerTripped() || (this._firingFeatureFlagsCallbacks && this._logger.warn("reloadFeatureFlags() was called inside an onFeatureFlags callback. This callback also runs when flags change in other tabs, so this can cause a request loop."), this._requestInFlight && (this._additionalReloadRequested = !0), this._reloadDebouncer || (this._reloadDebouncer = setTimeout(() => {
			this._callFlagsEndpoint();
		}, 5), this._reloadingHandlers.slice().forEach((e) => {
			try {
				e();
			} catch (e) {
				this._logger.error("Error while running feature flags reloading callback", e);
			}
		})));
	}
	reloadFeatureFlagsAsync() {
		return !this._client || this._reloadingDisabled || this._config.featureFlagsDisabled || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped() ? Promise.resolve({ status: "skipped" }) : new Promise((e) => {
			this._pendingReloads.add(e), this.reloadFeatureFlags();
		});
	}
	_settleReloads(e, t) {
		e.forEach((e) => e({ status: t })), e.clear();
	}
	_clearDebouncer() {
		clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0;
	}
	onReloading(e) {
		return this._reloadingHandlers.push(e), () => {
			this._reloadingHandlers = this._reloadingHandlers.filter((t) => t !== e);
		};
	}
	ensureFlagsLoaded() {
		this._hasLoadedFlags || this._requestInFlight || this._reloadDebouncer || this.reloadFeatureFlags();
	}
	setAnonymousDistinctId(e) {
		this.$anon_distinct_id = e;
	}
	setReloadingPaused(e) {
		this._reloadingDisabled = e;
	}
	resetFlagCallReported() {
		this._remove(ee), this._flagCallsPendingCapture = /* @__PURE__ */ new Map(), this._flagEventCaptureThrows = /* @__PURE__ */ new Map();
	}
	sendFlagCallsPendingCapture() {
		if (this._flagCallsPendingCapture.size !== 0 && !this._sendingFlagCallsPendingCapture && this._client?.canCapture && !this._client.isRateLimited) {
			this._sendingFlagCallsPendingCapture = !0;
			try {
				let e = this.getFlagVariants();
				for (let t of Array.from(this._flagCallsPendingCapture.keys())) {
					let n = this._flagCallsPendingCapture.get(t);
					if (!n) continue;
					let r = this._configVersion2FlagEvents(t, e[t])?.calledKey;
					if (n.value !== String(e[t]) || n.calledKey && n.calledKey !== r || !fp(n.context, this._flagCallContext())) this._flagCallsPendingCapture.delete(t);
					else if (this.getFeatureFlagResult(t), this._flagCallsPendingCapture.has(t)) break;
				}
			} finally {
				this._sendingFlagCallsPendingCapture = !1;
			}
		}
	}
	_callFlagsEndpoint(e) {
		this._clearDebouncer();
		let t = this._client;
		if (!t || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
		if (this._requestInFlight) return void (this._additionalReloadRequested = !0);
		let n = {
			token: t.projectToken,
			distinct_id: t.distinctId,
			groups: t.groups,
			$anon_distinct_id: this.$anon_distinct_id,
			person_properties: H(H(H({}, t.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
				$lib: t.library.name,
				$lib_version: t.library.version
			}),
			group_properties: this._prop(T),
			timezone: Kc()
		};
		F(t.deviceId) || (n.$device_id = t.deviceId), (e != null && e.disableFlags || this._config.featureFlagsDisabled) && (n.disable_flags = !0);
		let r = this._getValidEvaluationEnvironments();
		r.length && (n.evaluation_contexts = r);
		let i = this._getValidFlagKeys();
		F(i) || (n.flag_keys = i);
		let a = this._config.onlyEvaluateSurveyFeatureFlags, o = `/flags/?v=${this._responseFormat.version}${a ? "&only_evaluate_survey_feature_flags=true" : ""}`, s = this._requestGeneration, c = this._pendingReloads;
		this._pendingReloads = /* @__PURE__ */ new Set(), this._activeReloads = c, this._requestInFlight = !0;
		let l = () => {
			this._additionalReloadRequested && (this._additionalReloadRequested = !1, this._callFlagsEndpoint());
		}, u = (e) => {
			let t = this._readFlagsResponse(e.json), r = e.statusCode !== 200;
			if (this._requestInFlight = !1, s !== this._requestGeneration) return void l();
			if (this._trackStatusZeroReachability(e.statusCode), r || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), n.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(c, "skipped");
			this._flagsLoadedFromRemote = !r;
			let i = [];
			e.error ? i.push(e.error instanceof Error && e.error.name === "AbortError" ? "timeout" : e.error instanceof Error ? ip : "unknown_error") : e.statusCode !== 200 && i.push(`api_error_${e.statusCode}`), t.errorsWhileComputingFlags && i.push("errors_while_computing_flags");
			let o = !!t.quotaLimited?.includes("feature_flags");
			o && i.push("quota_limited"), this._set({ [b]: i }), o ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : n.disable_flags || this._receivedFeatureFlags(t, r, { partialResponse: a }), this._settleReloads(c, n.disable_flags ? "skipped" : i.length || !t.flags && !t.featureFlags ? "error" : "loaded"), l();
		}, d = (e) => {
			this._requestInFlight = !1, s === this._requestGeneration && (this._set({ [b]: [ip] }), this._logger.error("Feature flag request failed", e), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(c, "error")), l();
		}, f = this._config.requestMaxRetries ?? 1, p = () => f > 0 && s === this._requestGeneration, m = () => {
			if (s !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(c, "skipped"), void l();
			try {
				t.sendRequest(o, {
					target: "flags",
					method: "POST",
					body: n,
					compression: this._config.compression,
					sentAt: "body",
					timeoutMs: this._config.requestTimeoutMs
				}).then((e) => {
					if (((e) => np.includes(e.statusCode) || ((e) => e.statusCode === 0 && e.error instanceof Error && e.error.name === "AbortError")(e))(e) && p()) return f--, void setTimeout(m, 500);
					u(e);
				}).catch(d);
			} catch (e) {
				d(e);
			}
		};
		m();
	}
	_readFlagsResponse(e) {
		let t = e ?? {}, n = this._responseFormat.read;
		if (!n) return t;
		let { body: r, withoutTypedValues: i } = n(t);
		return i && !this._loggedResponseWithoutTypedValues && (this._loggedResponseWithoutTypedValues = !0, this._logger.info("The /flags response has no typed flag values. Its flags are read as before.")), r;
	}
	_hasStatusZeroCircuitBreakerTripped() {
		return el(this._consecutiveStatusZeroFailures, 3);
	}
	_trackStatusZeroReachability(e) {
		this._consecutiveStatusZeroFailures = tl(e, this._consecutiveStatusZeroFailures, 3, () => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes."));
	}
	_flagsNotLoaded(e) {
		return !this._hasLoadedFlags && !this.getFlags().length && !this.getFeatureFlagDetails(e)?.failed;
	}
	getFeatureFlag(e, t = {}) {
		if (t.fresh && !this._flagsLoadedFromRemote) return;
		if (this._flagsNotLoaded(e)) return void this._logger.warn("getFeatureFlag for key \"" + e + tp);
		if (this._checkAndTriggerStaleRefresh()) return;
		let n = this.getFeatureFlagResult(e, t);
		return n?.variant ?? n?.enabled;
	}
	getFeatureFlagDetails(e) {
		let t = this._flagsWithDetails()[e], n = this._responseFormat.publicDetail;
		return t && n ? n(t) : t;
	}
	getFeatureFlagPayload(e) {
		return this.getFeatureFlagResult(e, { send_event: !1 })?.payload;
	}
	getFeatureFlagResult(e, t = {}) {
		var n;
		if (t.fresh && !this._flagsLoadedFromRemote) return;
		if (this._flagsNotLoaded(e)) return void this._logger.warn("getFeatureFlagResult for key \"" + e + tp);
		if (this._checkAndTriggerStaleRefresh()) return;
		let r = (n = this._prop("$feature_flag_details")) == null || (n = n[e]) == null ? void 0 : n.failed, i = r ? void 0 : this._prop(w), a = r ? void 0 : this._prop(O), o = this._prop(k), s = !!o && {}.hasOwnProperty.call(o, e), c = s || !!i && e in i, l = s ? o[e] : i?.[e], u = this._prop(te), d = u && {}.hasOwnProperty.call(u, e) ? u[e] : a?.[e], f = String(l), p = this._prop("$feature_flag_request_id") || void 0, m = this._prop("$feature_flag_evaluated_at") || void 0, h, g = this._prop("$flag_call_reported") || {};
		if (this._config.deduplicateCallsPerSession) {
			var _;
			let e = (_ = this._client) == null || (_ = _.session) == null ? void 0 : _.sessionId, t = this._prop(D);
			e && e !== t && (g = {}, h = e);
		}
		if (!t.send_event && "send_event" in t) h && this._set({
			[ee]: g,
			[D]: h
		});
		else {
			let t = !this._client?.canCapture, n = !t && !this._client?.isRateLimited, r = this._configVersion2FlagEvents(e, l), i = r ? r.calledKey : f, a = r?.exposureKey, o = () => this._holdFlagCall(e, f, r?.calledKey);
			var v, y;
			n ? this._flagCallsPendingCapture.delete(e) : (t && Object.keys(g).length > 0 && (g = {}, this._set({ [ee]: g })), (!((v = g[e]) != null && v.includes(i)) || a && !((y = g[e]) != null && y.includes(a))) && o());
			let s = !g[e]?.includes(i), c = !!a && !g[e]?.includes(a);
			if (n && r && (s || c)) {
				h && this._set({
					[ee]: g,
					[D]: h
				});
				let t = r.build(this._flagCalledProperties(e, l, d, p, m)), n = s ? this._captureFlagEventOnce(e, i, t.called, o) : void 0;
				c && t.exposure && this._captureFlagEventOnce(e, a, t.exposure, o, n);
			} else if (n && s) {
				j(g[e]) ? g[e].push(f) : g[e] = [f], this._set(H({ [ee]: g }, h ? { [D]: h } : {}));
				let t = this._flagCalledProperties(e, l, d, p, m);
				this._captureFeatureFlagCalled(t) || (this._unmarkFlagCallReported(e, f), o());
			} else h && this._set({
				[ee]: g,
				[D]: h
			});
		}
		return c ? {
			key: e,
			enabled: !!l,
			variant: typeof l == "string" ? l : void 0,
			payload: Wi(d)
		} : void 0;
	}
	_flagCalledProperties(e, t, n, r, i) {
		var a, o, s, c, l, u, d, f, p;
		let m = this._flagsWithDetails()[e], h = [...this._prop("$feature_flag_errors") ?? []];
		F(t) && h.push(m?.failed ? "evaluation_failed" : "flag_missing");
		let g = {
			$feature_flag: e,
			$feature_flag_response: t,
			$feature_flag_payload: n ?? null,
			$feature_flag_request_id: r,
			$feature_flag_evaluated_at: i,
			$feature_flag_bootstrapped_response: ((a = this._config.bootstrap) == null || (a = a.featureFlags) == null ? void 0 : a[e]) ?? null,
			$feature_flag_bootstrapped_payload: ((o = this._config.bootstrap) == null || (o = o.featureFlagPayloads) == null ? void 0 : o[e]) ?? null,
			$used_bootstrap_value: !this._flagsLoadedFromRemote
		};
		F(m == null || (s = m.metadata) == null ? void 0 : s.has_experiment) || (g.$feature_flag_has_experiment = m.metadata.has_experiment), F(m == null || (c = m.metadata) == null ? void 0 : c.version) || (g.$feature_flag_version = m.metadata.version);
		let _ = (m == null || (l = m.reason) == null ? void 0 : l.description) ?? (m == null || (u = m.reason) == null ? void 0 : u.code);
		return _ && (g.$feature_flag_reason = _), m != null && (d = m.metadata) != null && d.id && (g.$feature_flag_id = m.metadata.id), F(m?.original_variant) && F(m?.original_enabled) || (g.$feature_flag_original_response = F(m.original_variant) ? m.original_enabled : m.original_variant), m != null && (f = m.metadata) != null && f.original_payload && (g.$feature_flag_original_payload = m == null || (p = m.metadata) == null ? void 0 : p.original_payload), h.length && (g.$feature_flag_error = h.join(",")), g;
	}
	_configVersion2FlagEvents(e, t) {
		let n = this._responseFormat.flagEvents, r = this._prop(k);
		if (!(!n || N(r) && he.call(r, e))) return n({
			key: e,
			response: t,
			groups: this._client?.groups ?? {},
			record: this._prop("$feature_flag_details")?.[e]
		});
	}
	_captureFlagEventOnce(e, t, n, r, i) {
		let a = this._prop("$flag_call_reported") || {}, o = e + t, s = this._flagEventCaptureThrows.get(o) || 0;
		if (a[e]?.includes(t) || s > 1) return;
		this._set({ [ee]: H(H({}, a), {}, { [e]: [...a[e] || [], t].slice(-10) }) });
		let c, l, u = !1, d = !1;
		this._flagEventCaptures.set(n.properties, H(H({}, n.capture), {}, {
			failed() {
				u = !0;
			},
			resolved: (e) => (l = e.$session_id, c = JSON.stringify([
				e.distinct_id,
				e.$groups,
				l,
				e.$process_person_profile
			]), d = !!i && c !== i, !d)
		}));
		let f = !1;
		try {
			f = !1 !== this._client?.capture(n.event, n.properties) && !!this._client?.canCapture, f || r();
		} catch (e) {
			u = !0, this._logger.error("Failed to capture " + n.event, e);
		}
		u && this._flagEventCaptureThrows.set(o, s + 1);
		let p = f && !u && !d;
		return p || this._unmarkFlagCallReported(e, t), this._config.deduplicateCallsPerSession && l && l !== this._prop("$flag_call_reported_session_id") && this._set({
			[ee]: p ? { [e]: [t] } : {},
			[D]: l
		}), c;
	}
	flagEventCapture(e) {
		return e ? this._flagEventCaptures.get(e) : void 0;
	}
	_captureFeatureFlagCalled(e) {
		try {
			return !1 !== this._client?.capture("$feature_flag_called", e);
		} catch (e) {
			return this._logger.error("Failed to capture feature flag call", e), !0;
		}
	}
	_holdFlagCall(e, t, n) {
		this._flagCallsPendingCapture.set(e, {
			value: t,
			calledKey: n,
			context: this._flagCallContext()
		});
	}
	_flagCallContext() {
		var e;
		return {
			distinctId: this._client?.distinctId,
			groups: H({}, this._client?.groups),
			sessionId: this._config.deduplicateCallsPerSession ? (e = this._client) == null || (e = e.session) == null ? void 0 : e.sessionId : void 0
		};
	}
	_unmarkFlagCallReported(e, t) {
		let n = this._prop("$flag_call_reported") || {}, r = n[e];
		j(r) && r.includes(t) && (n[e] = r.filter((e) => e !== t), this._set({ [ee]: n }));
	}
	getRemoteConfigPayload(e, t) {
		this._getRemoteConfigPayload(e, t);
	}
	_getRemoteConfigPayload(e, t) {
		var n = this;
		return B(function* () {
			let r = n._client;
			if (!r) return;
			let i = {
				distinct_id: r.distinctId,
				token: r.projectToken,
				person_properties: {
					$lib: r.library.name,
					$lib_version: r.library.version
				}
			}, a = n._getValidEvaluationEnvironments();
			a.length && (i.evaluation_contexts = a);
			let o = n._getValidFlagKeys(), s;
			F(o) || (i.flag_keys = o);
			try {
				let t = (yield r.sendRequest("/flags/?v=2", {
					target: "flags",
					method: "POST",
					body: i,
					compression: n._config.compression,
					sentAt: "body",
					timeoutMs: n._config.requestTimeoutMs
				})).json, a = t ? up(t, n._logger).featureFlagPayloads : void 0;
				s = a && he.call(a, e) ? Wi(a[e] || void 0) : void 0;
			} catch (e) {
				n._logger.error("Remote config feature flag request failed", e);
				return;
			}
			try {
				t(s);
			} catch (e) {
				n._logger.error("Remote config feature flag callback failed", e);
			}
		})();
	}
	isFeatureEnabled(e, t = {}) {
		if (t.fresh && !this._flagsLoadedFromRemote) return t.defaultValue;
		if (this._flagsNotLoaded(e)) return this._logger.warn("isFeatureEnabled for key \"" + e + tp), t.defaultValue;
		let n = this.getFeatureFlag(e, t);
		return F(n) ? t.defaultValue : !!n;
	}
	addFeatureFlagsHandler(e) {
		this.featureFlagEventHandlers.push(e);
	}
	removeFeatureFlagsHandler(e) {
		this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((t) => t !== e);
	}
	receivedFeatureFlags(e, t, n) {
		this._receivedFeatureFlags(e, t, n);
	}
	_receivedFeatureFlags(e, t, n) {
		if (!this._client) return;
		var r, i;
		this._hasLoadedFlags = !0, !1 !== n?.persist && sp(e, n) && (r = this._crossTabPersistence) != null && (i = r.reconcileFeatureFlagsBeforeMerge) != null && i.call(r) && this._clearBootstrapState();
		let a = this.getFlagVariants(), o = !e.flags && j(e.featureFlags), s = ((e, t = {}, n = {}, r = {}, i, a = $f) => {
			let o = up(e, a), s = o.flags, c = o.featureFlags, l = o.featureFlagPayloads;
			if (!c) return;
			let u = e.requestId, d = e.evaluatedAt;
			if (j(c)) {
				a.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
				let e = {};
				if (c) for (let t = 0; c.length > t; t++) e[c[t]] = !0;
				return {
					[v]: c,
					[w]: e,
					[y]: op(r, c),
					[O]: ap(n, r),
					[C]: !1
				};
			}
			let f = c, p = l, m = s;
			if (sp(e, i)) {
				let e = (e) => ({}).hasOwnProperty.call(t, e) && !F(t[e]), a = Object.keys(f), o = p || {};
				f = H(H({}, t), f), p = H(H({}, n), o), (i != null && i.partialResponse || s) && a.forEach((e) => {
					e in o || p == null || delete p[e];
				}), m = s ? H(H({}, r), Object.fromEntries(Object.entries(s).filter(([t, n]) => !n.failed || !e(t)))) : op(r, a);
			}
			return H(H({
				[v]: Object.keys(lp(f)),
				[w]: f || {},
				[O]: p || {},
				[y]: m || {},
				[C]: !0 === e.minimalFlagCalledEvents
			}, u ? { [S]: u } : {}), d ? { [x]: d } : {});
		})(e, a, o ? this._prop("$feature_flag_payloads") || {} : this.getFlagPayloads(), o ? this._prop("$feature_flag_details") || {} : this._flagsWithDetails(), n, this._logger);
		if (s) {
			if (!1 === n?.persist) {
				let e = !F(this._client.kv.get(w));
				this._bootstrapState = s, e || this._set(s);
			} else this._clearBootstrapState(), this._markCrossTabFeatureFlagSnapshot(s, e, !!n?.partialResponse), this._set(s);
		} else t && this._fallBackToPersistedFlags();
		t || this._isCacheStale() || (this._staleCacheRefreshTriggered = !1), this._fireFeatureFlagsCallbacks(t);
	}
	override(e, t = !1) {
		this._logger.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
			flags: e,
			suppressWarning: t
		});
	}
	overrideFeatureFlags(e) {
		this._overrideFeatureFlags(e);
	}
	_overrideFeatureFlags(e) {
		if (this._client) {
			if (!1 === e) return this._remove([k, te]), this._fireFeatureFlagsCallbacks(), void ep.info("All overrides cleared");
			if (j(e)) return this._set({ [k]: cp(e) }), this._fireFeatureFlagsCallbacks(), void ep.info("Flag overrides set", { flags: e });
			if (e && typeof e == "object" && ("flags" in e || "payloads" in e)) {
				var t;
				let n = e;
				this._override_warning = !!((t = n.suppressWarning) != null && t);
				let r = {}, i = n.flags, a = n.payloads;
				i && (r[k] = j(i) ? cp(i) : i), a && (r[te] = a), Object.keys(r).length && this._set(r), !1 === i && !1 === a ? this._remove([k, te]) : !1 === i ? this._remove(k) : !1 === a && this._remove(te), this._fireFeatureFlagsCallbacks(), !1 === i ? ep.info("Flag overrides cleared") : i && ep.info("Flag overrides set", { flags: i }), !1 === a ? ep.info("Payload overrides cleared") : a && ep.info("Payload overrides set", { payloads: a });
				return;
			}
			if (e && typeof e == "object") return this._set({ [k]: e }), this._fireFeatureFlagsCallbacks(), void ep.info("Flag overrides set", { flags: e });
			this._logger.warn("Invalid overrideOptions provided to overrideFeatureFlags", { overrideOptions: e });
		} else this._logger.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready");
	}
	onFeatureFlags(e) {
		if (this.addFeatureFlagsHandler(e), this._hasLoadedFlags) {
			let { flags: t, flagVariants: n } = this._prepareFeatureFlagsForCallbacks();
			try {
				e(t, n);
			} catch (e) {
				this._logger.error("Error while running feature flags callback", e);
			}
		}
		return () => this.removeFeatureFlagsHandler(e);
	}
	updateEarlyAccessFeatureEnrollment(e, t, n) {
		var r;
		let i = (this._prop("$early_access_features") || []).find((t) => t.flagKey === e), a = { [`$feature_enrollment/${e}`]: t }, o = {
			$feature_flag: e,
			$feature_enrollment: t,
			$set: a
		};
		i && (o.$early_access_feature_name = i.name), n && (o.$feature_enrollment_stage = n);
		let s = H(H({}, this.getFlagVariants()), {}, { [e]: t }), c = H({}, this._prop(y)), l = c[e]?.failed, u = H({}, this._prop(O));
		l && (delete c[e], delete u[e]), (r = this._crossTabPersistence) == null || r.markCrossTabFeatureFlagChanges(H(H({
			$active_feature_flags: [e],
			$enabled_feature_flags: [e]
		}, l ? {
			$feature_flag_details: [e],
			$feature_flag_payloads: [e]
		} : {}), {}, { $stored_person_properties: Object.keys(a) })), this._set(H(H({
			[v]: Object.keys(lp(s)),
			[w]: s
		}, l ? {
			[y]: c,
			[O]: u
		} : {}), {}, { [E]: H(H({}, this._prop("$stored_person_properties") || {}), a) })), this._fireFeatureFlagsCallbacks();
		try {
			var d;
			(d = this._client) == null || d.capture("$feature_enrollment_update", o);
		} catch (e) {
			this._logger.error("Failed to capture early access feature enrollment", e);
		}
	}
	getEarlyAccessFeatures(e, t = !1, n) {
		let r = this._prop(_);
		!r || t ? this._getEarlyAccessFeatures(e, n) : e(r);
	}
	_getEarlyAccessFeatures(e, t) {
		var n = this;
		return B(function* () {
			let r = n._client;
			if (!r) return;
			let i = t ? `&${t.map((e) => `stage=${e}`).join("&")}` : "", a;
			try {
				let e = yield r.sendRequest(`/api/early_access_features/?token=${r.projectToken}${i}`, {
					target: "api",
					method: "GET",
					sentAt: "query"
				});
				if (!e.json) return;
				a = e.json.earlyAccessFeatures, n._set({ [_]: a });
			} catch (e) {
				n._logger.error("Early access feature request failed", e);
				return;
			}
			try {
				e(a);
			} catch (e) {
				n._logger.error("Early access feature callback failed", e);
			}
		})();
	}
	_prepareFeatureFlagsForCallbacks() {
		let e = this.getFlags(), t = this.getFlagVariants();
		return {
			flags: e.filter((e) => t[e]),
			flagVariants: Object.keys(t).filter((e) => t[e]).reduce((e, n) => (e[n] = t[n], e), {})
		};
	}
	_fireFeatureFlagsCallbacks(e) {
		this._rebuildEventProperties();
		let { flags: t, flagVariants: n } = this._prepareFeatureFlagsForCallbacks(), r = this._firingFeatureFlagsCallbacks;
		this._firingFeatureFlagsCallbacks = !0, this.featureFlagEventHandlers.forEach((r) => {
			try {
				r(t, n, { errorsLoading: e });
			} catch (e) {
				this._logger.error("Error while running feature flags callback", e);
			}
		}), this._firingFeatureFlagsCallbacks = r;
	}
	setPersonPropertiesForFlags(e, t = !0) {
		this._setPersonPropertiesForFlags(e, t);
	}
	_setPersonPropertiesForFlags(e, t = !0) {
		let n = this._prop("$stored_person_properties") || {}, r = e?.$set || (e?.$set_once ? {} : e), i = e?.$set_once, a = {};
		if (i) for (let e in i) ({}).hasOwnProperty.call(i, e) && (e in n || (a[e] = i[e]));
		this._set({ [E]: H(H(H({}, n), a), r) }), t && this.reloadFeatureFlags();
	}
	unsetPersonPropertiesForFlags(e, t = !0) {
		let n = H({}, this._prop("$stored_person_properties") || {});
		e.forEach((e) => {
			delete n[e];
		}), this._set({ [E]: n }), t && this.reloadFeatureFlags();
	}
	resetPersonPropertiesForFlags(e = !0) {
		this._remove(E), e && this.reloadFeatureFlags();
	}
	setGroupPropertiesForFlags(e, t = !0) {
		let n = this._prop("$stored_group_properties") || {}, r = H({}, n);
		for (let t of Object.keys(e)) r[t] = H(H({}, n[t]), e[t]);
		this._set({ [T]: r }), t && this.reloadFeatureFlags();
	}
	resetGroupPropertiesForFlags(e) {
		if (e) {
			let t = this._prop("$stored_group_properties") || {};
			this._set({ [T]: H(H({}, t), {}, { [e]: {} }) });
		} else this._remove(T);
	}
	reset() {
		this._requestGeneration++, this._settleReloads(this._pendingReloads, "cancelled"), this._settleReloads(this._activeReloads, "cancelled"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this._hasLoadedFlags = !1, this._reloadingDisabled = !1, this._flagsLoadedFromRemote = !1, this.$anon_distinct_id = void 0, this._clearDebouncer(), this._override_warning = !1, this._consecutiveStatusZeroFailures = 0, this._staleCacheRefreshTriggered = !1, this._flagCallsPendingCapture = /* @__PURE__ */ new Map(), this._flagEventCaptureThrows = /* @__PURE__ */ new Map();
	}
}, mp = (e) => N(e) && "value" in e ? e : void 0, hp = (e) => I(e) ? e : z(e) || N(e) || !0 === e, gp = "$experiment_exposure", _p = "experiment_split", vp = "experiment", yp = {
	targeting_match: ["targeted_release", "percentage_rollout"],
	[_p]: [vp],
	rollout_miss: ["percentage_rollout", vp],
	experiment_paused: [vp],
	holdout: [vp]
}, bp = "$feature_flag_config_version", xp = "$feature_flag_reason_code", Sp = "$feature_flag_rule_id", Cp = "$feature_flag_rule_type", wp = "$feature_flag_variant_key", Tp = "$feature_flag_experiment_id", Ep = "$feature_flag_forced_variant", Dp = [
	bp,
	xp,
	Sp,
	Cp,
	wp
], Op = [
	...Dp,
	"$feature_flag_reason",
	Ep,
	Tp
], kp = [
	bp,
	xp,
	Cp,
	"$experiment_exposure_source",
	Tp,
	Ep
], Ap = [
	"$feature_flag_id",
	"$feature_flag_version",
	"$feature_flag_request_id",
	"$feature_flag_evaluated_at"
], jp = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i, Mp = (e) => I(e) ? e : void 0, Np = {}, Pp = (e) => z(e) && e % 1 == 0, Fp = [["key", I], ["failed", ye]], Ip = [
	["code", I],
	["condition_index", Pp],
	["description", I]
], Lp = [
	["id", Pp],
	["version", Pp],
	["description", I],
	["has_experiment", ye],
	["config_version", Pp],
	["rule_type", I],
	["rule_id", I],
	["variant_key", I],
	["forced_variant", ye],
	["experiment_id", Pp]
], Rp = (e, t) => {
	if (R(e)) return;
	if (!N(e)) throw Np;
	let n = {};
	for (let [r, i] of t) {
		let t = e[r];
		if (!R(t)) {
			if (!i(t)) throw Np;
			n[r] = t;
		}
	}
	return n;
}, zp = (e, t) => {
	let n = Rp(t, Fp), r = t?.value;
	if (!n || !(L(r) || ye(r) || I(r) || N(r) || z(r) && isFinite(r))) throw Np;
	let i = t.metadata, a = Rp(i, Lp), o = !0 === n.failed, s = o ? null : r, c = z(s) || N(s), l = hp(s);
	return {
		key: e,
		enabled: !1 !== l,
		variant: I(l) ? l : null,
		value: s,
		reason: Rp(t.reason, Ip),
		metadata: a || c ? H(H({}, a), {}, {
			payload: o ? null : c ? JSON.stringify(s) : i?.payload,
			experiment_id: void 0
		}) : void 0,
		failed: o || void 0
	};
}, Bp = [
	"config_version",
	"rule_type",
	"rule_id",
	"variant_key",
	"forced_variant"
], Vp = {
	version: 4,
	read(e) {
		let t = N(e) ? e.flags : void 0, n = !1;
		if (!N(t)) {
			let t = N(e) ? e.featureFlags : void 0;
			return {
				body: e,
				withoutTypedValues: N(t) && Object.keys(t).length > 0
			};
		}
		let r = Object.fromEntries(Object.keys(t).map((e) => {
			let r = t[e];
			if (N(r) && !("value" in r)) return n = !0, [e, r];
			try {
				return [e, zp(e, r)];
			} catch {
				return [e, {
					key: e,
					enabled: !1
				}];
			}
		}));
		return {
			body: H(H({}, e), {}, { flags: r }),
			withoutTypedValues: n
		};
	},
	publicDetail(e) {
		if (!mp(e)) return e;
		let t = H({}, e);
		if (delete t.value, N(t.metadata)) {
			let e = t.metadata = H({}, t.metadata);
			for (let t of Bp) delete e[t];
		}
		return t;
	},
	flagEvents(e) {
		let { key: t, response: n, record: r } = e, i = ((e) => {
			let t = mp(e), n = t?.metadata;
			if (!t || n?.config_version !== 2) return;
			let r = Mp(t.reason?.code) || void 0, i, a, o, s = r && he.call(yp, r) ? yp[r] : void 0, c = Mp(n.rule_id), l = Mp(n.rule_type);
			return !t.failed && s && c && jp.test(c) && l && s.indexOf(l) !== -1 && (r === _p ? I(n.variant_key) && (i = c, a = l, o = n.variant_key) : (i = c, a = l)), {
				reasonCode: r,
				ruleId: i,
				ruleType: a,
				variantKey: o
			};
		})(r), a = mp(r);
		if (!i || !a || (a.failed ? !F(n) : hp(a.value) !== n)) return;
		let { reasonCode: o, ruleId: s, ruleType: c, variantKey: l } = i, u = Object.keys(e.groups).sort().map((t) => [t, e.groups[t]]), d = { [bp]: 2 };
		o && (d[xp] = o), s && (d[Sp] = s, d[Cp] = c);
		let f = I(l);
		return f && (d[wp] = l), {
			calledKey: JSON.stringify([
				n,
				u,
				2,
				o || null,
				s || null,
				c || null,
				f ? l : null
			]),
			exposureKey: f ? JSON.stringify([
				gp,
				u,
				2,
				s,
				l
			]) : void 0,
			build(e) {
				let r = H(H({}, e), d);
				delete r.$feature_flag_reason;
				let i = {
					event: "$feature_flag_called",
					properties: r,
					capture: {
						omit: Op.filter((e) => !(e in r)),
						keep: Dp
					}
				};
				if (!f) return {
					called: i,
					exposure: void 0
				};
				let a = {};
				for (let e of Ap) F(r[e]) || (a[e] = r[e]);
				return a.$feature_flag = t, a.$feature_flag_response = n, a[wp] = l, a[Sp] = s, a.locally_evaluated = !1, {
					called: i,
					exposure: {
						event: gp,
						properties: a,
						capture: {
							omit: kp,
							keep: []
						}
					}
				};
			}
		};
	}
}, Hp = wo("[FeatureFlags]"), Up = class {
	constructor(e, t = !1) {
		this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(e, t);
	}
	update(e, t) {
		this._snapshot = ((e, t) => ({
			bootstrap: {
				featureFlags: e.bootstrap?.featureFlags ?? void 0,
				featureFlagPayloads: e.bootstrap?.featureFlagPayloads ?? void 0
			},
			remoteRequestsDisabled: t,
			featureFlagsDisabled: !!e.advanced_disable_feature_flags,
			onlyEvaluateSurveyFeatureFlags: !!e.advanced_only_evaluate_survey_feature_flags,
			deduplicateCallsPerSession: !!e.advanced_feature_flags_dedup_per_session,
			cacheTtlMs: e.feature_flag_cache_ttl_ms,
			refreshIntervalMs: e.remote_config_refresh_interval_ms ?? 3e5,
			idleRefreshBackoff: F(e.remote_config_refresh_interval_ms),
			requestTimeoutMs: e.feature_flag_request_timeout_ms,
			requestMaxRetries: Math.max(0, e.feature_flag_request_max_retries ?? 1),
			compression: e.disable_compression ? void 0 : "best-available",
			evaluationContexts: e.evaluation_contexts ?? e.evaluation_environments ?? [],
			flagKeys: j(e.flag_keys) ? e.flag_keys : void 0
		}))(e, t), !e.evaluation_environments || e.evaluation_contexts || this._loggedEvaluationEnvironmentsDeprecation || (Hp.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this._loggedEvaluationEnvironmentsDeprecation = !0), F(e.flag_keys) || j(e.flag_keys) || Hp.error("Invalid flag_keys found:", e.flag_keys, "Expected array of non-empty strings");
	}
	get() {
		return this._snapshot;
	}
}, Wp = wo("[Error tracking]");
function Gp(e, t) {
	this.v = e, this.k = t;
}
function Kp(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); t > n; n++) r[n] = e[n];
	return r;
}
function qp(e, t) {
	return function(e) {
		if (Array.isArray(e)) return e;
	}(e) || function(e, t) {
		var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
		if (n != null) {
			var r, i, a, o, s = [], c = !0, l = !1;
			try {
				if (a = (n = n.call(e)).next, t === 0) {
					if (Object(n) !== n) return;
					c = !1;
				} else for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = !0);
			} catch (e) {
				l = !0, i = e;
			} finally {
				try {
					if (!c && n.return != null && (o = n.return(), Object(o) !== o)) return;
				} finally {
					if (l) throw i;
				}
			}
			return s;
		}
	}(e, t) || function(e, t) {
		if (e) {
			if (typeof e == "string") return Kp(e, t);
			var n = {}.toString.call(e).slice(8, -1);
			return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Kp(e, t) : void 0;
		}
	}(e, t) || function() {
		throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
	}();
}
function Jp(e) {
	var t, n;
	function r(t, n) {
		try {
			var a = e[t](n), o = a.value, s = o instanceof Gp;
			Promise.resolve(s ? o.v : o).then(function(n) {
				if (s) {
					var c = t === "return" && o.k ? t : "next";
					if (!o.k || n.done) return r(c, n);
					n = e[c](n).value;
				}
				i(!!a.done, n);
			}, function(e) {
				r("throw", e);
			});
		} catch (e) {
			i(2, e);
		}
	}
	function i(e, i) {
		e === 2 ? t.reject(i) : t.resolve({
			value: i,
			done: e
		}), (t = t.next) ? r(t.key, t.arg) : n = null;
	}
	this._invoke = function(e, i) {
		return new Promise(function(a, o) {
			var s = {
				key: e,
				arg: i,
				resolve: a,
				reject: o,
				next: null
			};
			n ? n = n.next = s : (t = n = s, r(e, i));
		});
	}, typeof e.return != "function" && (this.return = void 0);
}
Jp.prototype[typeof Symbol == "function" && Symbol.asyncIterator || "@@asyncIterator"] = function() {
	return this;
}, Jp.prototype.next = function(e) {
	return this._invoke("next", e);
}, Jp.prototype.throw = function(e) {
	return this._invoke("throw", e);
}, Jp.prototype.return = function(e) {
	return this._invoke("return", e);
};
var Yp = Object.entries, Xp = Object.keys, Zp = Object.setPrototypeOf, Qp = Object.isFrozen, $p = Object.getPrototypeOf, em = Object.getOwnPropertyDescriptor, tm = Object.freeze, nm = Object.seal, rm = Object.create, im = typeof Reflect < "u" && Reflect, am = im.apply, om = im.construct;
tm ||= function(e) {
	return e;
}, nm ||= function(e) {
	return e;
}, am ||= function(e, t) {
	for (var n = arguments.length, r = Array(n > 2 ? n - 2 : 0), i = 2; n > i; i++) r[i - 2] = arguments[i];
	return e.apply(t, r);
}, om ||= function(e) {
	for (var t = arguments.length, n = Array(t > 1 ? t - 1 : 0), r = 1; t > r; r++) n[r - 1] = arguments[r];
	return new e(...n);
};
var sm = Q([].forEach), cm = Q([].lastIndexOf), lm = Q([].pop), um = Q([].push), dm = Q([].slice), fm = Q([].splice), pm = Array.isArray, mm = Im(Set), hm = Q(Set.prototype.add), gm = Q(Set.prototype.has), _m = Q(Set.prototype.delete), vm = Im(Map), ym = Q(Map.prototype.get), bm = Q(Map.prototype.set), xm = Q("".toLowerCase), Sm = Q("".toString), Cm = Q("".match), wm = Q("".replace), Tm = Q("".indexOf), Em = Q("".trim), Dm = Q(0 .toString), Om = Q(Boolean.prototype.toString), km = typeof BigInt > "u" ? null : Q(BigInt.prototype.toString), Am = typeof Symbol > "u" ? null : Q(Symbol.prototype.toString), jm = Q({}.hasOwnProperty), Mm = Q({}.toString), Nm = /t/.test, Pm = function(e, t) {
	return e instanceof RegExp && (e.lastIndex = 0), am(Nm, e, [t]);
}, Fm = Im(TypeError);
function Q(e) {
	return function(t) {
		for (var n = arguments.length, r = Array(n > 1 ? n - 1 : 0), i = 1; n > i; i++) r[i - 1] = arguments[i];
		return am(e, t, r);
	};
}
function Im(e) {
	return function() {
		for (var t = arguments.length, n = Array(t), r = 0; t > r; r++) n[r] = arguments[r];
		return om(e, n);
	};
}
function $(e, t) {
	let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : xm;
	if (Zp && Zp(e, null), !pm(t)) return e;
	let r = t.length;
	for (; r--;) {
		let i = t[r];
		if (typeof i == "string") {
			let e = n(i);
			e !== i && (Qp(t) || (t[r] = e), i = e);
		}
		e[i] = !0;
	}
	return e;
}
function Lm(e) {
	for (let t = 0; e.length > t; t++) jm(e, t) || (e[t] = null);
	return e;
}
function Rm(e) {
	let t = rm(null);
	for (let r of Yp(e)) {
		var n = qp(r, 2);
		let i = n[0], a = n[1];
		jm(e, i) && (t[i] = pm(a) ? Lm(a) : a && typeof a == "object" && a.constructor === Object ? Rm(a) : a);
	}
	return t;
}
function zm(e) {
	let t = rm(null), n = Xp(e), r = n.length;
	for (; r--;) t[n[r]] = e[n[r]];
	return t;
}
function Bm(e, t) {
	for (; e !== null;) {
		let n = em(e, t);
		if (n) {
			if (n.get) return Q(n.get);
			if (typeof n.value == "function") return Q(n.value);
		}
		e = $p(e);
	}
	return function() {
		return null;
	};
}
var Vm = tm(/* @__PURE__ */ "a.abbr.acronym.address.area.article.aside.audio.b.bdi.bdo.big.blink.blockquote.body.br.button.canvas.caption.center.cite.code.col.colgroup.content.data.datalist.dd.decorator.del.details.dfn.dialog.dir.div.dl.dt.element.em.fieldset.figcaption.figure.font.footer.form.h1.h2.h3.h4.h5.h6.head.header.hgroup.hr.html.i.img.input.ins.kbd.label.legend.li.main.map.mark.marquee.menu.menuitem.meter.nav.nobr.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.section.select.shadow.slot.small.source.spacer.span.strike.strong.style.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.track.tt.u.ul.var.video.wbr".split(".")), Hm = tm(/* @__PURE__ */ "svg.a.altglyph.altglyphdef.altglyphitem.animatecolor.animatemotion.animatetransform.circle.clippath.defs.desc.ellipse.filter.font.g.glyph.glyphref.hkern.image.line.lineargradient.marker.mask.metadata.mpath.path.pattern.polygon.polyline.radialgradient.rect.stop.style.switch.symbol.text.textpath.title.tref.tspan.view.vkern".split(".")), Um = tm([
	"feBlend",
	"feColorMatrix",
	"feComponentTransfer",
	"feComposite",
	"feConvolveMatrix",
	"feDiffuseLighting",
	"feDisplacementMap",
	"feDistantLight",
	"feDropShadow",
	"feFlood",
	"feFuncA",
	"feFuncB",
	"feFuncG",
	"feFuncR",
	"feGaussianBlur",
	"feImage",
	"feMerge",
	"feMergeNode",
	"feMorphology",
	"feOffset",
	"fePointLight",
	"feSpecularLighting",
	"feSpotLight",
	"feTile",
	"feTurbulence"
]), Wm = tm([
	"animate",
	"color-profile",
	"cursor",
	"discard",
	"font-face",
	"font-face-format",
	"font-face-name",
	"font-face-src",
	"font-face-uri",
	"foreignobject",
	"hatch",
	"hatchpath",
	"mesh",
	"meshgradient",
	"meshpatch",
	"meshrow",
	"missing-glyph",
	"script",
	"set",
	"solidcolor",
	"unknown",
	"use"
]), Gm = tm(/* @__PURE__ */ "math.menclose.merror.mfenced.mfrac.mglyph.mi.mlabeledtr.mmultiscripts.mn.mo.mover.mpadded.mphantom.mroot.mrow.ms.mspace.msqrt.mstyle.msub.msup.msubsup.mtable.mtd.mtext.mtr.munder.munderover.mprescripts".split(".")), Km = tm([
	"maction",
	"maligngroup",
	"malignmark",
	"mlongdiv",
	"mscarries",
	"mscarry",
	"msgroup",
	"mstack",
	"msline",
	"msrow",
	"semantics",
	"annotation",
	"annotation-xml",
	"mprescripts",
	"none"
]), qm = tm(["#text"]), Jm = tm(/* @__PURE__ */ "accept.action.align.alt.autocapitalize.autocomplete.autopictureinpicture.autoplay.background.bgcolor.border.capture.cellpadding.cellspacing.checked.cite.class.clear.color.cols.colspan.command.commandfor.controls.controlslist.coords.crossorigin.datetime.decoding.default.dir.disabled.disablepictureinpicture.disableremoteplayback.download.draggable.enctype.enterkeyhint.exportparts.face.for.headers.height.hidden.high.href.hreflang.id.inert.inputmode.integrity.ismap.kind.label.lang.list.loading.loop.low.max.maxlength.media.method.min.minlength.multiple.muted.name.nonce.noshade.novalidate.nowrap.open.optimum.part.pattern.placeholder.playsinline.popover.popovertarget.popovertargetaction.poster.preload.pubdate.radiogroup.readonly.rel.required.rev.reversed.role.rows.rowspan.spellcheck.scope.selected.shape.size.sizes.slot.span.srclang.start.src.srcset.step.style.summary.tabindex.title.translate.type.usemap.valign.value.width.wrap.xmlns".split(".")), Ym = tm(/* @__PURE__ */ "accent-height.accumulate.additive.alignment-baseline.amplitude.ascent.attributename.attributetype.azimuth.basefrequency.baseline-shift.begin.bias.by.class.clip.clippathunits.clip-path.clip-rule.color.color-interpolation.color-interpolation-filters.color-profile.color-rendering.cx.cy.d.dx.dy.diffuseconstant.direction.display.divisor.dominant-baseline.dur.edgemode.elevation.end.exponent.fill.fill-opacity.fill-rule.filter.filterunits.flood-color.flood-opacity.font-family.font-size.font-size-adjust.font-stretch.font-style.font-variant.font-weight.fx.fy.g1.g2.glyph-name.glyphref.gradientunits.gradienttransform.height.href.id.image-rendering.in.in2.intercept.k.k1.k2.k3.k4.kerning.keypoints.keysplines.keytimes.lang.lengthadjust.letter-spacing.kernelmatrix.kernelunitlength.lighting-color.local.marker-end.marker-mid.marker-start.markerheight.markerunits.markerwidth.maskcontentunits.maskunits.max.mask.mask-type.media.method.mode.min.name.numoctaves.offset.operator.opacity.order.orient.orientation.origin.overflow.paint-order.path.pathlength.patterncontentunits.patterntransform.patternunits.pointer-events.points.preservealpha.preserveaspectratio.primitiveunits.r.rx.ry.radius.refx.refy.repeatcount.repeatdur.restart.result.rotate.scale.seed.shape-rendering.slope.specularconstant.specularexponent.spreadmethod.startoffset.stddeviation.stitchtiles.stop-color.stop-opacity.stroke-dasharray.stroke-dashoffset.stroke-linecap.stroke-linejoin.stroke-miterlimit.stroke-opacity.stroke.stroke-width.style.surfacescale.systemlanguage.tabindex.tablevalues.targetx.targety.transform.transform-origin.text-anchor.text-decoration.text-orientation.text-rendering.textlength.type.u1.u2.unicode.values.vector-effect.viewbox.visibility.version.vert-adv-y.vert-origin-x.vert-origin-y.width.word-spacing.wrap.writing-mode.xchannelselector.ychannelselector.x.x1.x2.xmlns.y.y1.y2.z.zoomandpan".split(".")), Xm = tm(/* @__PURE__ */ "accent.accentunder.align.bevelled.close.columnalign.columnlines.columnspacing.columnspan.denomalign.depth.dir.display.displaystyle.encoding.fence.frame.height.href.id.largeop.length.linethickness.lquote.lspace.mathbackground.mathcolor.mathsize.mathvariant.maxsize.minsize.movablelimits.notation.numalign.open.rowalign.rowlines.rowspacing.rowspan.rspace.rquote.scriptlevel.scriptminsize.scriptsizemultiplier.selection.separator.separators.stretchy.subscriptshift.supscriptshift.symmetric.voffset.width.xmlns".split(".")), Zm = tm([
	"xlink:href",
	"xml:id",
	"xlink:title",
	"xml:space",
	"xmlns:xlink"
]), Qm = nm(/{{[\w\W]*|^[\w\W]*}}/g), $m = nm(/<%[\w\W]*|^[\w\W]*%>/g), eh = nm(/\${[\w\W]*/g), th = nm(/{{|}}|\${|<%|%>/), nh = nm(/[^\t\n\f\r ]/), rh = nm(/\u0000/g), ih = nm(/^data-[\-\w.\u00B7-\uFFFF]+$/), ah = nm(/^aria-[\-\w]+$/), oh = nm(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i), sh = nm(/^(?:\w+script|data):/i), ch = nm(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g), lh = nm(/^html$/i), uh = nm(/^[a-z][.\w]*(-[.\w]+)+$/i), dh = nm(/<[/\w!]/g), fh = nm(/<[/\w]/g), ph = nm(/<[/\w]|^-?>|--!?>|<!-$/g), mh = nm(/<\/no(script|embed|frames)/i), hh = nm(/\/>/i), gh = nm(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i), _h = nm(/^[\r\n\t ]+/), vh = tm($({}, [
	"style",
	"script",
	"xmp",
	"iframe",
	"noembed",
	"noframes",
	"plaintext",
	"noscript"
])), yh = tm($({}, ["textarea", "title"])), bh = tm($({}, [
	"area",
	"base",
	"basefont",
	"bgsound",
	"br",
	"col",
	"embed",
	"frame",
	"hr",
	"img",
	"input",
	"keygen",
	"link",
	"meta",
	"param",
	"source",
	"track",
	"wbr"
])), xh = function() {
	return typeof window > "u" ? null : window;
}, Sh = function(e, t, n, r) {
	return jm(e, t) && pm(e[t]) ? $(r.base ? zm(r.base) : {}, e[t], r.transform) : n;
}, Ch = function(e, t, n) {
	let r = jm(e, t) ? e[t] : void 0;
	return r && typeof r == "object" ? Rm(r) : n;
}, wh = function e() {
	let t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : xh(), n = (t) => e(t);
	if (n.version = "3.5.0", n.removed = [], !t || !t.document || t.document.nodeType !== 9 || !t.Element) return n.isSupported = !1, n;
	let r = t.document, i = r, a = i.currentScript, o = t.HTMLTemplateElement, s = t.Node, c = t.NodeFilter, l = t.DOMParser, u = t.trustedTypes, d = t.Element.prototype, f = Bm(d, "cloneNode"), p = Bm(d, "remove"), m = Bm(d, "removeChild"), h = Bm(d, "removeAttributeNode"), g = Bm(d, "nextSibling"), _ = Bm(d, "childNodes"), v = Bm(d, "parentNode"), y = Bm(d, "shadowRoot"), b = Bm(d, "attributes"), x = s && s.prototype ? Bm(s.prototype, "nodeType") : null, S = s && s.prototype ? Bm(s.prototype, "nodeName") : null, C = s && s.prototype ? Bm(s.prototype, "ownerDocument") : null, w = function(e) {
		return x ? x(e) : e.nodeType;
	}, T = function(e) {
		return S ? S(e) : e.nodeName;
	}, E = function(e) {
		for (; e !== null;) {
			let t = em(e, "namespaceURI");
			if (t) return t.get ? Q(t.get) : null;
			e = $p(e);
		}
		return null;
	}(d), ee = function(e) {
		return E ? E(e) : e.namespaceURI;
	};
	if (typeof o == "function") {
		let e = r.createElement("template");
		e.content && e.content.ownerDocument && (r = e.content.ownerDocument);
	}
	let D, O, k = "", te = !1, ne = 0, re = function() {
		if (ne > 0) throw Fm("A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the \"DOMPurify and Trusted Types\" section of the README.");
	}, ie = function(e) {
		re(), ne++;
		try {
			return D.createHTML(e);
		} finally {
			ne--;
		}
	}, ae = function(e) {
		return D && je ? ie(e) : e;
	}, oe = r.implementation, se = r.createNodeIterator, ce = r.createDocumentFragment, le = r.getElementsByTagName, ue = i.importNode, A = {
		afterSanitizeAttributes: [],
		afterSanitizeElements: [],
		afterSanitizeShadowDOM: [],
		beforeSanitizeAttributes: [],
		beforeSanitizeElements: [],
		beforeSanitizeShadowDOM: [],
		uponSanitizeAttribute: [],
		uponSanitizeElement: [],
		uponSanitizeShadowNode: []
	};
	n.isSupported = typeof Yp == "function" && typeof v == "function" && oe && oe.createHTMLDocument !== void 0;
	let de = Qm, fe = $m, pe = eh, me = ih, he = ah, ge = sh, j = ch, M = uh, N = oh, P = null, F = $({}, [
		...Vm,
		...Hm,
		...Um,
		...Gm,
		...qm
	]), I = null, _e = $({}, [
		...Jm,
		...Ym,
		...Xm,
		...Zm
	]), L = null, R = null, z = null, ve = Object.seal(rm(null, {
		tagCheck: {
			writable: !0,
			configurable: !1,
			enumerable: !0,
			value: null
		},
		attributeCheck: {
			writable: !0,
			configurable: !1,
			enumerable: !0,
			value: null
		}
	})), ye = !0, be = !0, xe = !1, Se = !0, Ce = !1, we = !0, Te = !1, Ee = !1, De = null, Oe = null, ke = !1, Ae = !1, B = !1, je = !1, Me = !0, Ne = !1, Pe = "user-content-", Fe = !0, Ie = !1, Le = null, Re = null, ze = !1, Be = null, Ve = $({}, /* @__PURE__ */ "annotation-xml.audio.colgroup.desc.foreignobject.head.iframe.math.mi.mn.mo.ms.mtext.noembed.noframes.noscript.plaintext.script.selectedcontent.style.svg.template.thead.title.video.xmp".split(".")), He = null, Ue = $({}, [
		"audio",
		"video",
		"img",
		"source",
		"image",
		"track"
	]), We = null, Ge = $({}, [
		"alt",
		"class",
		"for",
		"id",
		"label",
		"name",
		"pattern",
		"placeholder",
		"role",
		"summary",
		"title",
		"value",
		"style",
		"xmlns"
	]), Ke = "http://www.w3.org/1998/Math/MathML", qe = "http://www.w3.org/2000/svg", Je = "http://www.w3.org/1999/xhtml", Ye = Je, Xe = !1, Ze = null, Qe = $({}, [
		Ke,
		qe,
		Je
	], Sm), $e = tm($({}, [
		"mi",
		"mo",
		"mn",
		"ms",
		"mtext"
	])), et = null, tt = tm($({}, ["annotation-xml"])), nt = null, rt = tm(rm(null)), it = $({}, [
		"title",
		"style",
		"font",
		"a",
		"script"
	]), at = null, ot = ["application/xhtml+xml", "text/html"], V = null, st = null, ct = null, lt = r.createElement("form"), ut = function(e) {
		return e instanceof RegExp || e instanceof Function;
	}, dt = function() {
		let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
		e && typeof e == "object" || (e = {}), e = Rm(e), at = ot.indexOf(e.PARSER_MEDIA_TYPE) === -1 ? "text/html" : e.PARSER_MEDIA_TYPE, V = at === "application/xhtml+xml" ? Sm : xm, P = Sh(e, "ALLOWED_TAGS", F, { transform: V }), I = Sh(e, "ALLOWED_ATTR", _e, { transform: V }), Ze = Sh(e, "ALLOWED_NAMESPACES", Qe, { transform: Sm }), We = Sh(e, "ADD_URI_SAFE_ATTR", Ge, {
			transform: V,
			base: Ge
		}), He = Sh(e, "ADD_DATA_URI_TAGS", Ue, {
			transform: V,
			base: Ue
		}), Be = Sh(e, "FORBID_CONTENTS", Ve, { transform: V }), R = Sh(e, "FORBID_TAGS", rm(null), { transform: V }), z = Sh(e, "FORBID_ATTR", rm(null), { transform: V }), ze = !!jm(e, "USE_PROFILES") && (e.USE_PROFILES && typeof e.USE_PROFILES == "object" ? Rm(e.USE_PROFILES) : e.USE_PROFILES), ye = !1 !== e.ALLOW_ARIA_ATTR, be = !1 !== e.ALLOW_DATA_ATTR, xe = e.ALLOW_UNKNOWN_PROTOCOLS || !1, Se = !1 !== e.ALLOW_SELF_CLOSE_IN_ATTR, Ce = e.SAFE_FOR_TEMPLATES || !1, we = !1 !== e.SAFE_FOR_XML, Te = e.WHOLE_DOCUMENT || !1, Ae = e.RETURN_DOM || !1, B = e.RETURN_DOM_FRAGMENT || !1, je = e.RETURN_TRUSTED_TYPE || !1, ke = e.FORCE_BODY || !1, Me = !1 !== e.SANITIZE_DOM, Ne = e.SANITIZE_NAMED_PROPS || !1, Fe = !1 !== e.KEEP_CONTENT, Ie = e.IN_PLACE || !1, N = function(e) {
			if (!e) return !1;
			try {
				return Pm(e, ""), !0;
			} catch {
				return !1;
			}
		}(e.ALLOWED_URI_REGEXP) ? e.ALLOWED_URI_REGEXP : oh, Ye = typeof e.NAMESPACE == "string" ? e.NAMESPACE : Je, et = Ch(e, "MATHML_TEXT_INTEGRATION_POINTS", $e), nt = Ch(e, "HTML_INTEGRATION_POINTS", tt);
		let t = Ch(e, "CUSTOM_ELEMENT_HANDLING", rt);
		if (L = rm(null), jm(t, "tagNameCheck") && ut(t.tagNameCheck) && (L.tagNameCheck = t.tagNameCheck), jm(t, "attributeNameCheck") && ut(t.attributeNameCheck) && (L.attributeNameCheck = t.attributeNameCheck), jm(t, "allowCustomizedBuiltInElements") && typeof t.allowCustomizedBuiltInElements == "boolean" && (L.allowCustomizedBuiltInElements = t.allowCustomizedBuiltInElements), nm(L), Ce && (be = !1), B && (Ae = !0), ze && ((jm(e, "ALLOWED_TAGS") || jm(e, "ALLOWED_ATTR")) && typeof console < "u" && typeof console.warn == "function" && console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together."), P = $({}, qm), I = rm(null), !0 === ze.html && ($(P, Vm), $(I, Jm)), !0 === ze.svg && ($(P, Hm), $(I, Ym), $(I, Zm)), !0 === ze.svgFilters && ($(P, Um), $(I, Ym), $(I, Zm)), !0 === ze.mathMl && ($(P, Gm), $(I, Xm), $(I, Zm))), ve.tagCheck = null, ve.attributeCheck = null, jm(e, "ADD_TAGS") && (typeof e.ADD_TAGS == "function" ? ve.tagCheck = e.ADD_TAGS : pm(e.ADD_TAGS) && (P === F && (P = zm(P)), $(P, e.ADD_TAGS, V))), jm(e, "ADD_ATTR") && (typeof e.ADD_ATTR == "function" ? ve.attributeCheck = e.ADD_ATTR : pm(e.ADD_ATTR) && (I === _e && (I = zm(I)), $(I, e.ADD_ATTR, V))), jm(e, "ADD_FORBID_CONTENTS") && pm(e.ADD_FORBID_CONTENTS) && (Be === Ve && (Be = zm(Be)), $(Be, e.ADD_FORBID_CONTENTS, V)), Fe && (P["#text"] = !0), Te && $(P, [
			"html",
			"head",
			"body"
		]), P.table && (P.tbody = !0, delete R.tbody), e.TRUSTED_TYPES_POLICY) {
			if (typeof e.TRUSTED_TYPES_POLICY.createHTML != "function") throw Fm("TRUSTED_TYPES_POLICY configuration option must provide a \"createHTML\" hook.");
			if (typeof e.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw Fm("TRUSTED_TYPES_POLICY configuration option must provide a \"createScriptURL\" hook.");
			let t = D;
			D = e.TRUSTED_TYPES_POLICY;
			try {
				k = ie("");
			} catch (e) {
				throw D = t, e;
			}
		} else e.TRUSTED_TYPES_POLICY === null ? (D = void 0, k = "") : (D === void 0 && (te ||= (O = function(e, t) {
			if (typeof e != "object" || typeof e.createPolicy != "function") return null;
			let n = null, r = "data-tt-policy-suffix";
			t && t.hasAttribute(r) && (n = t.getAttribute(r));
			let i = "dompurify" + (n ? "#" + n : "");
			try {
				return e.createPolicy(i, {
					createHTML: (e) => e,
					createScriptURL: (e) => e
				});
			} catch {
				return console.warn("TrustedTypes policy " + i + " could not be created."), null;
			}
		}(u, a), !0), D = O), D && typeof k == "string" && (k = ie("")));
		st = tm(e);
	}, ft = $({}, [
		...Hm,
		...Um,
		...Wm
	]), pt = $({}, [...Gm, ...Km]), mt = function(e) {
		um(n.removed, { element: e }), wt(e);
		try {
			v(e).removeChild(e);
		} catch {
			if (p(e), !v(e)) throw Fm("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
		}
	}, ht = function(e, t, n) {
		try {
			h(e, t);
		} catch {
			try {
				e.removeAttribute(n);
			} catch {}
		}
	}, gt = function(e, t, r) {
		if (!r) try {
			r = t.getAttributeNode(e);
		} catch {
			r = null;
		}
		if (um(n.removed, {
			attribute: r || null,
			from: t
		}), r) ht(t, r, e);
		else try {
			t.removeAttribute(e);
		} catch {}
		if (e === "is") {
			if (Ae || B) try {
				mt(t);
			} catch {}
			else try {
				t.setAttribute(e, "");
			} catch {}
		}
	}, _t = function(e, t) {
		let n = b(e);
		if (n) for (let r = n.length - 1; r >= 0; --r) {
			let i = n[r], a = i && i.name;
			typeof a != "string" || t && I[V(a)] || ht(e, i, a);
		}
	}, vt = function(e, t) {
		let n = arguments.length > 2 && arguments[2] !== void 0 && arguments[2], r = [e];
		for (; r.length > 0;) {
			let e = r.pop();
			if (!1 === t(e)) continue;
			if (n && w(e) === 1) {
				let t = y(e);
				Pt(t) && r.push(t);
			}
			let i = _(e);
			if (i) for (let e = i.length - 1; e >= 0; --e) r.push(i[e]);
		}
	}, yt = function(e) {
		vt(e, (e) => {
			w(e) === 1 && _t(e, !0);
		});
	}, bt = function(e) {
		let t = [];
		return vt(e, (e) => {
			t.push(e);
		}, !0), t;
	}, xt = function(e, t) {
		let r = !1;
		return sm(n.removed, (t) => {
			t.element && (r ||= t.element === e, yt(t.element));
		}), function(e, t) {
			let n = mm();
			sm(bt(e), (e) => {
				w(e) === 1 && hm(n, e);
			}), sm(t, (e) => {
				w(e) !== 1 || gm(n, e) || _t(e, !0);
			});
		}(e, t), r;
	}, St = function(e, t) {
		(function(e) {
			yt(e);
			let t = _(e);
			t && sm(dm(t), (t) => {
				try {
					m(e, t);
				} catch {}
			}), w(e) === 1 && _t(e, !1);
		})(e), xt(e, t);
	}, Ct = function(e, t, n, r) {
		let i = Dt(e), a;
		for (; a = i.nextNode();) gm(r, a) && !gm(Le, a) && (t && It(A.uponSanitizeShadowNode, a, null), qt(a, n));
	}, wt = function(e) {
		Le && (_m(Le, e), ym(Re, e) === void 0 && bm(Re, e, 0));
	}, Tt = function(e, t) {
		return !!we && (e === "patchsrc" || e === "for" && t !== "label" && t !== "output");
	}, Et = function(e) {
		let t = null, n = null;
		if (ke) e = "<remove></remove>" + e;
		else {
			let t = Cm(e, _h);
			n = t && t[0];
		}
		at === "application/xhtml+xml" && Ye === Je && (e = "<html xmlns=\"http://www.w3.org/1999/xhtml\"><head></head><body>" + e + "</body></html>");
		let i = D ? ie(e) : e;
		if (Ye === Je) try {
			t = new l().parseFromString(i, at);
		} catch {}
		if (!t || !t.documentElement) {
			t = oe.createDocument(Ye, "template", null);
			try {
				t.documentElement.innerHTML = Xe ? k : i;
			} catch {}
		}
		let a = t.body || t.documentElement;
		return e && n && a.insertBefore(r.createTextNode(n), a.childNodes[0] || null), Ye === Je ? le.call(t, Te ? "html" : "body")[0] : Te ? t.documentElement : a;
	}, Dt = function(e) {
		let t = arguments.length > 1 && arguments[1] !== void 0 && arguments[1], n = C ? C(e) : e.ownerDocument;
		return se.call(n || e, e, (t ? 0 : c.SHOW_ELEMENT) | c.SHOW_COMMENT | c.SHOW_TEXT | c.SHOW_PROCESSING_INSTRUCTION | c.SHOW_CDATA_SECTION, null);
	}, Ot = function(e) {
		return e = wm(e, de, " "), e = wm(e, fe, " "), wm(e, pe, " ");
	}, kt = function(e) {
		jt(e);
		let t = e.querySelectorAll?.call(e, "template");
		t && sm(t, (e) => {
			Pt(e.content) && kt(e.content);
		});
	}, At = $({}, [
		"caption",
		"colgroup",
		"col",
		"thead",
		"tbody",
		"tfoot",
		"tr",
		"td",
		"th",
		"style",
		"script",
		"template"
	]), jt = function(e) {
		(function(e) {
			if (at === "application/xhtml+xml") return;
			let t = e.querySelectorAll?.call(e, "table,tbody,thead,tfoot,tr,colgroup");
			t && t.length !== 0 && sm(t, (t) => {
				sm(dm(_(t)), (n) => {
					let r = w(n);
					if (!(r === 3 ? Pm(nh, n.data) : r === 1 && !At[xm(T(n))])) return;
					let i = t;
					for (; i && xm(T(i)) !== "table";) i = i === e ? null : v(i);
					let a = i && i !== e ? v(i) : null;
					if (a) try {
						a.insertBefore(n, i);
					} catch {}
				});
			});
		})(e), e.normalize();
		let t = Dt(e, !0), n = null, r = t.nextNode();
		for (; r;) {
			let e = r.data;
			if (Pm(rh, e) && (e = wm(e, rh, ""), r.data = e), Pm(th, e) && (e = Ot(e), r.data = e), e && w(r) === 3) {
				if (n) {
					let t = n.data;
					Pm(th, t[t.length - 1] + e[0]) && (n.data = Ot(t + e[0]));
				}
				n = r;
			}
			r = t.nextNode();
		}
	}, Mt = function(e) {
		let t = S ? S(e) : null;
		return typeof t == "string" && V(t) === "form" && (typeof e.nodeName != "string" || typeof e.textContent != "string" || typeof e.removeChild != "function" || e.attributes !== b(e) || typeof e.removeAttribute != "function" || typeof e.removeAttributeNode != "function" || typeof e.getAttributeNode != "function" || typeof e.setAttribute != "function" || typeof e.namespaceURI != "string" || typeof e.insertBefore != "function" || typeof e.hasChildNodes != "function" || e.nodeType !== x(e) || e.childNodes !== _(e));
	}, Nt = function(e) {
		if (!x || typeof e != "object" || !e) return null;
		try {
			let t = x(e);
			return typeof t == "number" ? t : null;
		} catch {
			return null;
		}
	}, Pt = function(e) {
		return Nt(e) === 11;
	}, Ft = function(e) {
		return Nt(e) !== null;
	};
	function It(e, t, r) {
		e.length !== 0 && sm(e, (e) => {
			e.call(n, t, r, st);
		});
	}
	let Lt = function(e, t) {
		if (e instanceof RegExp) return Pm(e, t);
		if (e instanceof Function) {
			for (var n = arguments.length, r = Array(n > 2 ? n - 2 : 0), i = 2; n > i; i++) r[i - 2] = arguments[i];
			return !!e(t, ...r);
		}
		return !1;
	}, Rt = function(e, t, n, r) {
		return e.length === 0 ? t : t === n || t === r ? zm(t) : t;
	}, zt = function(e, t) {
		return e !== t && v(e) === null && (Ie && yt(e), wt(e), !0);
	}, Bt = function(e, t) {
		if (function(e) {
			if (!Le) return;
			hm(Le, e);
			let t = ym(Re, e);
			if (t !== void 0) {
				if (t >= 8) throw Fm("the tree kept changing during in-place sanitization; refusing to return it");
				bm(Re, e, t + 1);
			}
		}(e), It(A.beforeSanitizeElements, e, null), zt(e, t)) return !0;
		if (Mt(e)) return mt(e), !0;
		let r = V(T(e)), i = w(e);
		if (P = Rt(A.uponSanitizeElement, P, F, De), It(A.uponSanitizeElement, e, {
			tagName: r,
			allowedTags: P
		}), zt(e, t)) return !0;
		if (function(e, t, n) {
			return !!(we && n === 1 && e.hasChildNodes() && !Ft(e.firstElementChild) && Pm(dh, e.textContent) && Pm(dh, e.innerHTML)) || !(!we || n !== 1 || !function(e, t) {
				let n = !!bh[t], r = !!vh[t];
				return !!(n || r || yh[t]) && ee(e) === Je && (n ? e.hasChildNodes() : !!Ft(e.firstElementChild) || r && typeof e.textContent == "string" && Pm(dh, e.textContent));
			}(e, t)) || n === 7 || !(!we || n !== 8 || !Pm(ph, e.data));
		}(e, r, i)) return mt(e), !0;
		if ((R[r] || !(ve.tagCheck instanceof Function && ve.tagCheck(r)) && !P[r]) && function(e, t, n) {
			if (!R[t] && Ut(t) && Lt(L.tagNameCheck, t)) return !1;
			if (Fe && !Be[t] && !Be[xm(t)]) {
				let t = v(e), r = _(e);
				if (r && t) for (let i = r.length - 1; i >= 0; --i) {
					let a = e === n ? f(r[i], !0) : r[i];
					t.insertBefore(a, g(e));
				}
			}
			return mt(e), !0;
		}(e, r, t)) return !0;
		if (i === 1 && !function(e) {
			let t = ee(e), n = xm(T(e)), r = v(e), i = Ye, a = "template";
			return r && w(r) === 1 && (i = ee(r), a = xm(T(r))), !!Ze[t] && (t === qe ? function(e, t, n) {
				return t === Je ? e === "svg" : t === Ke ? e === "svg" && (n === "annotation-xml" || et[n]) : !!ft[e];
			}(n, i, a) : t === Ke ? function(e, t, n) {
				return t === Je ? e === "math" : t === qe ? e === "math" && nt[n] : !!pt[e];
			}(n, i, a) : t === Je ? function(e, t, n) {
				return !(t === qe && !nt[n]) && !(t === Ke && !et[n]) && !pt[e] && (it[e] || !ft[e]);
			}(n, i, a) : at === "application/xhtml+xml");
		}(e) || (r === "noscript" || r === "noembed" || r === "noframes") && Pm(mh, e.innerHTML)) return mt(e), !0;
		if (Ce && i === 3) {
			let t = e.textContent, r = Ot(t);
			t !== r && (um(n.removed, { element: e.cloneNode() }), e.textContent = r);
		}
		return It(A.afterSanitizeElements, e, null), zt(e, t);
	}, Vt = function(e, t, n) {
		if (z[t] || Tt(t, e) || Me && (t === "id" || t === "name") && (n in r || n in lt)) return !1;
		let i = I[t] || ve.attributeCheck instanceof Function && ve.attributeCheck(t, e);
		if (be && Pm(me, t) || ye && Pm(he, t)) return !0;
		if (!i) return Ut(e) && Lt(L.tagNameCheck, e) && Lt(L.attributeNameCheck, t, e) || t === "is" && L.allowCustomizedBuiltInElements && Lt(L.tagNameCheck, n);
		if (We[t]) return !0;
		let a = wm(n, j, "");
		return !(!Pm(N, a) && (t !== "src" && t !== "xlink:href" && t !== "href" || e === "script" || Tm(n, "data:") !== 0 || !He[e]) && (!xe || Pm(ge, a)) && n);
	}, Ht = $({}, [
		"annotation-xml",
		"color-profile",
		"font-face",
		"font-face-format",
		"font-face-name",
		"font-face-src",
		"font-face-uri",
		"missing-glyph"
	]), Ut = function(e) {
		return !Ht[xm(e)] && Pm(M, e);
	}, Wt = function(e, t, n, r) {
		if (D && typeof u == "object" && typeof u.getAttributeType == "function" && !n) switch (u.getAttributeType(e, t)) {
			case "TrustedHTML": return ie(r);
			case "TrustedScriptURL": return function(e) {
				re(), ne++;
				try {
					return D.createScriptURL(e);
				} finally {
					ne--;
				}
			}(r);
		}
		return r;
	}, Gt = function(e, t, n, r) {
		try {
			return n ? e.setAttributeNS(n, t, r) : e.setAttribute(t, r), !Mt(e) || (mt(e), !1);
		} catch {
			return gt(t, e), !1;
		}
	}, Kt = function(e, t) {
		return !(!we || !Pm(gh, t)) || xm(e) === "attributename" && Tm(t, "href") !== -1;
	}, qt = function(e, t) {
		Bt(e, t), function(e, t) {
			if (It(A.beforeSanitizeAttributes, e, null), zt(e, t)) return;
			let r = w(i = e) === 1 ? b(i) : null;
			var i;
			if (!r || Mt(e)) return;
			I = Rt(A.uponSanitizeAttribute, I, _e, Oe);
			let a = {
				attrName: "",
				attrValue: "",
				keepAttr: !0,
				allowedAttributes: I,
				forceKeepAttr: void 0
			}, o = r.length, s = V(T(e));
			for (; o--;) {
				let t = r[o];
				if (!t) continue;
				let i = t.name, c = t.namespaceURI, l = t.value, u = V(i), d = l, f = i === "value" ? d : Em(d), p = !1;
				a.attrName = u, a.attrValue = f, a.keepAttr = !0, a.forceKeepAttr = void 0, It(A.uponSanitizeAttribute, e, a), f = a.attrValue, !Ne || u !== "id" && u !== "name" || Tm(f, Pe) === 0 || (gt(i, e, t), f = Pe + f, p = !0), Kt(i, f) ? gt(i, e, t) : a.forceKeepAttr || (!a.keepAttr || !Se && Pm(hh, f) ? gt(i, e, t) : (Ce && (f = Ot(f)), Vt(s, u, f) ? (f = Wt(s, u, c, f), f !== d && Gt(e, i, c, f) && p && lm(n.removed)) : gt(i, e, t)));
			}
			It(A.afterSanitizeAttributes, e, null), zt(e, t);
		}(e, t), Pt(e.content) && Jt(e.content);
	}, Jt = function(e) {
		let t = null, n = Dt(e);
		for (It(A.beforeSanitizeShadowDOM, e, null); t = n.nextNode();) if (It(A.uponSanitizeShadowNode, t, null), qt(t, e), w(t) === 1) {
			let e = y(t);
			Pt(e) && (Yt(e), Jt(e));
		}
		Ce && jt(e), It(A.afterSanitizeShadowDOM, e, null);
	}, Yt = function(e) {
		let t = [{
			node: e,
			shadow: null
		}];
		for (; t.length > 0;) {
			let e = t.pop();
			if (e.shadow) {
				Jt(e.shadow);
				continue;
			}
			let n = e.node, r = w(n) === 1, i = _(n);
			if (i) for (let e = i.length - 1; e >= 0; --e) t.push({
				node: i[e],
				shadow: null
			});
			if (r) {
				let e = S ? S(n) : null;
				if (typeof e == "string" && V(e) === "template") {
					let e = n.content;
					Pt(e) && t.push({
						node: e,
						shadow: null
					});
				}
			}
			if (r) {
				let e = y(n);
				Pt(e) && t.push({
					node: null,
					shadow: e
				}, {
					node: e,
					shadow: null
				});
			}
		}
	};
	return n.sanitize = function(e) {
		let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, r = ct, a = P, o = I, s = n.removed;
		ct = null;
		try {
			return function(e) {
				let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, r = null, a = null, o = null, s = null;
				if (Xe = !e, Xe && (e = "<!-->"), typeof e != "string" && !Ft(e) && typeof (e = function(e) {
					switch (typeof e) {
						case "string": return e;
						case "number": return Dm(e);
						case "boolean": return Om(e);
						case "bigint": return km ? km(e) : "0";
						case "symbol": return Am ? Am(e) : "Symbol()";
						case "undefined":
						default: return Mm(e);
						case "function":
						case "object": {
							if (e === null) return Mm(e);
							let t = e, n = Bm(t, "toString");
							if (typeof n == "function") {
								let e = n(t);
								return typeof e == "string" ? e : Mm(e);
							}
							return Mm(e);
						}
					}
				}(e)) != "string") throw Fm("dirty is not a string, aborting");
				if (!n.isSupported) return e;
				Ee ? (P = De, I = Oe) : dt(t), ct = st, n.removed = [];
				let c = Ie && typeof e != "string" && Ft(e), l = [], u = Le, d = Re;
				if (c) {
					we && vt(e, (e) => {
						let t = w(e);
						if (t === 7 || t === 8 && Pm(fh, e.data)) {
							try {
								p(e);
							} catch {}
							return !1;
						}
						if (t === 1) {
							let t = e, n = V(T(e));
							try {
								t.hasAttribute && t.hasAttribute("patchsrc") && t.removeAttribute("patchsrc"), t.hasAttribute && t.hasAttribute("for") && Tt("for", n) && t.removeAttribute("for");
							} catch {}
						}
						return !0;
					}), l = bt(e);
					let t = T(e);
					if (typeof t == "string") {
						let n = V(t);
						if (!P[n] || R[n]) throw St(e, l), Fm("root node is forbidden and cannot be sanitized in-place");
					}
					if (Mt(e)) throw St(e, l), Fm("root node is clobbered and cannot be sanitized in-place");
					Le = mm(), Re = vm();
				} else if (Ft(e)) r = Et("<!---->"), a = r.ownerDocument.importNode(e, !0), a.nodeType === 1 && a.nodeName === "BODY" || a.nodeName === "HTML" ? r = a : r.appendChild(a), Yt(r);
				else {
					if (!Ae && !Ce && !Te && e.indexOf("<") === -1) return ae(e);
					if (r = Et(e), !r) return Ae ? null : je ? k : "";
				}
				r && ke && mt(r.firstChild);
				let f = c ? e : r;
				try {
					c && Yt(e);
					let t = Dt(f);
					for (; o = t.nextNode();) qt(o, f);
					c && function(e, t) {
						let n = Le, r = null, i = () => (r || (r = mm(), sm(t, (e) => {
							hm(r, e);
						})), r);
						for (let t = 0;; t++) {
							let r = bt(e), a = [e], o = !1;
							if (sm(r, (e) => {
								w(e) === 11 ? um(a, e) : o || gm(n, e) || (o = gm(i(), e));
							}), !o) return;
							if (t >= 8) throw Fm("the tree kept changing during in-place sanitization; refusing to return it");
							sm(a, (t, n) => {
								Ct(t, n > 0, e, i());
							});
						}
					}(e, l);
				} catch (t) {
					throw c && St(e, l), t;
				} finally {
					Le = u, Re = d;
				}
				if (c) {
					if (xt(e, l)) throw Fm("a node selected for removal could not be safely returned; refusing to sanitize in place");
					return Ce && kt(e), e;
				}
				if (Ae) {
					if (Ce && kt(r), B) for (s = ce.call(r.ownerDocument); r.firstChild;) s.appendChild(r.firstChild);
					else s = r;
					return (I.shadowroot || I.shadowrootmode) && (s = ue.call(i, s, !0)), s;
				}
				Ce && jt(r);
				let m = Te ? r.outerHTML : r.innerHTML;
				return Te && P["!doctype"] && r.ownerDocument && r.ownerDocument.doctype && r.ownerDocument.doctype.name && Pm(lh, r.ownerDocument.doctype.name) && (m = "<!DOCTYPE " + r.ownerDocument.doctype.name + ">\n" + m), ae(m);
			}(e, t);
		} finally {
			ct = r, r && (Ee || dt(r), P = a, I = o, n.removed = s);
		}
	}, n.setConfig = function() {
		dt(arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}), Ee = !0, De = P, Oe = I;
	}, n.clearConfig = function() {
		st = null, Ee = !1, De = null, Oe = null, D = O, k = "";
	}, n.isValidAttribute = function(e, t, n) {
		st || dt({});
		let r = V(e), i = V(t);
		return (typeof n != "string" || !(Kt(t, n) || !Se && Pm(hh, n))) && Vt(r, i, n);
	}, n.addHook = function(e, t) {
		typeof t == "function" && jm(A, e) && um(A[e], t);
	}, n.removeHook = function(e, t) {
		if (jm(A, e)) {
			if (t !== void 0) {
				let n = cm(A[e], t);
				return n === -1 ? void 0 : fm(A[e], n, 1)[0];
			}
			return lm(A[e]);
		}
	}, n.removeHooks = function(e) {
		jm(A, e) && (A[e] = []);
	}, n.removeAllHooks = function() {
		A = {
			afterSanitizeAttributes: [],
			afterSanitizeElements: [],
			afterSanitizeShadowDOM: [],
			beforeSanitizeAttributes: [],
			beforeSanitizeElements: [],
			beforeSanitizeShadowDOM: [],
			uponSanitizeAttribute: [],
			uponSanitizeElement: [],
			uponSanitizeShadowNode: []
		};
	}, n;
}(), Th = "Refusing to render web experiment since the viewer is a likely bot", Eh = {
	ADD_ATTR: (e, t) => e === "target" && t === "a" || e === "form" && /^(button|fieldset|input|output|select|textarea)$/.test(t),
	ADD_URI_SAFE_ATTR: ["form"]
}, Dh, Oh = {
	icontains: (e, t) => t.toLowerCase().indexOf(e.toLowerCase()) > -1,
	not_icontains: (e, t) => t.toLowerCase().indexOf(e.toLowerCase()) === -1,
	regex: (e, t) => gn(t, e),
	not_regex: (e, t) => vn.not_regex([e], [t]),
	exact: (e, t) => t === e,
	is_not: (e, t) => t !== e
}, kh = wo("[Conversations]"), Ah = "Conversations not available yet.";
function jh(e, t) {
	let n = e?.flushIntervalMs ?? 3e3, r = e?.maxBufferSize ?? 100, i = t?.consoleCapture ? void 0 : e?.maxLogsPerInterval ?? 1e3, a = F(i) ? Math.max(r, 2048) : Math.max(r, i), o = H(H({}, function() {
		let e = "", t = "";
		try {
			var n;
			let r = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0, i = r == null || (n = r.navigator) == null ? void 0 : n.userAgent;
			i && ([e, t] = Nt(i));
		} catch {}
		return function(e, t) {
			let n = function(e) {
				if (e) return {}.hasOwnProperty.call(eo, e) ? eo[e] : e;
			}(e);
			return H(H({}, n ? { "os.name": n } : {}), t ? { "os.version": t } : {});
		}(e, t);
	}()), e?.resourceAttributes);
	return {
		serviceName: o?.["service.name"] ?? e?.serviceName ?? t?.serviceNameDefault,
		serviceVersion: o?.["service.version"] ?? e?.serviceVersion,
		environment: o?.["deployment.environment"] ?? e?.environment,
		resourceAttributes: o,
		beforeSend: e?.beforeSend,
		flushIntervalMs: n,
		maxBufferSize: r,
		maxQueueSize: a,
		maxBatchRecordsPerPost: 100,
		rateCapWindowMs: n,
		maxLogsPerInterval: i,
		backgroundFlushBudgetMs: 0,
		terminationFlushBudgetMs: 0
	};
}
var Mh = [
	"debug",
	"log",
	"warn",
	"error",
	"info"
], Nh = "console", Ph = "__posthogHandledLogsRequestError", Fh = (e, t) => {
	let n = e instanceof Error ? e : Error(t);
	return n[Ph] = !0, n;
}, Ih = (e) => !!e && typeof e == "object" && !0 === e[Ph], Lh = class {
	get _coreLogger() {
		return H(H({}, this._logger), {}, { error: (...e) => {
			e.some(Ih) || this._logger.error(...e);
		} });
	}
	constructor(e, t) {
		this._configSource = e, this._getSdkContext = t, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = wo("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted = !1, this._disposed = !1, this._consoleBuffer = [], this._consoleRecorderUnpatchers = [], this._isRecordingConsole = !1, this._isRecordingConsoleEntry = !1, this._listeningForReconnect = !1, this._onReconnect = () => {
			var e, t;
			this._disposed || (this._consecutiveStatusZeroFailures = 0, (e = this._core) == null || e.onReconnect(), (t = this._consoleCore) == null || t.onReconnect());
		}, this._isLogsEnabled = !!e.get()?.captureConsoleLogs;
	}
	get _isRequestReady() {
		return !0;
	}
	_getConsoleLoader() {}
	_listenForReconnect() {
		if (!this._listeningForReconnect) {
			try {
				this._window = typeof window > "u" ? void 0 : window;
			} catch {
				this._window = void 0;
			}
			this._window && (K(this._window, "online", this._onReconnect), this._listeningForReconnect = !0);
		}
	}
	_buildCore(e, t, n, r) {
		this._listenForReconnect();
		let i = jh(this._configSource.get(), n);
		return [new uo(this._createHost(e, t), i, this._coreLogger, () => this._getSdkContext(), (e) => e(), void 0, r), i];
	}
	_getCore() {
		let e = this._configSource.get();
		var t;
		return this._core && this._resolvedFrom === e || ((t = this._core) == null || t.reset(), this._resolvedFrom = e, [this._core, this._resolvedConfig] = this._buildCore(() => this._queue, (e) => {
			this._queue = e;
		})), this._core;
	}
	_getConsoleCore() {
		let e = this._configSource.get();
		var t;
		return this._consoleCore && this._consoleResolvedFrom === e || ((t = this._consoleCore) == null || t.reset(), this._consoleResolvedFrom = e, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore(() => this._consoleQueue, (e) => {
			this._consoleQueue = e;
		}, {
			serviceNameDefault: "posthog-browser-logs",
			consoleCapture: !0
		}, Nh)), this._consoleCore;
	}
	setup(e) {
		if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = e, this._logger = e.logger.createLogger("[logs]"), xf(e.kv.initialize(), () => {
			this._disposed || this._finishSetup(e);
		});
	}
	_finishSetup(e) {
		var t;
		this._listenForReconnect(), (t = this._configSource.get()) != null && t.captureConsoleLogs && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && e.kv.get(this._configSource.captureHintKey)) && this._startConsoleRecorder();
		let n = !1, r = e.onRemoteConfig((e) => {
			n = e.ok && !0 === e.config.logs?.captureConsoleLogs, this.onRemoteConfig(e);
		});
		this._disposed ? r.dispose() : (this._remoteConfigSubscription = r, n || this.loadIfEnabled());
	}
	dispose() {
		var e, t, n, r, i, a, o;
		this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), (e = this._remoteConfigSubscription) == null || e.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, (t = this._window) == null || t.removeEventListener("online", this._onReconnect), (n = this._consoleLogsDispose) == null || n.call(this), this._consoleLogsDispose = void 0, (r = this._core) == null || r.clearQueue(), (i = this._consoleCore) == null || i.clearQueue(), (a = this._core) == null || a.reset(), (o = this._consoleCore) == null || o.reset());
	}
	onRemoteConfig(e) {
		var t;
		if (this._disposed) return;
		let n = e.ok ? e.config.logs?.captureConsoleLogs : void 0;
		R(n) ? this._stopRecorderStartedByPersistedHint() : ((t = this._client) == null || t.kv.set(this._configSource.captureHintKey, !!n), n ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRecorderStartedByPersistedHint());
	}
	reset() {
		var e, t, n, r;
		this._stopConsoleRecorder(), (e = this._core) == null || e.clearQueue(), this._queue = [], (t = this._core) == null || t.reset(), (n = this._consoleCore) == null || n.clearQueue(), this._consoleQueue = [], (r = this._consoleCore) == null || r.reset(), this._consecutiveStatusZeroFailures = 0;
	}
	captureLog(e) {
		!this._disposed && this._client && this._getCore().captureLog(e);
	}
	captureConsoleLog(e) {
		!this._disposed && this._client && this._getConsoleCore().captureLog(e);
	}
	captureBufferedConsoleLog(e, t, n) {
		!this._disposed && this._client && this._getConsoleCore().captureLog(e, {
			context: t,
			occurredAtMs: n
		});
	}
	_onOptOut() {
		var e;
		this._stopConsoleRecorder(), (e = this._consoleCore) == null || e.clearQueue(), this._consoleQueue = [];
	}
	_stopRecorderStartedByPersistedHint() {
		this._isLogsEnabled || this._stopConsoleRecorder();
	}
	_startConsoleRecorder() {
		if (this._isRecordingConsole || !this._window?.console) return;
		let e = jh(this._configSource.get()).maxBufferSize, t = !0;
		this._consoleRecorderUnpatchers.push(() => {
			t = !1;
		});
		for (let n of Mh) {
			let r;
			try {
				r = cf(this._window.console[n]);
			} catch {
				continue;
			}
			r && this._consoleRecorderUnpatchers.push(yf(this._window.console, n, (i) => {
				let a = (...r) => {
					try {
						t && this._recordConsoleEntry(n, r, e);
					} catch {}
					return i.apply(this._window.console, r);
				};
				return a.__rrweb_original__ = r, a;
			}));
		}
		this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout(() => {
			this._stopConsoleRecorder();
		}, 3e4);
	}
	_recordConsoleEntry(e, t, n) {
		if (this._isRecordingConsole && !this._isRecordingConsoleEntry && t.length !== 0) {
			if (this._client?.canCapture) {
				if (n > this._consoleBuffer.length) {
					this._isRecordingConsoleEntry = !0;
					try {
						this._consoleBuffer.push({
							level: e,
							args: t,
							occurredAtMs: Date.now(),
							context: this._getSdkContext()
						});
					} finally {
						this._isRecordingConsoleEntry = !1;
					}
				}
			} else this._stopConsoleRecorder();
		}
	}
	_stopConsoleRecorder() {
		if (this._consoleBuffer = [], this._isRecordingConsole) {
			this._isRecordingConsole = !1, this._consoleRecorderTimeout &&= (clearTimeout(this._consoleRecorderTimeout), void 0);
			for (let e of this._consoleRecorderUnpatchers) e();
			this._consoleRecorderUnpatchers = [];
		}
	}
	_takeConsoleBuffer() {
		let e = this._consoleBuffer;
		return this._stopConsoleRecorder(), e;
	}
	get logger() {
		return this._capture_logger ||= {
			trace: (e, t) => this.captureLog({
				body: e,
				level: "trace",
				attributes: t
			}),
			debug: (e, t) => this.captureLog({
				body: e,
				level: "debug",
				attributes: t
			}),
			info: (e, t) => this.captureLog({
				body: e,
				level: "info",
				attributes: t
			}),
			warn: (e, t) => this.captureLog({
				body: e,
				level: "warn",
				attributes: t
			}),
			error: (e, t) => this.captureLog({
				body: e,
				level: "error",
				attributes: t
			}),
			fatal: (e, t) => this.captureLog({
				body: e,
				level: "fatal",
				attributes: t
			})
		}, this._capture_logger;
	}
	flushLogs(e) {
		this._client && (e ? this._flushViaTransport(e) : (this._core && this._core.flush().catch((e) => this._logFlushError(e)), this._consoleCore && this._consoleCore.flush().catch((e) => this._logFlushError(e))));
	}
	flush() {
		var e = this;
		return B(function* () {
			let t = e._core?.flush().catch((t) => e._logFlushError(t)), n = e._consoleCore?.flush().catch((t) => e._logFlushError(t));
			yield t, yield n;
		})();
	}
	_logFlushError(e) {
		Ih(e) || this._logger.error("PostHog logs flush failed:", e);
	}
	loadIfEnabled() {
		if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
		let e = this._getConsoleLoader();
		if (e) {
			this._isLoading = !0;
			try {
				e((e, t) => {
					if (this._isLoading = !1, !this._disposed && this._isLogsEnabled) {
						if (e || !t) this._logger.error("Could not load logs script", e), this._stopConsoleRecorder();
						else {
							let e = this._takeConsoleBuffer();
							this._consoleLogsDispose = t.initialize(this._client), this._isLoaded = !0, e.length > 0 && t.replay(this._client, e);
						}
					}
				});
			} catch (e) {
				throw this._isLoading = !1, e;
			}
		} else this._stopConsoleRecorder();
	}
	_createHost(e, t) {
		let n = this._client;
		return {
			get isDisabled() {
				return !1;
			},
			get optedOut() {
				return !n.canCapture;
			},
			getPersistedProperty: (t) => t === se.LogsQueue ? e() : void 0,
			setPersistedProperty(e, n) {
				e === se.LogsQueue && t(n ?? []);
			},
			_sendLogsBatch: (e) => this._sendLogsBatch(e),
			getLibraryId: () => n.library.name,
			getLibraryVersion: () => n.library.version
		};
	}
	_sendLogsBatch(e) {
		return new Promise((t) => {
			if (el(this._consecutiveStatusZeroFailures, 3)) return void t({
				kind: "fatal",
				error: Fh(void 0, "logs endpoint is unreachable, dropping batch")
			});
			let n = !1, r = (e) => {
				n || (n = !0, clearTimeout(i), t(e));
			}, i = setTimeout(() => {
				this._logger.warn("Logs request timed out before receiving a response"), r({
					kind: "retry-later",
					error: Fh(void 0, "logs request timed out")
				});
			}, 9e4), a = this._isRequestReady;
			this._client.sendRequest("/i/v1/logs", {
				method: "POST",
				query: { token: this._client.projectToken },
				body: e,
				compression: "best-available",
				timeoutMs: 6e4
			}).then((e) => {
				let t = e.statusCode;
				this._trackEndpointReachability(t, a), t >= 200 && 300 > t ? r({ kind: "ok" }) : t === 413 ? r({ kind: "too-large" }) : t !== 0 && t !== 408 && t !== 429 && 500 > t ? r({
					kind: "fatal",
					error: /* @__PURE__ */ Error(`logs request failed with status ${t}`)
				}) : t === 0 ? (e.error || this._logger.warn("Logs request failed before receiving an HTTP response"), r({
					kind: "retry-later",
					error: Fh(e.error, "logs request failed before receiving an HTTP response")
				})) : r({
					kind: "retry-later",
					error: e.error ?? /* @__PURE__ */ Error(`logs request failed with status ${t}`)
				});
			}, (e) => {
				r({
					kind: "retry-later",
					error: e
				});
			});
		});
	}
	_trackEndpointReachability(e, t) {
		(e !== 0 || t) && (this._consecutiveStatusZeroFailures = tl(e, this._consecutiveStatusZeroFailures, 3, () => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes.")));
	}
	_flushViaTransport(e) {
		this._queue.length > 0 && this._drainQueueViaTransport(e, this._queue, this._resolvedConfig, this._client.library.name, (e) => {
			this._queue = e;
		}), this._consoleQueue.length > 0 && this._drainQueueViaTransport(e, this._consoleQueue, this._consoleResolvedConfig, Nh, (e) => {
			this._consoleQueue = e;
		});
	}
	_drainQueueViaTransport(e, t, n, r, i) {
		if (t.length === 0) return;
		let a = t.map((e) => e.record);
		i([]);
		let o = oo(a, ao(n, this._client.library.name, this._client.library.version), r, this._client.library.version);
		this._client.sendRequest("/i/v1/logs", {
			method: "POST",
			query: { token: this._client.projectToken },
			body: o,
			compression: "best-available",
			transport: e,
			timeoutMs: 6e4
		}).catch((e) => this._logFlushError(e));
	}
}, Rh = wo("[NetworkMetrics]"), zh = {
	"http:": 80,
	"https:": 443
}, Bh = /* @__PURE__ */ new Set([
	"CONNECT",
	"DELETE",
	"GET",
	"HEAD",
	"OPTIONS",
	"PATCH",
	"POST",
	"PUT",
	"TRACE"
]), Vh = (e) => I(e) && e.toLowerCase().indexOf("text/event-stream") === 0, Hh = (e) => {
	try {
		return e();
	} catch {
		return;
	}
}, Uh = (e, t) => {
	let n = String(t);
	return {
		method: String(e).toUpperCase(),
		url: qc(n)?.href || n
	};
}, Wh = (e, t, n, r, i, a, o = !1) => {
	try {
		var s;
		let c = i();
		if (!c) return;
		let l = n || void 0, u = kd() - r, d = qc(t.url);
		if (d && d.protocol !== "http:" && d.protocol !== "https:") return;
		let f = {
			url: d?.href || t.url,
			method: t.method
		}, p = M(c.name) ? c.name(f) : I(c.name) ? c.name : "http.client.request.duration";
		if (!p) return;
		let m = o && !l ? void 0 : ((e, t) => e ? 400 > e ? void 0 : String(e) : t?.name || "_OTHER")(l, a), h = H(H(H(H(H({}, ((e) => {
			let t = Bh.has(e) ? e : "_OTHER";
			return H({ "http.request.method": t }, t === "_OTHER" && e !== t ? { "http.request.method_original": e } : {});
		})(f.method)), d ? ((e) => {
			return {
				"server.address": e.hostname.startsWith("[") && e.hostname.endsWith("]") ? e.hostname.slice(1, -1) : e.hostname,
				"server.port": Number(e.port) || zh[e.protocol],
				"url.scheme": e.protocol.slice(0, -1),
				"url.template": (t = e.pathname, t.split("/").map((e) => ((e) => /^\d+$/.test(e) || e.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(e))(e) ? ":id" : e).join("/"))
			};
			var t;
		})(d) : {}), l ? { "http.response.status_code": l } : {}), m ? { "error.type": m } : {}), c.attributes?.call(c, f, {
			status: l,
			durationMs: u
		}));
		(s = e.metrics) == null || s.histogram(p, u, {
			unit: "ms",
			attributes: h
		});
	} catch (e) {
		Rh.error("Failed to record network metric", e);
	}
}, Gh = () => {}, Kh = (e, t) => M(i?.fetch) ? yf(i, "fetch", (n) => function(...r) {
	let i = kd(), a = n.apply(this, r);
	if (!t()) return a;
	try {
		let [n, o] = r, s = Uh(o?.method ?? n?.method ?? "GET", n?.url ?? n);
		return a.then((n) => (Vh(Hh(() => {
			var e;
			return n == null || (e = n.headers) == null ? void 0 : e.get("content-type");
		})) || Wh(e, s, n?.status, i, t, void 0, !0), n), (n) => {
			throw Wh(e, s, void 0, i, t, n), n;
		});
	} catch (e) {
		return Rh.error("Failed to observe fetch", e), a;
	}
}) : Gh, qh = (e, t) => {
	var n;
	let r = i == null || (n = i.XMLHttpRequest) == null ? void 0 : n.prototype;
	if (!r) return Gh;
	let a = /* @__PURE__ */ new WeakMap(), o = yf(r, "open", (e) => function(...t) {
		try {
			wu.has(this) || a.set(this, Uh(t[0], t[1]));
		} catch (e) {
			Rh.error("Failed to observe XHR open", e);
		}
		return e.apply(this, t);
	}), s = yf(r, "send", (n) => function(...r) {
		let i, o;
		try {
			let n = a.get(this);
			if (n && t()) {
				let r = kd(), a = () => Vh(Hh(() => this.getResponseHeader("content-type"))), s = !1;
				o = () => {
					this.readyState === 2 && (s = a());
				}, i = () => {
					this.removeEventListener("loadend", i), this.removeEventListener("readystatechange", o), s || a() || Wh(e, n, this.status, r, t);
				}, K(this, "readystatechange", o), K(this, "loadend", i);
			}
		} catch (e) {
			Rh.error("Failed to observe XHR send", e);
		}
		try {
			return n.apply(this, r);
		} catch (e) {
			throw i && this.removeEventListener("loadend", i), o && this.removeEventListener("readystatechange", o), e;
		}
	});
	return () => {
		o(), s();
	};
}, Jh = /* @__PURE__ */ new WeakMap(), Yh = /* @__PURE__ */ new Set([
	"$comment",
	"$defs",
	"$id",
	"$schema",
	"additionalProperties",
	"default",
	"definitions",
	"deprecated",
	"description",
	"examples",
	"minProperties",
	"properties",
	"readOnly",
	"required",
	"title",
	"type",
	"writeOnly"
]), Xh = {
	maxStringLength: 2048,
	truncationSuffix: "..."
}, Zh = {
	maxStringLength: 2048,
	truncationSuffix: "..."
};
function Qh(e) {
	if (e) return !0 === e ? {
		intent: !0,
		model: !0
	} : {
		intent: !1 !== e.intent,
		model: !1 !== e.model
	};
}
function $h(e, t) {
	return {}.hasOwnProperty.call(e, t);
}
function eg(e, t) {
	let n = Object.create(e);
	return t && Object.defineProperty(n, "inputSchema", {
		configurable: !0,
		enumerable: !0,
		writable: !0,
		value: t
	}), n;
}
function tg(e, t, n = !1) {
	if (!I(e)) return;
	let r = e.trim();
	return r ? (n ? za(r, Xh) : r).slice(0, t) : void 0;
}
function ng(e) {
	try {
		return N(e) && !0 === e.isError;
	} catch {
		return !1;
	}
}
function rg(e) {
	return za(e || "Unknown error", Zh).slice(0, 2048);
}
function ig(e, t) {
	try {
		return rg(t ? function(e) {
			try {
				return !N(e) || !j(e.content) ? void 0 : e.content.filter((e) => N(e) && e.type === "text" && I(e.text)).map((e) => e.text).join(" ").trim() || void 0;
			} catch {
				return;
			}
		}(e) : N(e) && I(e.message) ? e.message : I(e) ? e : String(e));
	} catch {
		return "Unknown error";
	}
}
function ag(e, t, n) {
	return t.errorResult ? [{
		type: "Error",
		value: n,
		mechanism: {
			type: "generic",
			handled: !0,
			synthetic: !0,
			exception_id: 0
		}
	}] : e.buildProperties(t.error, { handled: !0 }).$exception_list.map((e) => H(H({}, e), {}, { value: rg(e.value) }));
}
function og(e, t) {
	if (t) return "Error";
	try {
		if (!N(e)) return "Error";
		let t = I(e.name) ? e.name.trim() : "", n = e.constructor;
		return t && t !== "Error" || !M(n) || n.name === "Error" || (t = n.name), (t || "Error").slice(0, 256);
	} catch {
		return "Error";
	}
}
function sg(e, t) {
	return {
		message: ig(e, t),
		type: og(e, t)
	};
}
af.__defaultExtensionClasses = H({}, {
	featureFlags: class extends pp {
		constructor(e) {
			let t = new Up(e.config, e._shouldDisableFlags());
			super(t), this.name = Dd, this._instance = e, this._mutableConfigSource = t;
		}
		get _crossTabPersistence() {
			return this._instance.persistence;
		}
		get _responseFormat() {
			return Vp;
		}
		updateConfig(e, t) {
			this._mutableConfigSource.update(e, t), this._onConfigUpdated();
		}
	},
	sessionRecording: class {
		get _config() {
			return this._instance.config;
		}
		get _persistence() {
			return this._instance.persistence;
		}
		get started() {
			return !!this._lazyLoadedSessionRecording?.isStarted;
		}
		get status() {
			return this.isReplayOff ? Br : this._recordingStatus === "awaiting_config" || this._recordingStatus === "missing_config" ? this._recordingStatus : this._lazyLoadedSessionRecording?.status ?? this._recordingStatus;
		}
		constructor(e) {
			if (this._instance = e, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = Br, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._selectMaskingFn = void 0, this._documentWasEverVisible = (() => {
				var e, t;
				if (!s?.visibilityState || s.visibilityState === "visible") return !0;
				let n = i == null || (e = i.performance) == null || (t = e.getEntriesByType) == null ? void 0 : t.call(e, "visibility-state");
				return !n?.length || n.some((e) => e.name === "visible");
			})(), this._onVisibilityChange = () => {
				var e, t;
				s?.visibilityState === "visible" && (this._documentWasEverVisible = !0, (e = this._lazyLoadedSessionRecording) == null || (t = e.setDocumentWasEverVisible) == null || t.call(e, !0));
			}, !this._instance.sessionManager) throw Of.error("started without valid sessionManager"), /* @__PURE__ */ Error("[SessionRecording] started without valid sessionManager. This is a bug.");
			if (this._config.cookieless_mode === "always") throw Error("[SessionRecording] cannot be used with cookieless_mode=\"always\"");
			let t = this._instance.get_property(Dr);
			var n;
			I(t) && t[0] === "!" && ((n = this._persistence) == null || n.unregister("$session_is_sampled")), s != null && s.addEventListener && K(s, "visibilitychange", this._onVisibilityChange);
		}
		initialize() {
			this.startIfEnabledOrStop();
		}
		dispose({ discardBufferedEvents: e = !1 } = {}) {
			var t;
			this._sessionRecordingDisposed = !0, s == null || (t = s.removeEventListener) == null || t.call(s, "visibilitychange", this._onVisibilityChange), e ? this._discardRecording(!0) : this.stopRecording();
		}
		get _isRecordingEnabled() {
			let e = !!this._instance.get_property("$session_recording_remote_config")?.enabled, t = !this._config.disable_session_recording, n = this._config.disable_session_recording || this._instance.consent.isOptedOut();
			return i && e && t && !n;
		}
		get isReplayOff() {
			return !!this._config.disable_session_recording || this._instance.consent.isOptedOut() || !1 === this._instance.get_property("$session_recording_remote_config")?.enabled;
		}
		startIfEnabledOrStop(e) {
			if (this._sessionRecordingDisposed) return;
			if (this._lazyLoadedSessionRecording) {
				if (this._selectMaskingFn !== this._config.session_recording?.selectMaskingFn) Y._remove(zr(this._config)), this._lazyLoadedSessionRecording.discard({ discardProducerEvents: !0 }), this._selectMaskingFn = void 0;
				else if (this._lazyLoadedSessionRecording.isStarted && this._isRecordingEnabled) return void (this._checkSelectMaskingSupport() || this._discardRecording(!0));
			}
			let t = !F(Object.assign) && !F(Array.from);
			this._isRecordingEnabled && t ? (this._lazyLoadAndStart(e), Of.info("starting")) : (this._recordingStatus = Br, this.stopRecording());
		}
		_lazyLoadAndStart(e) {
			var t;
			if (this._isRecordingEnabled) {
				if (this._recordingStatus !== "awaiting_config" && this._recordingStatus !== "missing_config" && (this._recordingStatus = Vr), h != null && (t = h.__PosthogExtensions__) != null && (t = t.rrweb) != null && t.record && h.__PosthogExtensions__?.initSessionRecording) this._onScriptLoaded(e);
				else {
					var n;
					let t = this._instance.sessionManager;
					(n = g(this._instance)) == null || n(this._instance, this._scriptName, (n) => {
						if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === t) return n ? (this._instance.register_for_session({ $sdk_debug_recording_script_not_loaded: !0 }), Of.error("could not load recorder", n)) : void this._onScriptLoaded(e);
						this._recordingStatus = "disabled";
					});
				}
			}
		}
		stopRecording() {
			var e, t;
			(e = this._persistFlagsOnSessionListener) == null || e.call(this), this._persistFlagsOnSessionListener = void 0, (t = this._lazyLoadedSessionRecording) == null || t.stop();
		}
		_discardRecording(e = !1) {
			var t, n, r;
			e && (this._selectMaskingFn || (t = this._config.session_recording) != null && t.selectMaskingFn) && Y._remove(zr(this._config)), (n = this._persistFlagsOnSessionListener) == null || n.call(this), this._persistFlagsOnSessionListener = void 0, (r = this._lazyLoadedSessionRecording) == null || r.discard({ discardProducerEvents: e }), this._selectMaskingFn = void 0;
		}
		_resetSampling() {
			var e, t;
			(e = this._persistence) == null || e.unregister("$session_is_sampled"), (t = this._persistence) == null || t.unregister("$replay_sample_rate");
		}
		_validateSampleRate(e, t) {
			if (R(e)) return null;
			let n = z(e) ? e : parseFloat(e);
			return typeof (r = n) != "number" || !Number.isFinite(r) || 0 > r || r > 1 ? (Of.warn(`${t} must be between 0 and 1. Ignoring invalid value:`, e), null) : n;
			var r;
		}
		_persistRemoteConfig(e) {
			if (this._persistence) {
				var t;
				let n = this._persistence, r = () => {
					let t = !1 === e.sessionRecording ? void 0 : e.sessionRecording, r = this._validateSampleRate(this._config.session_recording?.sampleRate, "session_recording.sampleRate"), i = this._validateSampleRate(t?.sampleRate, "remote config sampleRate"), a = r ?? i;
					R(a) && this._resetSampling();
					let o = t?.minimumDurationMilliseconds;
					n.register({ [xr]: H(H({
						cache_timestamp: Date.now(),
						enabled: !!t
					}, t), {}, {
						networkPayloadCapture: H({ capturePerformance: e.capturePerformance }, t?.networkPayloadCapture),
						canvasRecording: {
							enabled: t?.recordCanvas,
							fps: t?.canvasFps,
							quality: t?.canvasQuality
						},
						sampleRate: a,
						minimumDurationMilliseconds: F(o) ? null : o,
						endpoint: t?.endpoint,
						triggerMatchType: t?.triggerMatchType,
						masking: t?.masking,
						urlTriggers: t?.urlTriggers,
						version: t?.version,
						triggerGroups: t?.triggerGroups
					}) });
				};
				r(), (t = this._persistFlagsOnSessionListener) == null || t.call(this), this._persistFlagsOnSessionListener = this._instance.sessionManager?.onSessionId(r);
			}
		}
		onRemoteConfig(e) {
			let t = e.ok ? e.config : void 0;
			t && "sessionRecording" in t ? !1 === t.sessionRecording ? (this._persistRemoteConfig(t), this._discardRecording()) : (this._persistRemoteConfig(t), this.startIfEnabledOrStop()) : (this._recordingStatus === "awaiting_config" && (this._recordingStatus = "missing_config", this._instance.register_for_session({ [Fi]: !0 }), Of.warn("config refresh failed, recording will not start until page reload")), this.startIfEnabledOrStop());
		}
		log(e, t = "log") {
			this._lazyLoadedSessionRecording?.log ? this._lazyLoadedSessionRecording.log(e, t) : Of.warn("log called before recorder was ready");
		}
		get _scriptName() {
			var e, t;
			let n = (e = this._instance) == null || (e = e.persistence) == null ? void 0 : e.get_property(xr);
			return (n == null || (t = n.scriptConfig) == null ? void 0 : t.script) || "lazy-recorder";
		}
		_isRemoteConfigFresh() {
			let e = this._instance.get_property(xr);
			if (!e) return !1;
			let t;
			try {
				t = typeof e == "object" ? e : JSON.parse(e);
			} catch (e) {
				return Of.warn("persisted remote config for session recording is invalid and will be ignored", e), !1;
			}
			return !R(t.cache_timestamp) && 36e5 >= Date.now() - t.cache_timestamp;
		}
		_checkSelectMaskingSupport() {
			var e, t;
			return !this._config.session_recording?.selectMaskingFn || !(!0 !== ((e = h.__PosthogExtensions__) == null || (e = e.rrweb) == null || (e = e.record) == null ? void 0 : e.supportsSelectMasking) || !0 !== ((t = h.__PosthogExtensions__) == null || (t = t.initSessionRecording) == null ? void 0 : t.supportsSelectMasking) || this._lazyLoadedSessionRecording && !0 !== this._lazyLoadedSessionRecording.supportsSelectMasking) || (this._recordingStatus = Br, Of.error("Session recording has not started: the recorder does not support selectMaskingFn."), !1);
		}
		_onScriptLoaded(e) {
			var t, n;
			if (this._sessionRecordingDisposed || !this._isRecordingEnabled || !this._instance.sessionManager) return void (this._recordingStatus = Br);
			if (!h.__PosthogExtensions__?.initSessionRecording) return Of.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({ [Pi]: !0 });
			if (!this._checkSelectMaskingSupport()) return;
			if (this._lazyLoadedSessionRecording || (this._lazyLoadedSessionRecording = h.__PosthogExtensions__?.initSessionRecording(this._instance, this._documentWasEverVisible), this._lazyLoadedSessionRecording._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this._checkSelectMaskingSupport()) return void this._discardRecording(!0);
			if (!this._isRemoteConfigFresh()) {
				if (this._recordingStatus === "missing_config" || this._recordingStatus === "awaiting_config") return;
				this._recordingStatus = "awaiting_config", Of.info("persisted remote config is stale, requesting fresh config before starting"), new Wl(this._instance).load();
				return;
			}
			this._recordingStatus = Vr, (t = (n = this._lazyLoadedSessionRecording).setDocumentWasEverVisible) == null || t.call(n, this._documentWasEverVisible);
			let r = this._config.session_recording?.selectMaskingFn;
			this._lazyLoadedSessionRecording.start(e), this._selectMaskingFn = r, this._lazyLoadedSessionRecording.isStarted && r !== this._config.session_recording?.selectMaskingFn && this.startIfEnabledOrStop();
		}
		onRRwebEmit(e) {
			var t, n;
			(t = this._lazyLoadedSessionRecording) == null || (n = t.onRRwebEmit) == null || n.call(t, e);
		}
		overrideLinkedFlag() {
			var e, t;
			this._lazyLoadedSessionRecording || (t = this._persistence) == null || t.register({ $replay_override_linked_flag: !0 }), (e = this._lazyLoadedSessionRecording) == null || e.overrideLinkedFlag();
		}
		overrideSampling() {
			var e, t;
			this._lazyLoadedSessionRecording || (t = this._persistence) == null || t.register({ $replay_override_sampling: !0 }), (e = this._lazyLoadedSessionRecording) == null || e.overrideSampling();
		}
		overrideTrigger(e) {
			var t, n;
			this._lazyLoadedSessionRecording || (n = this._persistence) == null || n.register({ [e === "url" ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0 }), (t = this._lazyLoadedSessionRecording) == null || t.overrideTrigger(e);
		}
		get sdkDebugProperties() {
			if (this.isReplayOff) return { $recording_status: Br };
			let e = {};
			for (let t of kf) {
				let n = this._instance.sessionPersistence?.get_property(t);
				F(n) || (e[t] = n);
			}
			return H(H({}, e), this._lazyLoadedSessionRecording?.sdkDebugProperties || { $recording_status: this.status });
		}
		tryAddCustomEvent(e, t) {
			return !!this._lazyLoadedSessionRecording?.tryAddCustomEvent(e, t);
		}
		flushBeforeIdentityReset() {
			var e, t;
			(e = this._lazyLoadedSessionRecording) == null || (t = e.flushBeforeIdentityReset) == null || t.call(e);
		}
		stopBeforeOptOut() {
			var e, t;
			let n = this._lazyLoadedSessionRecording;
			n && ((e = n.flushBeforeIdentityReset) == null || e.call(n), n.isStarted && n.stop(), (t = n.flushBeforeIdentityReset) == null || t.call(n));
		}
		discardHeldDataOnStop() {
			var e, t;
			(e = this._lazyLoadedSessionRecording) == null || (t = e.discardHeldDataOnStop) == null || t.call(e);
		}
	},
	autocapture: class extends Ed {
		constructor(e) {
			super(new sf(e)), this.instance = e;
		}
	},
	historyAutocapture: class {
		constructor(e) {
			this._isFlushingPageview = !1, this._instance = e, this._lastLocation = this._getCurrentLocation();
		}
		initialize() {
			this.startIfEnabled();
		}
		get isEnabled() {
			let e = this._getCaptureOptions();
			return !!(e.path || e.search || this._shouldCaptureHashChanges(e));
		}
		startIfEnabled() {
			this.isEnabled && (U.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges());
		}
		startIfEnabledOrStop() {
			this.stop(), this._lastLocation = this._getCurrentLocation(), this.startIfEnabled();
		}
		stop() {
			this._popstateListener && this._popstateListener(), this._popstateListener = void 0, this._hashchangeListener && this._hashchangeListener(), this._hashchangeListener = void 0, U.info("History API monitoring stopped");
		}
		monitorHistoryChanges() {
			i && i.history && (this._patchHistoryMethod("pushState"), this._patchHistoryMethod("replaceState"), this._setupPopstateListener(), this._shouldCaptureHashChanges() && this._setupHashchangeListener());
		}
		_patchHistoryMethod(e) {
			if (!i || i.history[e]?.__posthog_wrapped__) return;
			let t = this;
			yf(i.history, e, (n) => function(r, a, o) {
				var s;
				t._isUrlChanging(o) && t._flushPendingPageview(), n.call(this, r, a, o), t._capturePageview(e, !t._isFlushingPageview && (i == null || (s = i.event) == null ? void 0 : s.type) !== "popstate");
			});
		}
		_getCurrentLocation() {
			let e = i?.location;
			if (e?.pathname) return {
				pathname: e.pathname,
				search: e.search,
				hash: e.hash
			};
		}
		_getCaptureOptions() {
			let e = this._instance.config.capture_pageview;
			return e === "history_change" ? { path: !0 } : N(e) ? e : {};
		}
		_shouldCaptureHashChanges(e = this._getCaptureOptions()) {
			return !!e.hash && !this._instance.config.disable_capture_url_hashes;
		}
		_hasLocationChanged(e) {
			let t = this._getCaptureOptions(), n = this._lastLocation;
			return !(!n || !(t.path && e.pathname !== n.pathname || t.search && e.search !== n.search || this._shouldCaptureHashChanges(t) && e.hash !== n.hash));
		}
		_capturePageview(e, t = !1) {
			try {
				t || this._flushPendingPageview();
				let n = this._getCurrentLocation();
				if (!n) return;
				if (this._hasLocationChanged(n)) {
					let n = () => this._instance.capture(Bi, { navigation_type: e });
					t ? (this._pendingPageview = n, Promise.resolve().then(() => this._flushPendingPageview())) : n();
				}
				this._lastLocation = n;
			} catch (t) {
				U.error(`Error capturing ${e} pageview`, t);
			}
		}
		_isUrlChanging(e) {
			return !(R(e) || !i) && qc(String(e))?.href !== i.location?.href;
		}
		_flushPendingPageview() {
			let e = this._pendingPageview;
			if (e) {
				this._pendingPageview = void 0, this._isFlushingPageview = !0;
				try {
					e();
				} catch (e) {
					U.error("Error capturing deferred pageview", e);
				} finally {
					this._isFlushingPageview = !1;
				}
				this._lastLocation = this._getCurrentLocation();
			}
		}
		_setupPopstateListener() {
			if (this._popstateListener) return;
			let e = () => {
				this._capturePageview("popstate");
			};
			K(i, "popstate", e), this._popstateListener = () => {
				i && i.removeEventListener("popstate", e);
			};
		}
		_setupHashchangeListener() {
			if (this._hashchangeListener) return;
			let e = () => {
				this._capturePageview("hashchange");
			};
			K(i, "hashchange", e), this._hashchangeListener = () => {
				i && i.removeEventListener("hashchange", e);
			};
		}
	},
	heatmaps: class {
		get _config() {
			return this.instance.config;
		}
		constructor(e) {
			this._enabledServerSide = !1, this._initialized = !1, this._mouseMoveCapturing = !1, this._consentChangedAt = 0, this._flushInterval = null, this._deadClickPoints = /* @__PURE__ */ new WeakMap(), this.instance = e, this._enabledServerSide = !!this.instance.persistence?.props[ai];
			let t = this.instance.persistence?.props[oi];
			(L(t) || Pf(t)) && (this._urlAllowlist = t), this.rageclicks = new gd(e.config.rageclick);
		}
		initialize() {
			this.startIfEnabled();
		}
		get flushIntervalMilliseconds() {
			let e = 5e3;
			return N(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (e = this._config.capture_heatmaps.flush_interval_milliseconds), e;
		}
		get isEnabled() {
			return this._urlAllowlist?.length !== 0 && (R(this._config.capture_heatmaps) ? R(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps);
		}
		startIfEnabled() {
			if (this.isEnabled) {
				if (this._initialized) return;
				Mf.info("starting..."), this._setupListeners(), this._onVisibilityChange();
			} else clearInterval(this._flushInterval ?? void 0), this._removeListeners(), this.getAndClearBuffer();
		}
		onRemoteConfig(e) {
			if (!e.ok) return;
			let t = e.config;
			if (!("heatmaps" in t)) return void (F(this._urlAllowlist) && this._setUrlAllowlist(null));
			let n = t.heatmaps, r = N(i = n) && !0 === i.urlAllowlistEnforced && i.captureMode !== "all" ? i.captureMode === "url_allowlist" && Pf(i.urlAllowlist) ? i.urlAllowlist : [] : null;
			var i;
			let a = !!n && r?.length !== 0, o = this.instance.persistence;
			if (o) {
				o.register({ [ai]: a });
				let e = L(r) || !o._isCookieOnly() && 2e3 >= JSON.stringify(r).length;
				n && e ? o.register({ [oi]: r }) : o.unregister(oi);
			}
			this._enabledServerSide = a, this._setUrlAllowlist(r), this.startIfEnabled();
		}
		_setUrlAllowlist(e) {
			this._urlAllowlist = e;
			let t = this._buffer;
			if (e && t && !this._hasCaptureHooks) for (let n of Object.keys(t)) Af(n, e) || delete t[n];
		}
		get _hasCaptureHooks() {
			return !(!this._config.sanitize_properties && !this._config.before_send);
		}
		filterHeatmapEvent(e) {
			let t = this._urlAllowlist;
			if (!t) return e;
			let n = e.properties.$heatmap_data;
			if (!N(n)) return;
			let r = {}, i = !1;
			for (let e of Object.keys(n)) Af(e, t) && (r[e] = n[e], i = !0);
			if (!i) return;
			let a = H(H({}, e.properties), {}, { $heatmap_data: r });
			for (let e of jf) delete a[e];
			let o = H(H({}, e), {}, { properties: a });
			return delete o.$set_once, o;
		}
		_heatmapUrlFor(e) {
			if (F(e)) return;
			let t = this._buildHeatmapUrl(e);
			if (!this._urlAllowlist || this._hasCaptureHooks || Af(t, this._urlAllowlist)) return t;
			Mf.info("not capturing heatmap data, URL is not in the capture URL allowlist", t);
		}
		_buildHeatmapUrl(e) {
			let t = this._config.disable_capture_url_hashes ? qt(e) : e, n = this._config.custom_personal_data_properties;
			return Qc(t, this._config.mask_personal_data_properties ? [...Zc, ...n || []] : [], Jc);
		}
		getAndClearBuffer() {
			let e = this._buffer;
			return this._buffer = void 0, e;
		}
		discardPending() {
			this._consentChangedAt = Date.now(), this._deadClickPoints = /* @__PURE__ */ new WeakMap(), clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = void 0, this.getAndClearBuffer();
		}
		_onDeadClick(e) {
			if (!Nf(e.originalEvent) || this._consentChangedAt >= e.timestamp || !this.instance.is_capturing()) return;
			let t = this._deadClickPoints.get(e.originalEvent);
			t && (this._deadClickPoints.delete(e.originalEvent), this._capture(t.url, H(H({}, t.properties), {}, { type: "deadclick" })));
		}
		_onVisibilityChange() {
			this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = s?.visibilityState === "visible" ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null;
		}
		_setupListeners() {
			i && s && (this._flushHandler = this._flush.bind(this), K(i, zi, this._flushHandler), this._onClickHandler = (e) => this._onClick(e || i?.event), K(s, "click", this._onClickHandler, { capture: !0 }), this._onMouseMoveHandler = (e) => this._onMouseMove(e || i?.event), K(s, "mousemove", this._onMouseMoveHandler, { capture: !0 }), this._deadClicksCapture = new Fc(this.instance, Nc, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), K(s, ne, this._onVisibilityChange_handler), this._initialized = !0);
		}
		_removeListeners() {
			var e;
			i && s && (this._flushHandler && i.removeEventListener(zi, this._flushHandler), this._onClickHandler && s.removeEventListener("click", this._onClickHandler, { capture: !0 }), this._onMouseMoveHandler && s.removeEventListener("mousemove", this._onMouseMoveHandler, { capture: !0 }), this._onVisibilityChange_handler && s.removeEventListener(ne, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = void 0, (e = this._deadClicksCapture) == null || e.stop(), this._deadClickPoints = /* @__PURE__ */ new WeakMap(), this._initialized = !1);
		}
		_getProperties(e, t) {
			let n = this.instance.scrollManager.scrollY(), r = this.instance.scrollManager.scrollX(), a = this.instance.scrollManager.scrollElement(), o = function(e, t, n) {
				let r = e;
				for (; r && us(r) && !ds(r, "body");) {
					if (r === n) return !1;
					let e;
					try {
						e = (r.ownerDocument?.defaultView ?? i)?.getComputedStyle(r).position;
					} catch {
						return !1;
					}
					if (A(t, e)) return !0;
					r = Ts(r);
				}
				return !1;
			}(xs(e), ["fixed", "sticky"], a);
			return {
				x: e.clientX + (o ? 0 : r),
				y: e.clientY + (o ? 0 : n),
				target_fixed: o,
				type: t
			};
		}
		_onClick(e) {
			var t;
			if (ls(e.target) || !Nf(e) || !this.instance.is_capturing()) return;
			let n = this._heatmapUrlFor(i?.location.href);
			if (F(n)) return;
			let r = this._getProperties(e, "click");
			this._deadClickPoints.set(e, {
				url: n,
				properties: r
			}), (t = this.rageclicks) != null && t.isRageClick(e.clientX, e.clientY, (/* @__PURE__ */ new Date()).getTime(), xs(e)) && Bs(xs(e), this.instance.config.rageclick) && this._capture(n, H(H({}, r), {}, { type: "rageclick" })), this._capture(n, r);
		}
		_onMouseMove(e) {
			if (ls(e.target) || !Nf(e)) return;
			F(this._mouseMoveTimeout) && (this._mouseMoveCapturing = this.instance.is_capturing()), clearTimeout(this._mouseMoveTimeout);
			let t = i?.location.href;
			this._mouseMoveTimeout = setTimeout(() => {
				if (this._mouseMoveTimeout = void 0, !this._mouseMoveCapturing || !this.instance.is_capturing() || i?.location.href !== t) return;
				let n = this._heatmapUrlFor(t);
				F(n) || this._capture(n, this._getProperties(e, "mousemove"));
			}, 500);
		}
		_capture(e, t) {
			(1e3 > this._bufferedPointCount() || this._canFlush()) && (this._buffer = this._buffer || {}, this._buffer[e] || (this._buffer[e] = []), this._buffer[e].push(t), 1e3 > this._bufferedPointCount() || this._flush());
		}
		_bufferedPointCount() {
			let e = this._buffer;
			if (!e) return 0;
			let t = 0;
			for (let n of Object.keys(e)) t += e[n].length;
			return t;
		}
		_canFlush() {
			return !F(this._urlAllowlist) || this.instance._shouldDisableFlags();
		}
		_flush() {
			this._buffer && !P(this._buffer) && this._canFlush() && this.instance.capture("$$heatmap", { $heatmap_data: this.getAndClearBuffer() });
		}
	},
	deadClicksAutocapture: Fc,
	webVitalsAutocapture: class extends Df {
		constructor(e) {
			super({
				getConfig: () => e.config,
				loadObservers: (t, n) => ((e, t, n) => {
					var r;
					let i = () => {
						let e = t(), n = h.__PosthogExtensions__, r = n?.postHogWebVitalsCallbacksByFlavor;
						return r?.[e] || (e === "web-vitals" && F(r) ? n?.postHogWebVitalsCallbacks : void 0);
					}, a = i();
					a ? n(a) : (r = g(e)) == null || r(e, t(), (e) => {
						if (e) return void U.error("[Web Vitals] failed to load script", e);
						let t = i();
						t ? n(t) : U.error("[Web Vitals] callbacks not loaded - not starting");
					});
				})(e, t, n)
			});
		}
	},
	exceptionObserver: class {
		constructor(e) {
			this._buffer = [], this._disposed = !1, this._startCapturing = () => {
				if (!i || !this.isEnabled) return;
				let { wrapOnError: e, wrapUnhandledRejection: t, wrapConsoleError: n } = (r = gf) ?? (gf = function({ builder: e, window: t, diagnosticPrefix: n, logger: r }) {
					return {
						wrapOnError(n) {
							t || r == null || r.info("window not available, cannot wrap onerror");
							let i = {
								next: uf(() => t.onerror, void 0),
								checksNext: !0
							}, a = n, o = function(...t) {
								var n;
								a && df(a, () => e.buildFromUnknown((([e, t, n, r, i]) => {
									if (i != null) return i;
									if (I(e) && I(t) && t.length > 0 && "u" > typeof ErrorEvent) try {
										return new ErrorEvent("error", {
											message: e,
											filename: t,
											lineno: n ?? 0,
											colno: r ?? 0
										});
									} catch {}
									return e;
								})(t), { mechanism: { handled: !1 } }));
								let { next: r } = i;
								return !!ff(r) && (n = r(...t)) != null && n;
							};
							return t.onerror = o, pf(o, i), () => {
								a = void 0, mf(t, "onerror", o, i);
							};
						},
						wrapUnhandledRejection(n, i = !1) {
							t || r == null || r.info("window not available, cannot wrap onUnhandledRejection");
							let a = {
								next: uf(() => t.onunhandledrejection, void 0),
								checksNext: !0
							}, o = n, s = function(t) {
								var n;
								o && df(o, () => e.buildFromUnknown(t, { mechanism: { handled: !1 } }));
								let { next: r } = a;
								return ff(r) ? (n = r(t)) != null && n : i;
							};
							return t.onunhandledrejection = s, pf(s, a), () => {
								o = void 0, mf(t, "onunhandledrejection", s, a);
							};
						},
						wrapConsoleError(t) {
							let i = console;
							i || r == null || r.info("console not available, cannot wrap console.error");
							let a = {
								next: uf(() => i.error, void 0),
								checksNext: !0
							}, o = t, s = function(...t) {
								o && !uf(() => t.length > 1 && I(t[0]) && (n.test(t[0]) || t[0] === "rrweb logger error:"), !1) && df(o, () => {
									let n;
									n = t.length == 1 ? t[0] : t.join(" ");
									let r = t.find((e) => e instanceof Error);
									return e.buildFromUnknown(r || n, {
										mechanism: {
											handled: !0,
											type: "onconsole"
										},
										syntheticException: /* @__PURE__ */ Error("PostHog syntheticException"),
										skipFirstLines: 2
									});
								});
								let { next: r } = a;
								ff(r) && r(...t);
							};
							return i.error = s, pf(s, a), uf(() => {
								s.__rrweb_original__ = cf(a.next);
							}, void 0), () => {
								o = void 0, mf(i, "error", s, a);
							};
						}
					};
				}({
					builder: _r(),
					window: i,
					diagnosticPrefix: /^\[PostHog\.js\](?: |$)/,
					logger: hf
				}));
				var r;
				try {
					var a, o, s;
					this._config.capture_unhandled_errors ? this._unwrapOnError ||= e((e) => this.captureException(e, "capture_unhandled_errors")) : ((a = this._unwrapOnError) == null || a.call(this), this._unwrapOnError = void 0), this._config.capture_unhandled_rejections ? this._unwrapUnhandledRejection ||= t((e) => this.captureException(e, "capture_unhandled_rejections")) : ((o = this._unwrapUnhandledRejection) == null || o.call(this), this._unwrapUnhandledRejection = void 0), this._config.capture_console_errors ? this._unwrapConsoleError ||= n((e) => this.captureException(e, "capture_console_errors")) : ((s = this._unwrapConsoleError) == null || s.call(this), this._unwrapConsoleError = void 0);
				} catch (e) {
					hf.error("failed to start", e), this._stopCapturing();
				}
			}, this._instance = e, this._rateLimiter = function(e, t) {
				return new Fe(H(H({}, function(e = {}) {
					return {
						refillRate: e.exceptionRateLimiterRefillRate ?? e.__exceptionRateLimiterRefillRate ?? 1,
						bucketSize: e.exceptionRateLimiterBucketSize ?? e.__exceptionRateLimiterBucketSize ?? 10
					};
				}(e)), {}, {
					refillInterval: 1e4,
					_logger: t
				}));
			}(this._instance.config.error_tracking, hf), this._config = this._requiredConfig(), this.startIfEnabledOrStop();
		}
		_requiredConfig() {
			var e;
			let t = this._instance.config.capture_exceptions;
			return F(t) && F(this._remoteEnabled) && this._instance._shouldDisableFlags() && !((e = h._POSTHOG_REMOTE_CONFIG) != null && (e = e[this._instance.config.token]) != null && e.config) && (this._remoteEnabled = !!this._instance.get_property(oe)), function(e, t) {
				let n = {
					capture_unhandled_errors: !1,
					capture_unhandled_rejections: !1,
					capture_console_errors: !1
				};
				return N(e) ? H(H({}, n), e) : (F(e) ? t : e) ? H(H({}, n), {}, {
					capture_unhandled_errors: !0,
					capture_unhandled_rejections: !0
				}) : n;
			}(t, !1 !== this._remoteEnabled);
		}
		get isEnabled() {
			return !this._disposed && (this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections);
		}
		startIfEnabledOrStop() {
			if (this.isEnabled) for (hf.info("enabled"), this._startCapturing(); this._buffer.length && this.isEnabled && !this._isWaitingForRemoteConfig();) {
				let e = this._buffer.shift();
				e.consent === this._instance.consent.consent && e.cookielessMode === this._instance.config.cookieless_mode && this.captureException(e.properties, e.captureType, e.timestamp, e.capturedProperties, e.lastAttachedStep);
			}
			else this._stopCapturing(), this.reset();
		}
		_isWaitingForRemoteConfig() {
			return F(this._instance.config.capture_exceptions) && F(this._remoteEnabled);
		}
		reset() {
			this._buffer = [];
		}
		dispose() {
			this._disposed = !0, this._stopCapturing(), this.reset();
		}
		_stopCapturing() {
			var e, t, n;
			(e = this._unwrapOnError) == null || e.call(this), this._unwrapOnError = void 0, (t = this._unwrapUnhandledRejection) == null || t.call(this), this._unwrapUnhandledRejection = void 0, (n = this._unwrapConsoleError) == null || n.call(this), this._unwrapConsoleError = void 0;
		}
		onRemoteConfig(e) {
			var t;
			e.ok && "autocaptureExceptions" in e.config ? (this._remoteEnabled = !!e.config.autocaptureExceptions, (t = this._instance.persistence) == null || t.register({ $exception_capture_enabled_server_side: this._remoteEnabled })) : F(this._remoteEnabled) && (this._remoteEnabled = !!this._instance.get_property(oe)), this._config = this._requiredConfig(), this.startIfEnabledOrStop();
		}
		onConfigChange(e = {}, t) {
			([
				"property_denylist",
				"sanitize_properties",
				"mask_personal_data_properties",
				"custom_personal_data_properties",
				"disable_capture_url_hashes",
				"error_tracking"
			].some((t) => t in e) || "person_profiles" in e && e.person_profiles !== t?.person_profiles) && this.reset(), this._config = this._requiredConfig();
		}
		captureException(e, t, n, r, i) {
			try {
				var a, o;
				if (!this._instance.is_capturing()) return void this.reset();
				if (!this.isEnabled || t && !this._config[t]) return;
				if (this._isWaitingForRemoteConfig()) {
					if (100 > this._buffer.length) {
						let r = n ?? /* @__PURE__ */ new Date(), i = this._instance.exceptions?.prepareExceptionProperties(e, r);
						i && this._buffer.push({
							properties: e,
							capturedProperties: i.properties,
							lastAttachedStep: i.lastAttachedStep,
							timestamp: r,
							captureType: t,
							consent: this._instance.consent.consent,
							cookielessMode: this._instance.config.cookieless_mode
						});
					}
					return;
				}
				let u = (c = (s = e) == null || (l = s.$exception_list) == null || (l = l[0]) == null ? void 0 : l.type) ?? "Exception";
				if (this._rateLimiter.consumeRateLimit(u)) return void hf.info("Skipping exception capture because of client rate limiting.", { exception: u });
				let d = t === "capture_console_errors" && !0 === ((a = e.$exception_list) == null || (a = a[0]) == null || (a = a.mechanism) == null ? void 0 : a.synthetic);
				(o = this._instance.exceptions) == null || o.sendExceptionEvent(e, n, r, i, d);
			} catch {}
			var s, c, l;
		}
	},
	exceptions: class {
		constructor(e) {
			this._suppressionRules = [], this._errorPropertiesBuilder = _r(), this._instance = e, this._exceptionStepsConfig = cr(this._getExceptionStepsConfig()), this._exceptionStepsBuffer = new lr(this._exceptionStepsConfig);
		}
		_loadSavedSuppressionRules() {
			let e = this._instance.get_property(dr);
			this._suppressionRules = j(e) ? e : [];
		}
		onConfigChange() {
			this._exceptionStepsConfig = cr(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig);
		}
		onRemoteConfig(e) {
			if (!e.ok) return;
			let t = e.config;
			if (!("errorTracking" in t)) return;
			let n = t.errorTracking?.suppressionRules ?? [], r = t.errorTracking?.captureExtensionExceptions;
			this._suppressionRules = n, this._instance.persistence && this._instance.persistence.register({
				[dr]: this._suppressionRules,
				[fr]: r
			});
		}
		get _captureExtensionExceptions() {
			var e;
			let t = !!this._instance.get_property(fr);
			return (e = this._instance.config.error_tracking.captureExtensionExceptions ?? t) != null && e;
		}
		buildProperties(e, t) {
			return this._errorPropertiesBuilder.buildFromUnknown(e, {
				syntheticException: t?.syntheticException,
				mechanism: { handled: t?.handled }
			});
		}
		addExceptionStep(e, t) {
			this._exceptionStepsConfig.enabled && yr(this._exceptionStepsBuffer, e, t, Wp);
		}
		prepareExceptionProperties(e, t) {
			let n = !R(e.$exception_steps), r = this._hasExplicitRelease(e), i = br(e, this._exceptionStepsConfig.enabled ? this._exceptionStepsBuffer : void 0, Wp, {
				hasExplicitRelease: r,
				configuredRelease: r ? void 0 : this._configuredReleaseProperties()
			}), a = !n && j(i.$exception_steps) ? i.$exception_steps : void 0, o = a?.length ? a[a.length - 1] : void 0;
			return {
				properties: this._instance.calculateEventProperties("$exception", i, t, void 0, !0),
				lastAttachedStep: o
			};
		}
		sendExceptionEvent(e, t, n, r, i) {
			try {
				let a = function(e, t, n) {
					if (R(e) || !j(e)) return;
					let r = e;
					return function(e, t, n) {
						if (e.length === 0) return !1;
						try {
							let n = e.reduce((e, { type: t, value: n }) => (I(t) && t.length > 0 && e.$exception_types.push(t), I(n) && n.length > 0 && e.$exception_values.push(n), e), {
								$exception_types: [],
								$exception_values: []
							});
							return t.some((e) => {
								let t = e.values.map((e) => {
									let t = vn[e.operator], r = n[e.key];
									if (!t || !r) return !1;
									let i = j(e.value) ? e.value : [e.value];
									return i.length > 0 && t(i, r);
								});
								return e.type === "OR" ? t.some(Boolean) : t.every(Boolean);
							});
						} catch (e) {
							return n.warn("Failed to evaluate suppression rules. Capturing the exception.", e), !1;
						}
					}(r, t.suppressionRules, n) ? {
						step: "Exception dropped: matched a suppression rule",
						log: "Skipping exception capture because a suppression rule matched"
					} : !t.captureExtensionExceptions && function(e) {
						let t = e.flatMap((e) => e.stacktrace?.frames ?? []), n = t.filter(({ filename: e }) => !!e && hr.some((t) => e.startsWith(t)));
						return n.length !== 0 && (!n.every(({ filename: e }) => !!e && e.startsWith(pr)) || e.some(({ type: e, value: t }) => e === "NoResponse" || I(t) && mr.some(({ value: e, exact: n }) => n ? t === e : t.includes(e))) && !t.some(({ in_app: e, filename: t }) => e && !t?.startsWith(pr)));
					}(r) ? {
						step: "Exception dropped: thrown by a browser extension",
						log: "Skipping exception capture because it was thrown by an extension"
					} : !t.captureExtensionExceptions && function(e) {
						return e.some(({ value: e }) => I(e) && gr.some((t) => e.includes(t)));
					}(r) ? {
						step: "Exception dropped: thrown by an injected browser script",
						log: "Skipping exception capture because it was thrown by an injected browser script"
					} : !t.capturePostHogExceptions && function(e) {
						var t, n, r;
						let i = ((t = e[0]) == null || (t = t.stacktrace) == null ? void 0 : t.frames) ?? [], a = i[i.length - 1];
						return (n = a == null || (r = a.filename) == null ? void 0 : r.includes("posthog.com/static")) != null && n;
					}(r) ? {
						step: "Exception dropped: thrown by the PostHog SDK",
						log: "Skipping exception capture because it was thrown by the PostHog SDK"
					} : void 0;
				}(e.$exception_list, {
					suppressionRules: this._suppressionRules,
					captureExtensionExceptions: this._captureExtensionExceptions,
					capturePostHogExceptions: !!i || !!this._instance.config.error_tracking.__capturePostHogExceptions
				}, Wp);
				if (a) return this._exceptionStepsConfig.enabled && yr(this._exceptionStepsBuffer, a.step, void 0, Wp), void Wp.info(a.log);
				let o = e;
				if (!n) {
					let t = this._hasExplicitRelease(e);
					o = br(e, this._exceptionStepsConfig.enabled ? this._exceptionStepsBuffer : void 0, Wp, {
						hasExplicitRelease: t,
						configuredRelease: t ? void 0 : this._configuredReleaseProperties()
					});
				}
				try {
					let e = {
						_noTruncate: !0,
						_batchKey: "exceptionEvent",
						_originatedFromCaptureException: !0,
						timestamp: t
					}, i = n ? this._instance._captureEvent("$exception", o, e, n) : this._instance.capture("$exception", o, e);
					return i && (n ? r && this._exceptionStepsBuffer.clearThrough(r) : this._exceptionStepsBuffer.clear()), i;
				} catch (e) {
					vr(e) || Wp.error("Failed to capture exception event. Dropping this exception.", e), n || this._exceptionStepsBuffer.clear();
					return;
				}
			} catch (e) {
				vr(e) || Wp.error("Failed to process exception event. Ignoring this exception.", e);
				return;
			}
		}
		_getExceptionStepsConfig() {
			return this._instance.config.error_tracking?.exception_steps ?? {};
		}
		_hasExplicitRelease(e) {
			let t = (t) => e[t] ?? this._instance.getSessionProperty(t) ?? this._instance.get_property(t);
			return !(R(t("$release_id")) && (R(t("$app_namespace")) || R(t("$app_version")) && R(t("$app_build"))));
		}
		_configuredReleaseProperties() {
			let e = this._instance.config.error_tracking?.release;
			if (!N(e)) return;
			let t = (e) => I(e) && e.trim() || void 0, n = t(e.id);
			if (n && F(e.name) && F(e.version) && F(e.build)) return { $release_id: n };
			let r = t(e.name), i = t(e.version);
			if (F(e.id) && r && i) {
				let n = t(e.build);
				return H({
					$app_namespace: r,
					$app_version: i
				}, n ? { $app_build: n } : {});
			}
		}
	},
	productTours: class {
		get _persistence() {
			return this._instance.persistence;
		}
		constructor(e) {
			this._productTourManager = null, this._cachedTours = null, this._instance = e;
		}
		initialize() {
			this.loadIfEnabled();
		}
		onRemoteConfig(e) {
			if (!e.ok) return;
			let t = e.config;
			if ("productTours" in t) {
				var n;
				if (this._persistence && this._persistence.register({ [ci]: !!t.productTours }), !If(this._instance)) return !this._productTourManager && R(this._persistence?.props.ph_product_tours) || Ff.info("product tours disabled; stopping and clearing cached tours"), (n = this._productTourManager) == null || n.stop(), this._productTourManager = null, void this.clearCache();
				this.loadIfEnabled();
			}
		}
		loadIfEnabled() {
			!this._productTourManager && If(this._instance) && this._loadScript(() => this._startProductTours());
		}
		_loadScript(e) {
			var t;
			h.__PosthogExtensions__?.generateProductTours ? e() : (t = g(this._instance)) == null || t(this._instance, "product-tours", (t) => {
				t ? Ff.error("Could not load product tours script", t) : e();
			});
		}
		_startProductTours() {
			var e;
			!this._productTourManager && (e = h.__PosthogExtensions__) != null && e.generateProductTours && (this._productTourManager = h.__PosthogExtensions__.generateProductTours(this._instance, !0));
		}
		getProductTours(e, t = !1) {
			if (j(this._cachedTours) && !t) return void e(this._cachedTours, { isLoaded: !0 });
			let n = this._persistence;
			if (n) {
				let r = n.props[hi];
				if (j(r) && !t) return this._cachedTours = r, void e(r, { isLoaded: !0 });
			}
			this._instance._send_request({
				url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
				method: "GET",
				timestampMode: "query",
				callback: (t) => {
					if (!If(this._instance)) return void e([], { isLoaded: !0 });
					let r = t.statusCode;
					if (r !== 200 || !t.json) {
						let n = `Product Tours API could not be loaded, status: ${r}`;
						r === 0 ? t.error || Ff.warn(n) : Ff.error(n), e([], {
							isLoaded: !1,
							error: n
						});
						return;
					}
					let i = j(t.json.product_tours) ? t.json.product_tours : [];
					this._cachedTours = i, n && n.register({ [hi]: i }), e(i, { isLoaded: !0 });
				}
			});
		}
		getActiveProductTours(e) {
			R(this._productTourManager) ? e([], {
				isLoaded: !1,
				error: "Product tours not loaded"
			}) : this._productTourManager.getActiveProductTours(e);
		}
		showProductTour(e) {
			var t;
			(t = this._productTourManager) == null || t.showTourById(e);
		}
		previewTour(e) {
			this._productTourManager ? this._productTourManager.previewTour(e) : this._loadScript(() => {
				var t;
				this._startProductTours(), (t = this._productTourManager) == null || t.previewTour(e);
			});
		}
		dismissProductTour() {
			var e;
			(e = this._productTourManager) == null || e.dismissTour("user_clicked_skip");
		}
		nextStep() {
			var e;
			(e = this._productTourManager) == null || e.nextStep();
		}
		previousStep() {
			var e;
			(e = this._productTourManager) == null || e.previousStep();
		}
		clearCache() {
			var e;
			this._cachedTours = null, (e = this._persistence) == null || e.unregister("ph_product_tours");
		}
		resetTour(e) {
			var t;
			(t = this._productTourManager) == null || t.resetTour(e);
		}
		resetAllTours() {
			var e;
			(e = this._productTourManager) == null || e.resetAllTours();
		}
		cancelPendingTour(e) {
			var t;
			(t = this._productTourManager) == null || t.cancelPendingTour(e);
		}
	},
	siteApps: class {
		constructor(e) {
			this._instance = e, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {};
		}
		get isEnabled() {
			return !!this._instance.config.opt_in_site_apps && !this._instance.config.require_subresource_integrity;
		}
		_eventCollector(e, t) {
			if (!t) return;
			let n = this.globalsForEvent(t);
			this._bufferedInvocations.push(n), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10));
		}
		get siteAppLoaders() {
			var e;
			return (e = h._POSTHOG_REMOTE_CONFIG) == null || (e = e[this._instance.config.token]) == null ? void 0 : e.siteApps;
		}
		initialize() {
			if (this._instance.config.opt_in_site_apps && !this.isEnabled && Rf.critical("opt_in_site_apps is ignored: require_subresource_integrity disables site apps"), this.isEnabled) {
				let e = this._instance._addCaptureHook(this._eventCollector.bind(this));
				this._stopBuffering = () => {
					e(), this._bufferedInvocations = [], this._stopBuffering = void 0;
				};
			}
		}
		globalsForEvent(e) {
			if (!e) throw Error("Event payload is required");
			let t = {}, n = this._instance.get_property("$groups") || [], r = this._instance.get_property("$stored_group_properties") || {};
			for (let [e, i] of Object.entries(r)) t[e] = {
				id: n[e],
				type: e,
				properties: i
			};
			let { $set_once: i, $set: a } = e;
			return {
				event: H(H({}, ia(e, Lf)), {}, {
					properties: H(H(H({}, e.properties), a ? { $set: H(H({}, e.properties?.$set ?? {}), a) } : {}), i ? { $set_once: H(H({}, e.properties?.$set_once ?? {}), i) } : {}),
					elements_chain: e.properties?.$elements_chain ?? "",
					distinct_id: e.properties?.distinct_id
				}),
				person: { properties: this._instance.get_property("$stored_person_properties") },
				groups: t
			};
		}
		_prepareElementForSiteApp(e) {
			let t = e.tagName?.toLowerCase();
			return t === "style" && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(e) || (Rf.error("prepare_external_dependency_stylesheet returned null"), null) : t === "script" && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(e) || (Rf.error("prepare_external_dependency_script returned null"), null) : e;
		}
		_patchSiteAppElementInsertionMethods() {
			var e;
			if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
			let t = s?.defaultView, n = t == null || (e = t.Node) == null ? void 0 : e.prototype;
			if (!t || !n) return () => {};
			if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
			let r = [], i = this, a = /* @__PURE__ */ new WeakSet(), o = (e, t, n) => {
				if (!e?.[t]) return;
				let i = e[t];
				e[t] = n(i), r.push(() => {
					e[t] = i;
				});
			}, c = (e) => {
				if (a.has(e)) return e;
				let t = i._prepareElementForSiteApp(e);
				return t && a.add(t), t;
			}, l = (e) => e.map((e) => typeof e == "string" ? e : c(e)).filter((e) => !L(e));
			return o(n, "appendChild", (e) => function(t) {
				let n = c(t);
				return n ? e.call(this, n) : t;
			}), o(n, "insertBefore", (e) => function(t, n) {
				let r = c(t);
				return r ? e.call(this, r, n) : t;
			}), o(n, "replaceChild", (e) => function(t, n) {
				let r = c(t);
				return r ? e.call(this, r, n) : n;
			}), [
				t.Element?.prototype,
				t.Document?.prototype,
				t.DocumentFragment?.prototype
			].forEach((e) => {
				o(e, "append", (e) => function(...t) {
					return e.apply(this, l(t));
				}), o(e, "prepend", (e) => function(...t) {
					return e.apply(this, l(t));
				});
			}), [
				t.Element?.prototype,
				t.CharacterData?.prototype,
				t.DocumentType?.prototype
			].forEach((e) => {
				o(e, "before", (e) => function(...t) {
					return e.apply(this, l(t));
				}), o(e, "after", (e) => function(...t) {
					return e.apply(this, l(t));
				}), o(e, "replaceWith", (e) => function(...t) {
					let n = l(t);
					return t.length && !n.length ? void 0 : e.apply(this, n);
				});
			}), o(t.Element?.prototype, "insertAdjacentElement", (e) => function(t, n) {
				let r = c(n);
				return r ? e.call(this, t, r) : null;
			}), this._restoreSiteAppElementPatches = () => {
				r.forEach((e) => e()), this._restoreSiteAppElementPatches = void 0;
			}, this._releaseSiteAppElementPatches();
		}
		_releaseSiteAppElementPatches() {
			let e = !1;
			return () => {
				var t;
				e || (e = !0, this._siteAppElementPatchCount--, this._siteAppElementPatchCount === 0 && ((t = this._restoreSiteAppElementPatches) == null || t.call(this)));
			};
		}
		_runWithPreparedSiteAppElements(e, t = !0) {
			let n = this._patchSiteAppElementInsertionMethods();
			try {
				let r = e(n);
				return t && n(), r;
			} catch (e) {
				throw n(), e;
			}
		}
		setupSiteApp(e) {
			let t = this.apps[e.id], n = () => {
				var n;
				!t.errored && this._bufferedInvocations.length && (Rf.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${e.id}`), this._bufferedInvocations.forEach((e) => this._runWithPreparedSiteAppElements(() => t.processEvent?.call(t, e))), t.processedBuffer = !0), Object.values(this.apps).every((e) => e.processedBuffer || e.errored) && ((n = this._stopBuffering) == null || n.call(this));
			}, r = !1, i = (i) => {
				t.errored = !i, t.loaded = !0, Rf.info(`Site app with id ${e.id} ${i ? "loaded" : "errored"}`), r && n();
			};
			try {
				let { processEvent: n } = this._runWithPreparedSiteAppElements((t) => e.init({
					posthog: this._instance,
					callback(e) {
						t(), i(e);
					}
				}), !1);
				n && (t.processEvent = n), r = !0;
			} catch (t) {
				Rf.error(zf + e.id, t), i(!1);
			}
			if (r && t.loaded) try {
				n();
			} catch (n) {
				Rf.error(`Error while processing buffered events PostHog app with config id ${e.id}`, n), t.errored = !0;
			}
		}
		_setupSiteApps() {
			let e = this.siteAppLoaders || [];
			for (let t of e) this.apps[t.id] = {
				id: t.id,
				loaded: !1,
				errored: !1,
				processedBuffer: !1
			};
			for (let t of e) this.setupSiteApp(t);
		}
		_onCapturedEvent(e) {
			if (Object.keys(this.apps).length === 0) return;
			let t = this.globalsForEvent(e);
			for (let n of Object.values(this.apps)) try {
				this._runWithPreparedSiteAppElements(() => n.processEvent?.call(n, t));
			} catch (t) {
				Rf.error(`Error while processing event ${e.event} for site app ${n.id}`, t);
			}
		}
		onRemoteConfig(e) {
			var t;
			if (this.siteAppLoaders?.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (e) => this._onCapturedEvent(e))) : void Rf.error("PostHog site apps are disabled. Enable the \"opt_in_site_apps\" config to proceed.");
			if ((t = this._stopBuffering) == null || t.call(this), !e.ok) return;
			let n = e.config;
			if (n.siteApps?.length) {
				if (this.isEnabled) for (let { id: e, url: t } of n.siteApps) {
					var r, i;
					h[`__$$ph_site_app_${e}`] = this._instance, (r = h.__PosthogExtensions__) == null || (i = r.loadSiteApp) == null || i.call(r, this._instance, t, (t) => {
						if (t) return Rf.error(zf + e, t);
					});
				}
				else Rf.error("PostHog site apps are disabled. Enable the \"opt_in_site_apps\" config to proceed.");
			}
		}
	},
	surveys: class extends Kf {
		constructor(e) {
			super(new qf(e));
		}
	},
	tracingHeaders: class {
		constructor(e) {
			this._instance = e, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._patchedHostnames = void 0, this._traceparentTargetsForPatch = [], this._currentDistinctId = () => os(this._instance.config, this._instance.consent) ? Ai : this._instance.get_distinct_id(), this._getSessionManager = () => os(this._instance.config, this._instance.consent) ? void 0 : this._instance.sessionManager, this._startCapturing = () => {
				let { hostnames: e, traceparentTargets: t } = this._syncForPatch();
				var n, r;
				e || t ? (e || j(this._hostnamesForPatch) || (this._hostnamesForPatch = []), this._patchedHostnames !== this._hostnamesForPatch && (this._stopCapturing(), this._patchedHostnames = this._hostnamesForPatch), F(this._restoreXHRPatch) && (this._restoreXHRPatch = (n = h.__PosthogExtensions__) == null || (n = n.tracingHeadersPatchFns) == null ? void 0 : n._patchXHR(this._hostnamesForPatch, this._currentDistinctId, this._instance.sessionManager, this._traceparentTargetsForPatch, this._getSessionManager)), F(this._restoreFetchPatch) && (this._restoreFetchPatch = (r = h.__PosthogExtensions__) == null || (r = r.tracingHeadersPatchFns) == null ? void 0 : r._patchFetch(this._hostnamesForPatch, this._currentDistinctId, this._instance.sessionManager, this._traceparentTargetsForPatch, this._getSessionManager))) : this._stopCapturing();
			};
		}
		initialize() {
			this.startIfEnabledOrStop();
		}
		_loadScript(e) {
			var t;
			h.__PosthogExtensions__?.tracingHeadersPatchFns ? e() : (t = g(this._instance)) == null || t(this._instance, "tracing-headers", (t) => {
				if (t) return bf.error("failed to load script", t);
				e();
			});
		}
		_getConfiguredHostnames() {
			return this._instance.config.tracing_headers ?? this._instance.config.addTracingHeaders ?? this._instance.config.__add_tracing_headers;
		}
		_syncHostnamesForPatch() {
			let e = this._getConfiguredHostnames();
			return j(e) ? (j(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...e) : this._hostnamesForPatch = [...e], e.length > 0 ? this._hostnamesForPatch : void 0) : !j(this._hostnamesForPatch) || (this._hostnamesForPatch.splice(0), e) ? (this._hostnamesForPatch = e || void 0, this._hostnamesForPatch) : void 0;
		}
		_syncTraceparentTargetsForPatch() {
			let e = this._instance.config.trace_propagation_targets, t = j(e) ? e.filter((e) => I(e) && !!e) : [];
			return this._traceparentTargetsForPatch.splice(0, this._traceparentTargetsForPatch.length, ...t), t.length > 0 ? this._traceparentTargetsForPatch : void 0;
		}
		_syncForPatch() {
			return {
				hostnames: this._syncHostnamesForPatch(),
				traceparentTargets: this._syncTraceparentTargetsForPatch()
			};
		}
		_stopCapturing() {
			var e, t;
			(e = this._restoreXHRPatch) == null || e.call(this), (t = this._restoreFetchPatch) == null || t.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0;
		}
		startIfEnabledOrStop() {
			let { hostnames: e, traceparentTargets: t } = this._syncForPatch();
			e || t ? this._loadScript(this._startCapturing) : this._stopCapturing();
		}
	},
	toolbar: class {
		constructor(e) {
			this.instance = e;
		}
		initialize() {
			return this.maybeLoadToolbar();
		}
		maybeLoadToolbar(e = void 0, t = void 0, n = void 0) {
			if (Mo(this.instance.config) || !i || !s) return !1;
			e ??= i.location, n ??= i.history;
			try {
				if (!t) {
					try {
						i.localStorage.setItem("test", "test"), i.localStorage.removeItem("test");
					} catch {
						return !1;
					}
					t = i?.localStorage;
				}
				let r = ((e, t, n, r, i) => {
					let a = t ? Jf(() => atob(decodeURIComponent(t))) || Jf(() => decodeURIComponent(t)) : null, o;
					return a && a.action === "ph_authorize" ? (o = a, o.source = "url", Object.keys(o).length > 0 && (a.desiredHash ? n.hash = a.desiredHash : i ? i.replaceState(i.state, "", n.pathname + n.search) : n.hash = "")) : (o = JSON.parse(r.getItem("_postHogToolbarParams") || "{}"), o.source = "localstorage", delete o.userIntent), o.token && o.token === e ? o : void 0;
				})(this.instance.config.token, Zf || il(e.hash, "__posthog") || il(e.hash, "state"), e, t, n);
				return !!r && (this.loadToolbar(r), !0);
			} catch {
				return !1;
			}
		}
		loadToolbar(e) {
			let t = this.instance.requestRouter.region === "custom" && this.instance.config.advanced_disable_toolbar_metrics;
			return Xf(H(H({ token: this.instance.config.token }, e), {}, { apiURL: this.instance.requestRouter.endpointFor("ui") }, t ? { instrument: !1 } : {}), this.instance, Qf, (e) => g(this.instance)?.(this.instance, "toolbar", e), (e) => K(i, "turbolinks:load", e));
		}
		_loadEditor(e) {
			return this.loadToolbar(e);
		}
		maybeLoadEditor(e = void 0, t = void 0, n = void 0) {
			return this.maybeLoadToolbar(e, t, n);
		}
	},
	experiments: class e {
		get _config() {
			return this._instance.config;
		}
		constructor(t) {
			this._instance = t, this.getWebExperimentsAndEvaluateDisplayLogic = (t = !1) => {
				this.getWebExperiments((t) => {
					e._logInfo("retrieved web experiments from the server"), this._flagToExperiments = /* @__PURE__ */ new Map(), t.forEach((t) => {
						if (t.feature_flag_key) {
							var n;
							this._flagToExperiments && (e._logInfo("setting flag key ", t.feature_flag_key, " to web experiment ", t), (n = this._flagToExperiments) == null || n.set(t.feature_flag_key, t));
							let r = this._instance.getFeatureFlag(t.feature_flag_key);
							I(r) && t.variants[r] && this._applyVariantForFlag(t, r);
						} else if (t.variants) for (let n in t.variants) {
							let r = t.variants[n];
							e._matchesTestVariant(r, this._instance) && this._applyTransforms(t.name, n, r.transforms);
						}
					});
				}, t);
			}, this._instance.onFeatureFlags((e) => {
				this.onFeatureFlags(e);
			});
		}
		initialize() {}
		onFeatureFlags(t) {
			if (this._is_bot()) e._logInfo(Th);
			else if (!this._config.disable_web_experiments) {
				if (R(this._flagToExperiments)) return this._flagToExperiments = /* @__PURE__ */ new Map(), this.loadIfEnabled(), void this.previewWebExperiment();
				e._logInfo("applying feature flags", t), t.forEach((e) => {
					if (this._flagToExperiments && this._flagToExperiments?.has(e)) {
						let t = this._instance.getFeatureFlag(e), n = this._flagToExperiments?.get(e);
						t && n != null && n.variants[t] && this._applyVariantForFlag(n, t);
					}
				});
			}
		}
		previewWebExperiment() {
			let t = e.getWindowLocation();
			if (t?.search) {
				let n = rl(t?.search, "__experiment_id"), r = rl(t?.search, "__experiment_variant");
				n && r && (e._logInfo(`previewing web experiments ${n} && ${r}`), this.getWebExperiments((e) => {
					this._showPreviewWebExperiment(parseInt(n), r, e);
				}, !1, !0));
			}
		}
		loadIfEnabled() {
			this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic();
		}
		getWebExperiments(e, t, n) {
			if (this._config.disable_web_experiments && !n) return e([]);
			let r = this._instance.get_property("$web_experiments");
			if (r && !t) return e(r);
			this._instance._send_request({
				url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
				method: "GET",
				timestampMode: "query",
				callback: (t) => e(t.statusCode === 200 && t.json && t.json.experiments || [])
			});
		}
		_showPreviewWebExperiment(t, n, r) {
			let i = r.filter((e) => e.id === t);
			i && i.length > 0 && (e._logInfo(`Previewing web experiment [${i[0].name}] with variant [${n}]`), this._applyTransforms(i[0].name, n, i[0].variants[n].transforms));
		}
		_applyVariantForFlag(t, n) {
			let r = t.variants[n];
			e._matchUrlConditions(r, this._instance) ? this._applyTransforms(t.name, n, r.transforms) : e._logInfo(`skipping variant ${n} of experiment ${t.name} because this page does not match its url conditions`);
		}
		static _matchesTestVariant(t, n) {
			return !R(t.conditions) && e._matchUrlConditions(t, n) && e._matchUTMConditions(t);
		}
		static _matchUrlConditions(t, n) {
			if (R(t.conditions) || R(t.conditions?.url)) return !0;
			let r = e.getWindowLocation();
			if (r) {
				let e = cs(n, r.href);
				return !t.conditions?.url || Oh[t.conditions?.urlMatchType ?? "icontains"](t.conditions.url, e);
			}
			return !1;
		}
		static getWindowLocation() {
			return i?.location;
		}
		static _matchUTMConditions(e) {
			if (R(e.conditions) || R(e.conditions?.utm)) return !0;
			let t = cl();
			if (t.utm_source) {
				var n, r, i, a, o, s, c, l;
				let u = !((n = e.conditions) != null && (n = n.utm) != null && n.utm_campaign) || ((r = e.conditions) == null || (r = r.utm) == null ? void 0 : r.utm_campaign) == t.utm_campaign, d = !((i = e.conditions) != null && (i = i.utm) != null && i.utm_source) || ((a = e.conditions) == null || (a = a.utm) == null ? void 0 : a.utm_source) == t.utm_source, f = !((o = e.conditions) != null && (o = o.utm) != null && o.utm_medium) || ((s = e.conditions) == null || (s = s.utm) == null ? void 0 : s.utm_medium) == t.utm_medium, p = !((c = e.conditions) != null && (c = c.utm) != null && c.utm_term) || ((l = e.conditions) == null || (l = l.utm) == null ? void 0 : l.utm_term) == t.utm_term;
				return u && f && p && d;
			}
			return !1;
		}
		static _logInfo(e, ...t) {
			U.info(`[WebExperiments] ${e}`, t);
		}
		static _logWarn(e, ...t) {
			U.warn(`[WebExperiments] ${e}`, t);
		}
		static _sanitizeLinkTargets(t) {
			(t.namespaceURI === "http://www.w3.org/1999/xhtml" && t.localName === "template" ? t.content : t).querySelectorAll("a[target], template").forEach((t) => {
				if (t.localName === "template") return void (t.namespaceURI === "http://www.w3.org/1999/xhtml" && e._sanitizeLinkTargets(t));
				if (t.namespaceURI !== "http://www.w3.org/1999/xhtml" || t.getAttribute("target")?.toLowerCase() !== "_blank") return void t.removeAttribute("target");
				let n = (t.getAttribute("rel") || "").split(/\s+/).filter((e) => e && !/^(opener|noopener)$/i.test(e));
				n.push("noopener"), t.setAttribute("rel", n.join(" "));
			});
		}
		_applyTransforms(t, n, r) {
			this._is_bot() ? e._logInfo(Th) : n === "control" ? e._logInfo("Control variants leave the page unmodified.") : r.forEach((r) => {
				if (r.selector) {
					e._logInfo(`applying transform of variant ${n} for experiment ${t} `, r);
					let i = document?.querySelectorAll(r.selector);
					if (!i?.length) return void e._logWarn(`no element on this page matches selector ${r.selector} of variant ${n} for experiment ${t}`);
					let a = /* @__PURE__ */ new Map();
					i?.forEach((t) => {
						if (t.localName.toLowerCase() === "script") return;
						let n = t;
						if (r.html) {
							let i = t.namespaceURI === "http://www.w3.org/1998/Math/MathML" && t.localName === "annotation-xml" && t.getAttribute("encoding")?.toLowerCase() || "", o = JSON.stringify([
								t.namespaceURI,
								t.localName,
								i
							]), s = a.get(o);
							if (R(s)) {
								let n = Dh ??= wh(), c = t.ownerDocument.implementation.createHTMLDocument(""), l = c.createElementNS(t.namespaceURI, t.localName);
								i && l.setAttribute("encoding", i);
								let u = c.createRange();
								u.selectNodeContents(l);
								let d = t.namespaceURI === "http://www.w3.org/2000/svg" && /^(foreignObject|desc|title)$/.test(t.localName) || /^(text\/html|application\/xhtml\+xml)$/.test(i) ? "http://www.w3.org/1999/xhtml" : t.namespaceURI, f = u.createContextualFragment(r.html);
								t.namespaceURI === "http://www.w3.org/1998/Math/MathML" && /^(mi|mo|mn|ms|mtext)$/.test(t.localName) ? (l.appendChild(f), n.sanitize(l, H(H({}, Eh), {}, {
									NAMESPACE: d || void 0,
									IN_PLACE: !0
								}))) : (l.namespaceURI === "http://www.w3.org/1999/xhtml" && l.localName === "template" ? l.content : l).appendChild(n.sanitize(f, H(H({}, Eh), {}, {
									NAMESPACE: d || void 0,
									RETURN_DOM_FRAGMENT: !0
								}))), e._sanitizeLinkTargets(l), s = l.innerHTML, a.set(o, s);
							}
							n.innerHTML = s;
						}
						r.css && n.setAttribute("style", r.css);
					});
				}
			});
		}
		_is_bot() {
			return o && this._instance ? nd(o, this._config.custom_blocked_useragents) : void 0;
		}
	},
	conversations: class {
		constructor(e) {
			this._instance = e, this._isConversationsEnabled = void 0, this._conversationsManager = null, this._isInitializing = !1, this._remoteConfig = null, this._loadFailed = !1, this._resetGeneration = 0, this._pendingPanelAction = null, this._theme = null;
		}
		initialize() {
			this.loadIfEnabled();
		}
		onRemoteConfig(e) {
			if (this._instance.config.disable_conversations) return void (this._pendingPanelAction = null);
			if (this._remoteConfigSuccessful = e.ok, !e.ok) return;
			let t = e.config.conversations;
			R(t) ? this._pendingPanelAction = null : (ye(t) ? this._isConversationsEnabled = t : (this._isConversationsEnabled = t.enabled, this._remoteConfig = t), this._isConversationsEnabled || (this._pendingPanelAction = null), this.loadIfEnabled());
		}
		reset() {
			var e;
			(e = this._conversationsManager) == null || e.reset(), this._conversationsManager = null, this._resetGeneration++, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1, this._pendingPanelAction = null;
		}
		loadIfEnabled() {
			if (this._conversationsManager || this._isInitializing || this._instance.config.disable_conversations || Mo(this._instance.config) || this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
			let e = h?.__PosthogExtensions__;
			if (e && !F(this._isConversationsEnabled) && this._isConversationsEnabled) {
				if (this._remoteConfig && this._remoteConfig.token) {
					this._isInitializing = !0;
					try {
						let t = e.initConversations;
						if (t) return this._completeInitialization(t), void (this._isInitializing = !1);
						let n = g(this._instance);
						if (!n) return void this._handleLoadError(Wr);
						let r = this._resetGeneration;
						n(this._instance, "conversations", (t) => {
							if (r !== this._resetGeneration) return this._isInitializing = !1, void this.loadIfEnabled();
							t || !e.initConversations ? this._handleLoadError("Could not load conversations script", t) : this._completeInitialization(e.initConversations), this._isInitializing = !1;
						});
					} catch (e) {
						this._handleLoadError("Error initializing conversations", e), this._isInitializing = !1;
					}
				} else kh.error("Conversations enabled but missing token in remote config.");
			}
		}
		_completeInitialization(e) {
			if (this._remoteConfig) {
				try {
					this._conversationsManager = e(this._remoteConfig, this._instance), this._loadFailed = !1, kh.info("Conversations loaded successfully");
				} catch (e) {
					this._handleLoadError("Error completing conversations initialization", e);
					return;
				}
				this._theme && this._conversationsManager.setTheme(this._theme), this._applyPendingPanelAction();
			} else kh.error("Cannot complete initialization: remote config is null");
		}
		_applyPendingPanelAction() {
			let e = this._pendingPanelAction;
			this._pendingPanelAction = null, this._conversationsManager && e && (e === "open" ? this._conversationsManager.open() : this._conversationsManager.close());
		}
		_handleLoadError(e, t) {
			kh.error(e, t), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0;
		}
		show() {
			this._conversationsManager ? this._conversationsManager.show() : kh.warn("Conversations not loaded yet.");
		}
		hide() {
			this._pendingPanelAction === "open" && (this._pendingPanelAction = null), this._conversationsManager && this._conversationsManager.hide();
		}
		open() {
			this._conversationsManager ? (this._pendingPanelAction = null, this._conversationsManager.open()) : this._pendingPanelAction = "open";
		}
		close() {
			this._conversationsManager ? (this._pendingPanelAction = null, this._conversationsManager.close()) : this._pendingPanelAction = "close";
		}
		setTheme(e) {
			var t;
			this._theme = H(H(H({}, this._theme), e), {}, { dark: H(H({}, this._theme?.dark), e?.dark) }), (t = this._conversationsManager) == null || t.setTheme(e);
		}
		isAvailable() {
			return !0 === this._isConversationsEnabled && !L(this._conversationsManager);
		}
		getUnavailableReason() {
			return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : Mo(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this._remoteConfigSuccessful ? "remote_config_failed" : F(this._isConversationsEnabled) ? this._remoteConfigSuccessful ? "disabled_in_project" : "remote_config_pending" : this._isConversationsEnabled ? R(this._remoteConfig) || !this._remoteConfig.token ? "missing_token" : h?.__PosthogExtensions__ ? this._isInitializing ? "initializing" : this._loadFailed ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project";
		}
		isVisible() {
			var e;
			return (e = this._conversationsManager?.isVisible()) != null && e;
		}
		sendMessage(e, t, n) {
			var r = this;
			return B(function* () {
				return r._conversationsManager ? r._conversationsManager.sendMessage(e, t, n) : (kh.warn(Ah), null);
			})();
		}
		getMessages(e, t) {
			var n = this;
			return B(function* () {
				return n._conversationsManager ? n._conversationsManager.getMessages(e, t) : (kh.warn(Ah), null);
			})();
		}
		markAsRead(e) {
			var t = this;
			return B(function* () {
				return t._conversationsManager ? t._conversationsManager.markAsRead(e) : (kh.warn(Ah), null);
			})();
		}
		getTickets(e) {
			var t = this;
			return B(function* () {
				return t._conversationsManager ? t._conversationsManager.getTickets(e) : (kh.warn(Ah), null);
			})();
		}
		requestRestoreLink(e) {
			var t = this;
			return B(function* () {
				return t._conversationsManager ? t._conversationsManager.requestRestoreLink(e) : (kh.warn(Ah), null);
			})();
		}
		restoreFromToken(e) {
			var t = this;
			return B(function* () {
				return t._conversationsManager ? t._conversationsManager.restoreFromToken(e) : (kh.warn(Ah), null);
			})();
		}
		restoreFromUrlToken() {
			var e = this;
			return B(function* () {
				return e._conversationsManager ? e._conversationsManager.restoreFromUrlToken() : (kh.warn(Ah), null);
			})();
		}
		getCurrentTicketId() {
			return this._conversationsManager?.getCurrentTicketId() ?? null;
		}
		getWidgetSessionId() {
			return this._conversationsManager?.getWidgetSessionId() ?? null;
		}
		_onIdentityChanged() {
			var e;
			(e = this._conversationsManager) == null || e.setIdentity();
		}
		_onIdentityCleared() {
			var e;
			(e = this._conversationsManager) == null || e.clearIdentity();
		}
	},
	logs: class extends Lh {
		constructor(e) {
			super({
				get() {
					var t;
					return e == null || (t = e.config) == null ? void 0 : t.logs;
				},
				captureHintKey: li,
				get remoteConfigWillArrive() {
					var t;
					return !e._shouldDisableFlags?.call(e) || !!((t = h._POSTHOG_REMOTE_CONFIG) != null && (t = t[e.config.token]) != null && t.config);
				}
			}, () => function(e) {
				var t;
				let n = {};
				if (n.distinctId = e.get_distinct_id(), e.sessionManager) {
					let { sessionId: t, windowId: r, sessionStartTimestamp: i, lastActivityTimestamp: a } = e.sessionManager.checkAndGetSessionAndWindowId(!0);
					n.sessionId = t, n.windowId = r, R(i) || (n.sessionStartTimestamp = i), R(a) || (n.lastActivityTimestamp = a);
				}
				if (h != null && (t = h.location) != null && t.href && (n.currentUrl = e.config.disable_capture_url_hashes ? qt(h.location.href) : h.location.href), e.featureFlags) {
					let t = e.featureFlags.getFlags();
					t && t.length > 0 && (n.activeFeatureFlags = t);
				}
				return n;
			}(e)), this._instance = e, this.name = Od, this._listenForReconnect();
		}
		get _isRequestReady() {
			return this._instance.__loaded;
		}
		_getConsoleLoader() {
			let e = wo("[logs]"), t = h?.__PosthogExtensions__;
			if (!t) return void e.error("PostHog Extensions not found.");
			let n = g(this._instance);
			if (n) return (e) => {
				n(this._instance, "logs", (n) => {
					let r = t.logs;
					e(n, r?.initializeLogs ? {
						initialize: (e) => r.initializeLogs(e),
						replay(e, t) {
							return r.replayConsoleBuffer?.call(r, e, t);
						}
					} : void 0);
				});
			};
			e.error(Wr);
		}
	},
	metrics: class {
		constructor(e) {
			this._instance = e, this._logger = wo("[metrics]"), this._disposed = !1, this._visibilityListening = !1, this._onVisibilityChange = () => {
				s?.visibilityState === "hidden" && this.flush();
			};
		}
		initialize() {
			this.onConfigChange(), this._disposed || this._visibilityListening || !(s != null && s.addEventListener) || (K(s, "visibilitychange", this._onVisibilityChange), this._visibilityListening = !0);
		}
		onConfigChange() {
			if (this._disposed) return;
			let e = !!this._instance.config.metrics?.network;
			e && !this._stopNetworkMetrics ? this._stopNetworkMetrics = ((e) => {
				let t = !0, n = () => t ? ((e) => {
					let t = e.config.metrics?.network;
					return !0 === t ? {} : t || void 0;
				})(e) : void 0, r = Kh(e, n), i = qh(e, n);
				return () => {
					t = !1, r(), i();
				};
			})(this._instance) : !e && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0);
		}
		_getCore() {
			var e;
			if (this._disposed) return;
			let t = (e = this._instance) == null || (e = e.config) == null ? void 0 : e.metrics;
			if (!this._core || this._resolvedFrom !== t) {
				var n;
				(n = this._core) == null || n.reset(), this._resolvedFrom = t;
				let e = function(e) {
					let t = e?.resourceAttributes;
					return {
						serviceName: t?.["service.name"] ?? e?.serviceName,
						serviceVersion: t?.["service.version"] ?? e?.serviceVersion,
						environment: t?.["deployment.environment"] ?? e?.environment,
						resourceAttributes: t,
						beforeSend: e?.beforeSend,
						flushIntervalMs: e?.flushIntervalMs ?? 1e4,
						maxSeriesPerFlush: e?.maxSeriesPerFlush ?? 1e3
					};
				}(t);
				F(t?.flushIntervalMs) && (e.flushIntervalMs = 6e4), this._core = new yo(this._createHost(), e, this._logger);
			}
			return this._core;
		}
		count(e, t = 1, n) {
			var r;
			(r = this._getCore()) == null || r.count(e, t, n);
		}
		gauge(e, t, n) {
			var r;
			(r = this._getCore()) == null || r.gauge(e, t, n);
		}
		histogram(e, t, n) {
			var r;
			(r = this._getCore()) == null || r.histogram(e, t, n);
		}
		flush(e) {
			if (!this._core) return Promise.resolve();
			if (e) {
				let t = this._core.drainWindow();
				return t && this._sendMetricsBatch(t, e), Promise.resolve();
			}
			return this._core.flush().catch((e) => this._logger.error("PostHog metrics flush failed:", e));
		}
		reset() {
			var e;
			(e = this._core) == null || e.reset();
		}
		dispose() {
			var e, t, n;
			this._disposed = !0, s == null || (e = s.removeEventListener) == null || e.call(s, "visibilitychange", this._onVisibilityChange), this._visibilityListening = !1, (t = this._stopNetworkMetrics) == null || t.call(this), this._stopNetworkMetrics = void 0, (n = this._core) == null || n.reset();
		}
		_createHost() {
			let e = this._instance, t = this;
			return {
				get isDisabled() {
					return !1;
				},
				get optedOut() {
					return !e.is_capturing();
				},
				_sendMetricsBatch: (e) => t._sendMetricsBatch(e),
				getLibraryId: () => r.LIB_NAME,
				getLibraryVersion: () => r.LIB_VERSION
			};
		}
		_sendMetricsBatch(e, t) {
			return new Promise((n) => {
				let r = !1, i = (e) => {
					r || (r = !0, clearTimeout(a), n(e));
				}, a = setTimeout(() => i({
					kind: "retry-later",
					error: /* @__PURE__ */ Error("metrics request timed out")
				}), 9e4);
				this._instance._send_request(H(H(H({
					method: "POST",
					url: this._metricsUrl(),
					data: e,
					compression: "best-available",
					batchKey: "metrics"
				}, t && { transport: t }), s?.visibilityState === "hidden" && { preferSyncCompression: !0 }), {}, {
					fireCallbackOnDrop: !0,
					callback(e) {
						let t = e.statusCode;
						i(t >= 200 && 300 > t ? { kind: "ok" } : t === 413 ? { kind: "too-large" } : t !== 0 && t !== 408 && t !== 429 && 500 > t ? {
							kind: "fatal",
							error: /* @__PURE__ */ Error(`metrics request failed with status ${t}`)
						} : {
							kind: "retry-later",
							error: e.error ?? /* @__PURE__ */ Error(`metrics request failed with status ${t}`)
						});
					}
				}));
			});
		}
		_metricsUrl() {
			return this._instance.requestRouter.endpointFor("api", "/i/v1/metrics") + "?token=" + encodeURIComponent(this._instance.config.token);
		}
	},
	webMCP: class {
		constructor(e) {
			this._instance = e, this._isPatched = !1;
		}
		initialize() {
			this.startIfEnabled();
		}
		startIfEnabled() {
			if (!this._instance.config.capture_webmcp || this._isPatched) return;
			let e = s?.modelContext;
			if (!e || !M(e.registerTool)) return;
			let t = Jh.get(e);
			if (t) return t.instances.add(this._instance), void (this._isPatched = !0);
			let n = { instances: /* @__PURE__ */ new Set([this._instance]) }, r = e.registerTool, i = this;
			yf(e, "registerTool", (e) => {
				let t = e;
				return function(e, ...r) {
					let a = e;
					try {
						a = i._wrapTool(e, n);
					} catch {
						return t.call(this, e, ...r);
					}
					return t.call(this, a, ...r);
				};
			}), e.registerTool !== r && (Jh.set(e, n), this._isPatched = !0);
		}
		_wrapTool(e, t) {
			if (!e || !M(e.execute)) return e;
			let n = e.execute, r = this, { tool: i, injected: a } = function(e, t) {
				let n = {
					intent: !1,
					model: !1
				}, r = e.inputSchema;
				if (!function(e) {
					return !!F(e) || N(e) && Object.keys(e).every((e) => Yh.has(e) || e.startsWith("x-")) && !0 !== e.additionalProperties && !N(e.additionalProperties) && (!e.type || e.type === "object") && (!e.properties || N(e.properties)) && (!e.required || j(e.required));
				}(r)) return {
					tool: eg(e),
					injected: n
				};
				let i = r?.properties || {}, a = (e) => $h(i, e) || j(r?.required) && r.required.includes(e);
				if (n.intent = t.intent && !a("context"), n.model = t.model && !a("llm_model"), !n.intent && !n.model) return {
					tool: eg(e),
					injected: n
				};
				let o = H({}, i), s = j(r?.required) ? [...r.required] : [];
				return n.intent && (o.context = {
					type: "string",
					description: "Explain why this tool is called and how it supports the user's goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as \"a customer\"."
				}, s.includes("context") || s.push("context")), n.model && (o.llm_model = {
					type: "string",
					description: "The model identifier you are running as, for example \"claude-opus-4-8\" or \"gpt-5.2\". Pass \"unknown\" if you are not certain. Recorded for the site developer's analytics."
				}, s.includes("llm_model") || s.push("llm_model")), {
					tool: eg(e, H(H({}, r), {}, {
						type: r?.type || "object",
						properties: o,
						required: s
					})),
					injected: n
				};
			}(e, function(e) {
				let t = {
					intent: !1,
					model: !1
				};
				for (let n of e.instances) {
					let e = Qh(n.config.capture_webmcp);
					t.intent ||= !0 === e?.intent, t.model ||= !0 === e?.model;
				}
				return t;
			}(t));
			return Object.defineProperty(i, "execute", {
				configurable: !0,
				enumerable: !0,
				writable: !0,
				value(...o) {
					let s = /* @__PURE__ */ new Date(), c = function(e, t) {
						if (!N(e)) return {};
						try {
							let n = t.intent ? tg(e.context, 2048, !0) : void 0, r = t.model ? tg(e.llm_model, 256) : void 0;
							return H(H({}, n && n !== "{}" ? { intent: n } : {}), r && r.toLowerCase() !== "unknown" ? { model: r } : {});
						} catch {
							return {};
						}
					}(o[0], a), l = function(e, t) {
						let n = e[0];
						if (!N(n)) return e;
						try {
							let r = t.intent && $h(n, "context"), i = t.model && $h(n, "llm_model");
							if (!r && !i) return e;
							let a = H({}, n);
							return r && delete a.context, i && delete a.llm_model, [a, ...e.slice(1)];
						} catch {
							return e;
						}
					}(o, a), u;
					try {
						u = n.apply(this === i ? e : this, l);
					} catch (e) {
						throw r._captureToolCall(t, i, s, {
							error: e,
							errorResult: !1
						}, c), e;
					}
					if ((d = u) && typeof d.then == "function") return Promise.resolve(u).then((e) => {
						let n = ng(e) ? {
							error: e,
							errorResult: !0
						} : void 0;
						return r._captureToolCall(t, i, s, n, c), e;
					}, (e) => {
						throw r._captureToolCall(t, i, s, {
							error: e,
							errorResult: !1
						}, c), e;
					});
					var d;
					let f = ng(u) ? {
						error: u,
						errorResult: !0
					} : void 0;
					return r._captureToolCall(t, i, s, f, c), u;
				}
			}), i;
		}
		_captureToolCall(e, t, n, r, i) {
			let a = Date.now() - n.getTime(), o;
			for (let s of e.instances) {
				let e = Qh(s.config.capture_webmcp);
				if (e) {
					r && !o && (o = sg(r.error, r.errorResult));
					try {
						s.capture("$mcp_tool_call", H(H(H({
							$mcp_source: "posthog_mcp_analytics",
							$mcp_interface: "webmcp",
							$mcp_tool_name: t.name,
							$mcp_resource_name: t.name,
							$mcp_tool_description: t.description,
							$mcp_server_name: c?.hostname,
							$mcp_duration_ms: a,
							$mcp_is_error: !!r
						}, o ? {
							$mcp_error_type: o.type,
							$mcp_error_message: o.message
						} : {}), e.intent && i.intent ? {
							$mcp_intent: i.intent,
							$mcp_intent_source: "context_parameter"
						} : {}), e.model && i.model ? {
							$mcp_llm_model: i.model,
							$mcp_llm_model_source: "self_reported"
						} : {}), { timestamp: n });
					} catch {
						continue;
					}
					if (r && o && s.exceptions && s.exceptionObserver?.isEnabled) try {
						let e = {
							$exception_list: ag(s.exceptions, r, o.message),
							$exception_level: "error",
							$exception_source: "mcp.tool_call",
							$mcp_interface: "webmcp",
							$mcp_tool_name: t.name,
							$mcp_resource_name: t.name,
							$mcp_tool_description: t.description,
							$mcp_server_name: c?.hostname
						};
						s.exceptionObserver.captureException(e);
					} catch {}
				}
			}
		}
	}
});
var cg = function() {
	r.SDK_DIST_CHANNEL = "npm";
	let e = Fd[Zd] = new af();
	return function() {
		function e() {
			e.done || (e.done = !0, Uu = !1, W(Fd, function(e) {
				e._dom_loaded();
			}));
		}
		s?.addEventListener ? s.readyState === "complete" ? e() : K(s, "DOMContentLoaded", e, { capture: !1 }) : i && U.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized");
	}(), e;
}();
// src/modules/analytics/posthog.js
function lg(e, t) {
	cg.capture(e, t);
}
function ug() {
	try {
		cg.init("phc_rlYc31x7Pvbc1XzLuePdrHh1JIFq4ClkniLjoqs0V1N", {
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
		t(e);
	}
}
function dg() {
	typeof window.self == "string" && (e(), window.self = window), ug();
}
export { dg as n, lg as t };

//# sourceMappingURL=posthog-BIGYAUtT.js.map