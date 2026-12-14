import { t as e } from "./playerName-DcsEZkPi.js";
import { t } from "./stdout-CEYj9Hko.js";
// node_modules/posthog-js/dist/module.slim.no-external.js
var n, r = ["retriesPerformedSoFar"];
function i() {
	return i = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; arguments.length > t; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, i.apply(null, arguments);
}
function a(e, t, n, r, i, a, o) {
	try {
		var s = e[a](o), c = s.value;
	} catch (e) {
		n(e);
		return;
	}
	s.done ? t(c) : Promise.resolve(c).then(r, i);
}
function o(e) {
	return function() {
		var t = this, n = arguments;
		return new Promise(function(r, i) {
			var o = e.apply(t, n);
			function s(e) {
				a(o, r, i, s, c, "next", e);
			}
			function c(e) {
				a(o, r, i, s, c, "throw", e);
			}
			s(void 0);
		});
	};
}
var s = {
	DEBUG: !1,
	LIB_VERSION: "1.459.2",
	LIB_NAME: "web",
	JS_SDK_VERSION: "0.16.5"
}, c = s, l = "u" > typeof window ? window : void 0, u = "u" > typeof globalThis ? globalThis : l, d = u?.navigator, f = u?.document, p = u?.location, m = u?.fetch, h = u != null && u.XMLHttpRequest && "withCredentials" in new u.XMLHttpRequest() ? u.XMLHttpRequest : void 0, g = u?.AbortController, _ = u?.CompressionStream, v = d?.userAgent, y = typeof globalThis < "u" ? globalThis : l;
y && typeof self > "u" && (y.self = y), y && typeof File > "u" && (y.File = function() {});
var b = l ?? {}, x = (e) => e != null && e.config.require_subresource_integrity ? e.__loadExternalDependency : b.__PosthogExtensions__?.loadExternalDependency, S = "$early_access_features", C = "$active_feature_flags", w = "$feature_flag_details", T = "$feature_flag_errors", E = "$feature_flag_evaluated_at", D = "$feature_flag_request_id", O = "$minimal_flag_called_events", k = "$enabled_feature_flags", A = "$stored_group_properties", j = "$stored_person_properties", M = "$flag_call_reported", N = "$flag_call_reported_session_id", P = "$feature_flag_payloads", ee = "$override_feature_flags", te = "$override_feature_flag_payloads", ne = "visibilitychange", re = "$web_vitals_enabled_server_side", ie = "$web_vitals_allowed_metrics", ae = "$autocapture_disabled_server_side", F = "$exception_capture_enabled_server_side", oe = function(e) {
	return e.GZipJS = "gzip-js", e.Base64 = "base64", e;
}({}), se = [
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
], ce = ["token"];
function I(e, t) {
	return e.indexOf(t) !== -1;
}
var le = function(e) {
	return e.replace(/^\$/, "");
}, ue = Object.prototype, de = ue.hasOwnProperty, fe = ue.toString, L = Array.isArray || function(e) {
	return fe.call(e) === "[object Array]";
}, R = (e) => typeof e == "function", z = (e) => e === Object(e) && !L(e), pe = (e) => {
	if (z(e)) {
		for (var t in e) if (de.call(e, t)) return !1;
		return !0;
	}
	return !1;
}, B = (e) => e === void 0, V = (e) => fe.call(e) == "[object String]", me = (e) => V(e) && e.trim().length === 0, H = (e) => e === null, he = (e) => B(e) || H(e), ge = (e) => fe.call(e) == "[object Number]" && e == e, _e = (e) => ge(e) && e > 0, ve = (e) => fe.call(e) === "[object Boolean]", ye = (e) => I(se, e), be = (e) => I(ce, e);
function xe(e) {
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
var Se = [
	!0,
	"true",
	1,
	"1",
	"yes"
], Ce = (e) => I(Se, e), we = [
	!1,
	"false",
	0,
	"0",
	"no"
], Te = /* @__PURE__ */ "amazonbot,amazonproductbot,app.hypefactors.com,applebot,archive.org_bot,awariobot,backlinksextendedbot,baiduspider,bingbot,bingpreview,chrome-lighthouse,dataforseobot,deepscan,duckduckbot,facebookexternal,facebookcatalog,http://yandex.com/bots,hubspot,ia_archiver,leikibot,linkedinbot,meta-externalagent,mj12bot,msnbot,nessus,petalbot,pinterestbot,prerender,rogerbot,screaming frog,sebot-wa,sitebulb,slackbot,slurp,trendictionbot,turnitin,twitterbot,vercel-screenshot,vercelbot,yahoo! slurp,yandexbot,zoombot,bot.htm,bot.php,(bot;,bot/,crawler,ahrefsbot,ahrefssiteaudit,semrushbot,siteauditbot,splitsignalbot,gptbot,oai-searchbot,chatgpt-user,perplexitybot,better uptime bot,sentryuptimebot,uptimerobot,headlesschrome,lightpanda,cypress,google-hoteladsverifier,adsbot-google,apis-google,duplexweb-google,feedfetcher-google,google favicon,google web preview,google-read-aloud,googlebot,googleother,google-cloudvertexbot,googleweblight,mediapartners-google,storebot-google,google-inspectiontool,bytespider".split(","), Ee = /* @__PURE__ */ new Map(), De = function(e, t) {
	if (t === void 0 && (t = []), !e) return !1;
	var n = function(e, t) {
		for (var n = "", r = 0; t.length > r; r++) {
			var i = t[r];
			n += i.length + ":" + i;
		}
		return e.length + ":" + e + "|" + t.length + ":" + n;
	}(e, t), r = Ee.get(n);
	if (r !== void 0) return r;
	var i = e.toLowerCase(), a = Te.concat(t).some((e) => i.indexOf(e.toLowerCase()) !== -1);
	return 256 > Ee.size || Ee.clear(), Ee.set(n, a), a;
};
function Oe(e, t, n, r, i) {
	return t > n && (r.warn("min cannot be greater than max."), t = n), ge(e) ? e > n ? (r.warn(" cannot be  greater than max: " + n + ". Using max value instead."), n) : t > e ? (r.warn(" cannot be less than min: " + t + ". Using min value instead."), t) : e : (r.warn(" must be a number. using max or fallback. max: " + n + ", fallback: " + i), Oe(i ?? n, t, n, r));
}
var ke = "Mobile", Ae = "Android", je = "Tablet", Me = "Android Tablet", Ne = "iPad", Pe = "Apple Watch", Fe = "Safari", Ie = "BlackBerry", Le = "Samsung Internet", Re = "Chrome", ze = "Chrome iOS", Be = "Internet Explorer", Ve = "Internet Explorer Mobile", He = "Opera", Ue = "Microsoft Edge", We = "Firefox", Ge = "Firefox iOS", Ke = "Nintendo", qe = "PlayStation", Je = "Xbox", Ye = "Android Mobile", Xe = "Mobile Safari", Ze = "Windows", Qe = "Windows Phone", $e = "Nokia", et = "Ouya", tt = "Generic tablet", nt = "Konqueror", rt = "Oculus Browser", it = "Vivaldi", at = "Yandex", ot = "Whale", st = "QQ Browser", ct = "DuckDuckGo", lt = "Pale Moon", ut = "Waterfox", dt = "Brave", ft = "Claude", pt = "Codex", mt = "ChatGPT", ht = "Google Search App", gt = /* @__PURE__ */ RegExp("Version/(\\d+(\\.\\d+)?)"), _t = /* @__PURE__ */ RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"), vt = new RegExp(Je, "i"), yt = /* @__PURE__ */ RegExp("PlayStation \\w+", "i"), bt = /* @__PURE__ */ RegExp("Nintendo \\w+", "i"), xt = /* @__PURE__ */ RegExp("BlackBerry|PlayBook|BB10", "i"), St = {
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
}, Ct = function(e, t, n, r) {
	return t ||= "", function(e) {
		return e != null && e.brave ? dt : null;
	}(n) || (r != null && r.detectGoogleSearchApp && I(e, "GSA/") ? ht : I(e, " OPR/") && I(e, "Mini") ? "Opera Mini" : I(e, " OPR/") ? He : xt.test(e) ? Ie : I(e, "IEMobile") || I(e, "WPDesktop") ? Ve : I(e, "OculusBrowser") ? rt : I(e, "SamsungBrowser") ? Le : I(e, "Edge") || I(e, "Edg/") ? Ue : I(e, "Vivaldi/") ? it : I(e, "YaBrowser/") ? at : I(e, "Whale/") ? ot : I(e, "QQBrowser/") && !/MicroMessenger/i.test(e) ? st : I(e, "DuckDuckGo/") || I(e, "Ddg/") ? ct : I(e, "Claude/") ? ft : I(e, "Codex/") ? pt : I(e, "ChatGPT/") ? mt : I(e, "FBIOS") ? "Facebook Mobile" : I(e, "UCWEB") || I(e, "UCBrowser") ? "UC Browser" : I(e, "CriOS") ? ze : I(e, "CrMo") || I(e, Re) ? Re : I(e, Ae) && I(e, Fe) ? Ye : I(e, "FxiOS") ? Ge : I(e.toLowerCase(), nt.toLowerCase()) ? nt : I(e, "Brave/") ? dt : ((e, t) => t && I(t, "Apple") || function(e) {
		return I(e, Fe) && !I(e, Re) && !I(e, Ae);
	}(e))(e, t) ? I(e, ke) ? Xe : Fe : I(e, "PaleMoon/") ? lt : I(e, "Waterfox/") ? ut : I(e, We) ? We : I(e, "MSIE") || I(e, "Trident/") ? Be : I(e, "Gecko") ? We : "");
}, wt = {
	[Ve]: [/* @__PURE__ */ RegExp("rv:(\\d+(\\.\\d+)?)")],
	[Ue]: [/* @__PURE__ */ RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
	[Re]: [/* @__PURE__ */ RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
	[ze]: [/* @__PURE__ */ RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
	"UC Browser": [/* @__PURE__ */ RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
	[Fe]: [gt],
	[Xe]: [gt],
	[He]: [/* @__PURE__ */ RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
	[We]: [/* @__PURE__ */ RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
	[Ge]: [/* @__PURE__ */ RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
	[nt]: [/* @__PURE__ */ RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
	[Ie]: [/* @__PURE__ */ RegExp("BlackBerry (\\d+(\\.\\d+)?)"), gt],
	[Ye]: [/* @__PURE__ */ RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
	[Le]: [/* @__PURE__ */ RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
	[rt]: [/* @__PURE__ */ RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
	[it]: [/* @__PURE__ */ RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
	[at]: [/* @__PURE__ */ RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
	[ot]: [/* @__PURE__ */ RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
	[st]: [/* @__PURE__ */ RegExp("M?QQBrowser\\/(\\d+(\\.\\d+)?)")],
	[dt]: [/* @__PURE__ */ RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
	[ft]: [_t],
	[pt]: [_t],
	[mt]: [_t],
	[ct]: [/* @__PURE__ */ RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
	[lt]: [/* @__PURE__ */ RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
	[ut]: [/* @__PURE__ */ RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
	[ht]: [/* @__PURE__ */ RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
	[Be]: [/* @__PURE__ */ RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
	Mozilla: [/* @__PURE__ */ RegExp("rv:(\\d+(\\.\\d+)?)")]
}, Tt = function(e, t, n, r) {
	var i = wt[Ct(e, t, n, r)];
	if (B(i)) return null;
	for (var a = 0; i.length > a; a++) {
		var o = e.match(i[a]);
		if (o) return parseFloat(o[o.length - 2]);
	}
	return null;
}, Et = [
	[/* @__PURE__ */ RegExp("Xbox; Xbox (.*?)[);]", "i"), (e) => [Je, e && e[1] || ""]],
	[new RegExp(Ke, "i"), [Ke, ""]],
	[new RegExp(qe, "i"), [qe, ""]],
	[xt, [Ie, ""]],
	[new RegExp(Ze, "i"), (e, t) => {
		if (/Phone/.test(t) || /WPDesktop/.test(t)) return [Qe, ""];
		if (new RegExp(ke).test(t) && !/IEMobile\b/.test(t)) return ["Windows Mobile", ""];
		var n = /Windows NT ([0-9.]+)/i.exec(t);
		if (n && n[1]) {
			var r = St[n[1]] || "";
			return /arm/i.test(t) && (r = "RT"), [Ze, r];
		}
		return [Ze, ""];
	}],
	[/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, (e) => e && e[3] ? ["iOS", [
		e[3],
		e[4],
		e[5] || "0"
	].join(".")] : ["iOS", ""]],
	[/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, (e) => {
		var t = "";
		return e && e.length >= 3 && (t = B(e[2]) ? e[3] : e[2]), ["watchOS", t];
	}],
	[/* @__PURE__ */ RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), (e) => e && e[2] ? [Ae, [
		e[2],
		e[3],
		e[4] || "0"
	].join(".")] : [Ae, ""]],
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
], Dt = function(e) {
	return bt.test(e) ? Ke : yt.test(e) ? qe : vt.test(e) ? Je : new RegExp(et, "i").test(e) ? et : (/* @__PURE__ */ RegExp("(Windows Phone|WPDesktop)", "i")).test(e) ? Qe : /iPad/.test(e) ? Ne : /iPod/.test(e) ? "iPod Touch" : /iPhone/.test(e) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(e) ? Pe : xt.test(e) ? Ie : /(kobo)\s(ereader|touch)/i.test(e) ? "Kobo" : new RegExp($e, "i").test(e) ? $e : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(e) || /(kf[a-z]+)( bui|\)).+silk\//i.test(e) ? "Kindle Fire" : /(Android|ZTE)/i.test(e) ? new RegExp(ke).test(e) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(e) || /pixel[\daxl ]{1,6}/i.test(e) && !/pixel c/i.test(e) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(e) || /lmy47v/i.test(e) && !/QTAQZ3/i.test(e) ? Ae : Me : (/* @__PURE__ */ RegExp("(pda|Mobile)", "i")).test(e) ? "Generic mobile" : new RegExp(je, "i").test(e) && !(/* @__PURE__ */ RegExp("Tablet pc", "i")).test(e) ? tt : "";
}, Ot = /\bFBAV\/(\d+(?:\.\d+)*)/i, kt = [
	[/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
	[/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
	[
		/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i,
		"Messenger",
		Ot
	],
	[
		/\bFBAN\/EMA\b/i,
		"Facebook Lite",
		Ot
	],
	[
		/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i,
		"Facebook",
		Ot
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
], At = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
function jt(e, t) {
	return typeof (n = e) == "string" && At.test(n) ? e : t();
	var n;
}
function Mt(e, t) {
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
function Nt(e) {
	return e && e.split("#")[0];
}
function Pt(e) {
	try {
		return e();
	} catch {
		return;
	}
}
function Ft(e, t) {
	var n = "$survey_" + t + "/" + e.id;
	return e.current_iteration && e.current_iteration > 0 && (n = "$survey_" + t + "/" + e.id + "/" + e.current_iteration), n;
}
var It, Lt = "$error_tracking_suppression_rules", Rt = "$error_tracking_capture_extension_exceptions", zt = "$session_recording_remote_config", Bt = "$replay_sample_rate", Vt = "$replay_override_sampling", Ht = "$replay_override_linked_flag", Ut = "$replay_override_url_trigger", Wt = "$replay_override_event_trigger", Gt = "$session_is_sampled", Kt = "$session_past_minimum_duration", qt = "$session_recording_url_trigger_activated_session", Jt = "$session_recording_event_trigger_activated_session", Yt = "$sdk_debug_replay_event_trigger_status", Xt = "$sdk_debug_replay_linked_flag_trigger_status", Zt = "$sdk_debug_replay_matched_recording_trigger_groups", Qt = "$sdk_debug_replay_pending_trigger_conditions", $t = "$sdk_debug_replay_remote_trigger_matching_config", en = "$sdk_debug_replay_trigger_groups_count", tn = "$sdk_debug_replay_url_trigger_status", nn = "$session_recording_start_reason", rn = "$surveys", an = "$surveys_loaded_at", on = "$surveys_activated", sn = "$surveys_activated_session", cn = "$surveys_activated_timestamps", ln = "$people_distinct_id", un = "distinct_id", dn = "$device_id", fn = "$device_model", pn = "__alias", mn = "__cmpns", hn = "$fbc", gn = "$fbc_persistence", _n = "$fbp", vn = "$fbp_persistence", yn = "__timers", bn = "$heatmaps_enabled_server_side", xn = "$heatmaps_url_allowlist", Sn = "$dead_clicks_enabled_server_side", Cn = "$product_tours_enabled_server_side", wn = "$logs_capture_enabled_server_side", Tn = "$session_recording_enabled_server_side", En = "$sesid", Dn = "$debug_first_full_snapshot_timestamp", On = "$sess_rec_flush_size", kn = "$groups", An = "ph_product_tours", jn = "$product_tours_activated", Mn = "$product_tours_activated_session", Nn = "$conversations_widget_session_id", Pn = "$conversations_ticket_id", Fn = "$conversations_widget_state", In = "$conversations_user_traits", U = "$user_state", Ln = "$user_id", Rn = "$client_session_props", zn = "$capture_rate_limit", Bn = "$initial_campaign_params", Vn = "$initial_referrer_info", Hn = "$initial_person_info", Un = "$epp", Wn = "$posthog_cookieless", Gn = "$cookieless_mode", Kn = "$sdk_debug_extensions_init_method", qn = "$sdk_debug_extensions_init_time_ms", Jn = "$sdk_debug_recording_script_not_loaded", Yn = "$sdk_debug_replay_stale_config", Xn = "anonymous", Zn = "identified", Qn = "identified_only", $n = "beforeunload", er = "$pageview", tr = "$pageleave", nr = "$identify", rr = "$groupidentify", ir = /* @__PURE__ */ "$feature_flag.$feature_flag_response.$feature_flag_has_experiment.$feature_flag_id.$feature_flag_version.$feature_flag_reason.$feature_flag_request_id.$feature_flag_evaluated_at.$feature_flag_error.locally_evaluated.$groups.$process_person_profile.$geoip_disable.$current_url.$pathname.$referring_domain.utm_source.utm_medium.utm_campaign.utm_content.utm_term.gad_source.mc_cid.gclid.gclsrc.dclid.gbraid.wbraid.fbclid.msclkid.twclid.li_fat_id.igshid.ttclid.rdt_cid.epik.qclid.sccid.oppref.bfcid.irclid._kx.$session_id.$window_id.$lib.$lib_version.$device_id.$is_server.$release_id".split("."), ar = "NativeGzipValidationError", or = (e) => e.length >= 2 && e[0] === 31 && e[1] === 139, sr = (e, t) => e === oe.GZipJS || t === oe.GZipJS || t === "gzip", cr = (e) => !(!e || typeof e != "object") && ("name" in e ? String(e.name) : "") === "NotReadableError", lr = (e) => {
	throw Mt(ar, "Native gzip produced invalid output: " + e);
}, ur = 0, dr = !1, fr = function() {
	var e = o(function* (e, t) {
		18 > e.size && lr("too-short");
		var n = new Uint8Array(yield e.slice(0, 10).arrayBuffer());
		or(n) && n[2] === 8 || lr("invalid-header");
		var r = new DataView(yield e.slice(e.size - 8).arrayBuffer()), i = t.length >>> 0;
		r.getUint32(4, !0) !== i && lr("invalid-size"), (dr || 3 > ur) && (r.getUint32(0, !0) !== ((e) => {
			for (var t = (() => {
				if (It) return It;
				It = [];
				for (var e = 0; 256 > e; e++) {
					for (var t = e, n = 0; 8 > n; n++) t = 1 & t ? 0xedb88320 ^ t >>> 1 : t >>> 1;
					It[e] = t >>> 0;
				}
				return It;
			})(), n = 0xffffffff, r = 0; e.length > r; r++) n = t[255 & (n ^ e[r])] ^ n >>> 8;
			return (0xffffffff ^ n) >>> 0;
		})(t) && (dr = !0, lr("invalid-crc")), ur++);
	});
	return function(t, n) {
		return e.apply(this, arguments);
	};
}();
function pr() {
	return pr = o(function* (e, t, n) {
		t === void 0 && (t = !0);
		try {
			var r = new TextEncoder().encode(e), i = new globalThis.CompressionStream("gzip"), a = i.writable.getWriter(), s = function() {
				var e = o(function* () {
					for (var e = 0; r.length > e; e += 65536) yield a.write(r.subarray(e, e + 65536));
					yield a.close();
				});
				return function() {
					return e.apply(this, arguments);
				};
			}()().catch(function() {
				var e = o(function* (e) {
					try {
						yield a.abort(e);
					} catch {}
					throw e;
				});
				return function(t) {
					return e.apply(this, arguments);
				};
			}()), c = new Response(i.readable).blob(), l = (yield Promise.all([c, s]))[0];
			return yield fr(l, r), l;
		} catch (e) {
			if (n != null && n.rethrow) throw e;
			return t && console.error("Failed to gzip compress data", e), null;
		}
	}), pr.apply(this, arguments);
}
var mr = function(e, t) {
	var n = (t === void 0 ? {} : t).debugEnabled, r = {
		_log(t) {
			var r;
			try {
				r = typeof window > "u" ? void 0 : window;
			} catch {
				return;
			}
			for (var i = arguments.length, a = Array(i > 1 ? i - 1 : 0), o = 1; i > o; o++) a[o - 1] = arguments[o];
			r && (s.DEBUG || r.POSTHOG_DEBUG || n) && !B(r.console) && r.console && ("__rrweb_original__" in r.console[t] ? r.console[t].__rrweb_original__ : r.console[t])(e, ...a);
		},
		debug() {
			for (var e = arguments.length, t = Array(e), n = 0; e > n; n++) t[n] = arguments[n];
			r._log("debug", ...t);
		},
		info() {
			for (var e = arguments.length, t = Array(e), n = 0; e > n; n++) t[n] = arguments[n];
			r._log("log", ...t);
		},
		warn() {
			for (var e = arguments.length, t = Array(e), n = 0; e > n; n++) t[n] = arguments[n];
			r._log("warn", ...t);
		},
		error() {
			for (var e = arguments.length, t = Array(e), n = 0; e > n; n++) t[n] = arguments[n];
			r._log("error", ...t);
		},
		critical() {
			for (var t = arguments.length, n = Array(t), r = 0; t > r; r++) n[r] = arguments[r];
			console.error(e, ...n);
		},
		uninitializedWarning(e) {
			r.error("You must initialize PostHog before calling " + e);
		},
		createLogger: (t, n) => mr(e + " " + t, n)
	};
	return r;
}, W = mr("[PostHog.js]"), hr = (e, t) => W.createLogger(e, t);
function gr(e, t) {
	L(e) && e.forEach(t);
}
function G(e, t) {
	if (!he(e)) {
		if (L(e)) e.forEach(t);
		else if (((e) => e instanceof FormData)(e)) e.forEach((e, n) => t(e, n));
		else for (var n in e) de.call(e, n) && t(e[n], n);
	}
}
var K = function(e) {
	for (var t = arguments.length, n = Array(t > 1 ? t - 1 : 0), r = 1; t > r; r++) n[r - 1] = arguments[r];
	for (var i of n) for (var a in i) i[a] !== void 0 && (e[a] = i[a]);
	return e;
}, _r = function(e) {
	return function() {
		try {
			for (var t = arguments.length, n = Array(t), r = 0; t > r; r++) n[r] = arguments[r];
			return e.apply(this, n);
		} catch (e) {
			W.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), W.critical(e);
		}
	};
}, vr = function(e) {
	var t = {};
	return G(e, function(e, n) {
		(V(e) && e.length > 0 || ge(e)) && (t[n] = e);
	}), t;
};
function yr(e) {
	var t = i({}, e);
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
var br = [
	"herokuapp.com",
	"vercel.app",
	"netlify.app"
];
function xr(e) {
	var t = e?.hostname;
	if (!V(t)) return !1;
	var n = t.split(".").slice(-2).join(".");
	for (var r of br) if (n === r) return !1;
	return !0;
}
function Sr(e, t, n, r) {
	var i = r ?? {}, a = i.capture, o = i.passive;
	e?.addEventListener(t, n, {
		capture: a !== void 0 && a,
		passive: o === void 0 || o
	});
}
var Cr, wr, Tr = (e) => {
	if (f) {
		try {
			for (var t = e + "=", n = f.cookie.split(";").filter((e) => e.length), r = 0; n.length > r; r++) {
				for (var i = n[r]; i.charAt(0) == " ";) i = i.substring(1, i.length);
				if (i.indexOf(t) === 0) return decodeURIComponent(i.substring(t.length, i.length));
			}
		} catch {}
		return null;
	}
}, Er = class e {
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
}, Dr = class {
	generate() {
		var e = this.generateOrAbort();
		if (!B(e)) return e;
		this._timestamp = 0;
		var t = this.generateOrAbort();
		if (B(t)) throw Error("Could not generate UUID after timestamp reset");
		return t;
	}
	generateOrAbort() {
		var e = (() => {
			var e = Date.now();
			return ge(e) && isFinite(e) ? Math.min(Math.max(Math.floor(e), 0), 0xffffffffffff) : 0;
		})();
		if (e > this._timestamp) this._timestamp = e, this._resetCounter();
		else {
			if (this._timestamp >= e + 1e4) return;
			this._counter++, this._counter > 0x3ffffffffff && (this._timestamp++, this._resetCounter());
		}
		return Er.fromFieldsV7(this._timestamp, Math.trunc(this._counter / 2 ** 30), this._counter & 2 ** 30 - 1, this._random.nextUint32());
	}
	_resetCounter() {
		this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32());
	}
	constructor() {
		this._timestamp = 0, this._counter = 0, this._random = new kr();
	}
}, Or = (e) => {
	if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw Error("no cryptographically strong RNG available");
	for (var t = 0; e.length > t; t++) e[t] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
	return e;
}, kr = class {
	nextUint32() {
		return this._buffer.length > this._cursor || ((Cr ??= "u" > typeof window && !B(window.crypto) && crypto.getRandomValues ? (e) => {
			try {
				return crypto.getRandomValues(e);
			} catch {
				return Or(e);
			}
		} : Or)(this._buffer), this._cursor = 0), this._buffer[this._cursor++];
	}
	constructor() {
		this._buffer = /* @__PURE__ */ new Uint32Array(8), this._cursor = 1 / 0;
	}
}, Ar = () => jr().toString(), jr = () => (wr ||= new Dr()).generate(), Mr = "", Nr = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i, Pr = null, q = {
	_is_supported() {
		if (!H(Pr)) return Pr;
		if (Pr = !1, f) try {
			var e = "__ph_cookie_support_" + Ar();
			q._set(e, "xyz"), Pr = Tr(e) === "\"xyz\"", q._remove(e);
		} catch {
			Pr = !1;
		}
		return Pr;
	},
	_error(e) {
		W.error("cookieStore error: " + e);
	},
	_get: Tr,
	_parse(e) {
		var t;
		try {
			t = JSON.parse(q._get(e)) || {};
		} catch {}
		return t;
	},
	_set(e, t, n, r, i) {
		if (!f) return !1;
		try {
			var a = "", o = "", s = function(e, t) {
				if (t) {
					var n = function(e, t) {
						if (t === void 0 && (t = f), Mr) return Mr;
						if (!t || ["localhost", "127.0.0.1"].includes(e)) return "";
						for (var n = e.split("."), r = Math.min(n.length, 8), i = "dmn_chk_" + Ar(); !Mr && r--;) {
							var a = n.slice(r).join("."), o = i + "=1;domain=." + a + ";path=/";
							t.cookie = o + ";max-age=3", t.cookie.includes(i) && (t.cookie = o + ";max-age=0", Mr = a);
						}
						return Mr;
					}(e);
					if (!n) {
						var r = ((e) => {
							var t = e.match(Nr);
							return t ? t[0] : "";
						})(e);
						r !== n && W.info("Warning: cookie subdomain discovery mismatch", r, n), n = r;
					}
					return n ? "; domain=." + n : "";
				}
				return "";
			}(f.location.hostname, r);
			if (n) {
				var c = /* @__PURE__ */ new Date();
				c.setTime(c.getTime() + 864e5 * n), a = "; expires=" + c.toUTCString();
			}
			i && (o = "; secure");
			var l = e + "=" + encodeURIComponent(JSON.stringify(t)) + a + "; SameSite=Lax; path=/" + s + o;
			return l.length > 3686.4 && W.warn("cookieStore warning: large cookie, len=" + l.length), f.cookie = l, !0;
		} catch {
			return !1;
		}
	},
	_remove(e, t) {
		if (f != null && f.cookie && (!t || !H(Tr(e)))) try {
			q._set(e, "", -1, t);
		} catch {
			return;
		}
	}
}, Fr = null, J = {
	_is_supported() {
		if (!H(Fr)) return Fr;
		var e = !0;
		if (B(l)) e = !1;
		else try {
			var t = "__mplssupport__";
			J._set(t, "xyz"), J._get(t) !== "\"xyz\"" && (e = !1), J._remove(t);
		} catch {
			e = !1;
		}
		return e || W.error("localStorage unsupported; falling back to cookie store"), Fr = e, e;
	},
	_error(e) {
		W.error("localStorage error: " + e);
	},
	_get(e) {
		try {
			return l?.localStorage.getItem(e);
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
			return l?.localStorage.setItem(e, JSON.stringify(t)), !0;
		} catch (e) {
			J._error(e);
		}
		return !1;
	},
	_remove(e) {
		try {
			l?.localStorage.removeItem(e);
		} catch (e) {
			J._error(e);
		}
	}
}, Ir = [
	j,
	C,
	k,
	w,
	P,
	D,
	E,
	T,
	M
], Lr = [
	dn,
	un,
	En,
	Gt,
	Un,
	Hn,
	gn,
	U
], Rr = (e) => e + "_cpm", zr = [
	"__proto__",
	"constructor",
	"prototype"
], Br = (e) => {
	if (!z(e)) return {};
	var t = {};
	return Object.keys(e).forEach((n) => {
		zr.indexOf(n) === -1 && (t[n] = e[n]);
	}), t;
}, Vr = function(e, t) {
	t === void 0 && (t = []);
	var n = {};
	return [...Lr, ...t].forEach((t) => {
		var r = e[t];
		B(r) || H(r) || r === "" || (n[t] = r);
	}), n;
}, Hr = (e) => {
	for (var t = 5381, n = 0x811c9dc5, r = 0; e.length > r; r++) {
		var i = e.charCodeAt(r);
		t = 33 * t ^ i, n = Math.imul(n ^ i, 16777619);
	}
	return e.length.toString(36) + "." + (t >>> 0).toString(36) + "." + (n >>> 0).toString(36);
}, Ur = (e, t) => ({
	p: t,
	f: Hr(JSON.stringify(e))
}), Wr = (e, t) => {
	if (!t) return {
		properties: [],
		isValid: !1
	};
	try {
		var n = q._parse(Rr(e)), r = n?.f === Hr(t) && L(n.p);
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
}, Gr = (e, t) => t + "|" + (q._get(Rr(e)) || ""), Kr = {}, qr = {
	_is_supported: () => !0,
	_error(e) {
		W.error("memoryStorage error: " + e);
	},
	_get: (e) => e in Kr ? Kr[e] : null,
	_parse: (e) => e in Kr ? Kr[e] : null,
	_set: (e, t) => (Kr[e] = t, !0),
	_remove(e) {
		delete Kr[e];
	}
}, Jr = null, Y = {
	_is_supported() {
		if (!H(Jr)) return Jr;
		if (Jr = !0, B(l)) Jr = !1;
		else try {
			var e = "__support__";
			Y._set(e, "xyz"), Y._get(e) !== "\"xyz\"" && (Jr = !1), Y._remove(e);
		} catch {
			Jr = !1;
		}
		return Jr;
	},
	_error(e) {
		W.error("sessionStorage error: ", e);
	},
	_get(e) {
		try {
			return l?.sessionStorage.getItem(e);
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
			return l?.sessionStorage.setItem(e, JSON.stringify(t)), !0;
		} catch (e) {
			Y._error(e);
		}
		return !1;
	},
	_remove(e) {
		try {
			l?.sessionStorage.removeItem(e);
		} catch (e) {
			Y._error(e);
		}
	}
}, Yr = "_out_at", Xr = class {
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
		!e && t && this._write(this._storageKey + Yr, Date.now());
	}
	optedOutAt() {
		var e = Number(this._storage._get(this._storageKey + Yr));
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
		var e = this._storage._get(this._storageKey);
		return Ce(e) ? 1 : I(we, e) ? 0 : -1;
	}
	get _storage() {
		var e = this._config.opt_out_capturing_persistence_type, t = e === "localStorage" ? J : q, n = t._is_supported() ? t : qr;
		if (!this._persistentStore || this._persistentStore !== n) {
			this._persistentStore = n;
			var r = e === "localStorage" ? q : J;
			r._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(Ce(r._get(this._storageKey))), r._remove(this._storageKey, this._config.cross_subdomain_cookie));
		}
		return this._persistentStore;
	}
	_getDnt() {
		return !!this._config.respect_dnt && [
			d?.doNotTrack,
			d?.msDoNotTrack,
			b.doNotTrack,
			d?.globalPrivacyControl
		].some((e) => Ce(e));
	}
}, Zr = [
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
], Qr = "(?:%[89ab][0-9a-f])";
new RegExp([
	"%[0-7][0-9a-f]",
	"%c[2-9a-f]" + Qr,
	"%d[0-9a-f]" + Qr,
	"%e0%[ab][0-9a-f]" + Qr,
	"%e[1-9a-cef]" + Qr + "{2}",
	"%ed%[89][0-9a-f]" + Qr,
	"%f0%[9ab][0-9a-f]" + Qr + "{2}",
	"%f[1-3]" + Qr + "{3}",
	"%f4%8[0-9a-f]" + Qr + "{2}"
].join("|"), "gi");
var $r = (e) => {
	var t, n = !((t = e.instance.persistence) == null || !t.get_property(Sn)), r = e.instance.config.capture_dead_clicks;
	return ve(r) ? r : !!z(r) || n;
}, ei = hr("[SegmentIntegration]");
function ti(e, t, n) {
	n === void 0 && (n = !0);
	var r = e.config.segment;
	if (!r) return t();
	var a, o = ((e) => R(e.register))(a = r) ? { analytics: a } : a, s = o.analytics, c = o.filterProperties;
	(function(e, t, n, r) {
		var i = (t) => {
			var i = () => t.anonymousId() || Ar();
			e.config.get_device_id = i, r && t.id() && (e.register({
				distinct_id: t.id(),
				$device_id: i()
			}), e.persistence.set_property(U, Zn)), n(r ? void 0 : t.anonymousId() || void 0);
		}, a = t.user();
		"then" in a && R(a.then) ? a.then(i) : i(a);
	})(e, s, (n) => {
		s.register(function(e, t, n) {
			var r = (n === void 0 ? {} : n).filterProperties;
			typeof Promise < "u" && Promise.resolve || ei.warn("This browser does not have Promise support, and can not use the segment integration");
			var a = (n, a) => {
				if (!a) return n;
				var o = !!t && n.event.anonymousId === t && !n.event.userId;
				o || n.event.userId || n.event.anonymousId === e.get_distinct_id() || (ei.info("No userId set, resetting PostHog"), e.reset()), o || (t = void 0), n.event.userId && n.event.userId !== e.get_distinct_id() && (ei.info("UserId set, identifying with PostHog"), e.identify(n.event.userId));
				var s = e.calculateEventProperties(a, n.event.properties);
				if (!he(r)) {
					var c = n.event.properties || {}, l = {};
					for (var u of Object.keys(s)) de.call(c, u) || (l[u] = s[u]);
					var d = ((e, t) => {
						var n = L(e) ? e : [e], r = i({}, t);
						for (var a of n) try {
							if (r = a(r), he(r)) return null;
						} catch (e) {
							return ei.error("Error in Segment filterProperties:", e), null;
						}
						return r;
					})(r, l);
					if (he(d)) return n;
					s = d;
				}
				return n.event.properties = Object.assign({}, s, n.event.properties), n;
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
					return a(e, e.event.event);
				},
				page(e) {
					return a(e, er);
				},
				identify(e) {
					return a(e, nr);
				},
				screen(e) {
					return a(e, "$screen");
				}
			};
		}(e, n, { filterProperties: c })).then(() => {
			t();
		}, (e) => {
			ei.error("Failed to register the Segment integration", e), t();
		});
	}, n);
}
var ni = "posthog-js";
function ri(e, t) {
	var n = t === void 0 ? {} : t, r = n.organization, a = n.projectId, o = n.prefix, s = n.severityAllowList, c = s === void 0 ? ["error"] : s, l = n.sendExceptionsToPostHog, u = l === void 0 || l;
	return (t) => {
		var n;
		if (c !== "*" && !c.includes(t.level) || !e.__loaded) return t;
		t.tags ||= {};
		var s = e.requestRouter.endpointFor("ui", "/project/" + e.config.token + "/person/" + e.get_distinct_id());
		t.tags["PostHog Person URL"] = s, function(e) {
			var t = e.get_property(On);
			return z(t) && t.sessionId === e.get_session_id() && ge(t.size) && t.size > 0;
		}(e) && (t.tags["PostHog Recording URL"] = e.get_session_replay_url({ withTimestamp: !0 }));
		var l = t.exception?.values || [], d = l.map((e) => i({}, e, { stacktrace: e.stacktrace ? i({}, e.stacktrace, {
			type: "raw",
			frames: (e.stacktrace.frames || []).map((e) => i({}, e, { platform: "web:javascript" }))
		}) : void 0 })), f = {
			$exception_message: l[0]?.value || t.message,
			$exception_type: l[0]?.type,
			$exception_level: t.level,
			$exception_list: d,
			$sentry_event_id: t.event_id,
			$sentry_exception: t.exception,
			$sentry_exception_message: l[0]?.value || t.message,
			$sentry_exception_type: l[0]?.type,
			$sentry_tags: t.tags
		};
		return r && a && (f.$sentry_url = (o || "https://sentry.io/organizations/") + r + "/issues/?project=" + a + "&query=" + t.event_id), u && ((n = e.exceptions) == null || n.sendExceptionEvent(f)), t;
	};
}
var ii = class {
	constructor(e, t, n, r, i, a) {
		this.name = ni, this.setupOnce = function(o) {
			o(ri(e, {
				organization: t,
				projectId: n,
				prefix: r,
				severityAllowList: i,
				sendExceptionsToPostHog: a == null || a
			}));
		};
	}
}, ai = class {
	constructor(e) {
		this._onSessionIdChange = (e, t, n) => {
			n && (n.noSessionId || n.activityTimeout || n.sessionPastMaximumLength || n.crossTabAdoption) && (W.info("[PageViewManager] Session rotated, clearing pageview state", {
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
			pathname: l?.location.pathname ?? "",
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
			if (!(B(a) || B(o) || B(s) || B(c) || B(l) || B(u))) {
				a = Math.ceil(a), o = Math.ceil(o), s = Math.ceil(s), c = Math.ceil(c), l = Math.ceil(l), u = Math.ceil(u);
				var d = a > 1 ? Oe(o / a, 0, 1, W) : 1, f = a > 1 ? Oe(s / a, 0, 1, W) : 1, p = c > 1 ? Oe(l / c, 0, 1, W) : 1, m = c > 1 ? Oe(u / c, 0, 1, W) : 1;
				r = K(r, {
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
}, oi = ["flags", "surveys"], si = {
	[ln]: { exposure: "hidden" },
	[pn]: { exposure: "hidden" },
	[mn]: { exposure: "hidden" },
	[yn]: { exposure: "hidden" },
	[gn]: { exposure: "hidden" },
	[vn]: { exposure: "hidden" },
	[ae]: { exposure: "event" },
	[bn]: { exposure: "hidden" },
	[xn]: { exposure: "hidden" },
	[wn]: { exposure: "hidden" },
	[F]: { exposure: "event" },
	[Lt]: { exposure: "hidden" },
	[Rt]: { exposure: "event" },
	[re]: { exposure: "event" },
	[Sn]: { exposure: "event" },
	[Cn]: { exposure: "hidden" },
	[ie]: { exposure: "event" },
	[zt]: { exposure: "hidden" },
	[Tn]: { exposure: "hidden" },
	[En]: { exposure: "hidden" },
	[Gt]: { exposure: "event" },
	[Bt]: {
		exposure: "event",
		shouldSkipFromEventProperties: (e) => H(e)
	},
	[Kt]: { exposure: "event" },
	[qt]: { exposure: "event" },
	[Jt]: { exposure: "event" },
	[Dn]: { exposure: "event" },
	[On]: { exposure: "hidden" },
	[k]: {
		exposure: "hidden",
		storageGroup: "flags"
	},
	[C]: {
		exposure: "hidden",
		storageGroup: "flags"
	},
	[S]: { exposure: "hidden" },
	[w]: {
		exposure: "hidden",
		storageGroup: "flags"
	},
	[P]: {
		exposure: "hidden",
		storageGroup: "flags"
	},
	[D]: {
		exposure: "hidden",
		storageGroup: "flags",
		volatile: !0
	},
	[O]: {
		exposure: "hidden",
		storageGroup: "flags"
	},
	[ee]: { exposure: "hidden" },
	[te]: { exposure: "hidden" },
	[j]: { exposure: "hidden" },
	[A]: { exposure: "hidden" },
	[rn]: {
		exposure: "hidden",
		storageGroup: "surveys"
	},
	[an]: {
		exposure: "hidden",
		storageGroup: "surveys",
		volatile: !0
	},
	[on]: { exposure: "event" },
	[sn]: { exposure: "hidden" },
	[cn]: { exposure: "hidden" },
	[An]: { exposure: "hidden" },
	[jn]: { exposure: "hidden" },
	[Mn]: { exposure: "hidden" },
	[Nn]: { exposure: "event" },
	[Pn]: { exposure: "event" },
	[Fn]: { exposure: "event" },
	[In]: { exposure: "event" },
	[M]: { exposure: "hidden" },
	[N]: { exposure: "hidden" },
	[kn]: { exposure: "event" },
	[T]: { exposure: "hidden" },
	[E]: {
		exposure: "hidden",
		storageGroup: "flags",
		volatile: !0
	},
	[U]: { exposure: "hidden" },
	[Ln]: { exposure: "event" },
	[Rn]: { exposure: "hidden" },
	[zn]: { exposure: "hidden" },
	[Bn]: { exposure: "hidden" },
	[Vn]: { exposure: "hidden" },
	[Hn]: { exposure: "hidden" },
	[Un]: { exposure: "hidden" },
	[Vt]: { exposure: "event" },
	[Ht]: { exposure: "event" },
	[Ut]: { exposure: "event" },
	[Wt]: { exposure: "event" },
	[Kn]: { exposure: "event" },
	[qn]: { exposure: "event" },
	[Jn]: { exposure: "hidden" },
	[Yn]: { exposure: "hidden" },
	[Yt]: { exposure: "hidden" },
	[Xt]: { exposure: "hidden" },
	[Zt]: { exposure: "hidden" },
	[Qt]: { exposure: "hidden" },
	[$t]: { exposure: "hidden" },
	[en]: { exposure: "hidden" },
	[tn]: { exposure: "hidden" },
	[nn]: { exposure: "event" }
}, ci = [
	["$posthog_sr_group_event_trigger_", { exposure: "hidden" }],
	["$posthog_sr_group_url_trigger_", { exposure: "hidden" }],
	["$posthog_sr_group_sampling_", { exposure: "hidden" }]
], X = (e) => {
	var t = si[e];
	if (t) return t;
	for (var n of ci) {
		var r = n[1];
		if (e.indexOf(n[0]) === 0) return r;
	}
};
function li() {
	try {
		return Intl.DateTimeFormat().resolvedOptions().timeZone;
	} catch {
		return;
	}
}
var ui = (e) => {
	var t = (typeof document > "u" ? void 0 : document)?.createElement("a");
	return B(t) ? null : (t.href = e, t);
}, di = "<masked>", fi = [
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
], pi = ["ScCid", "SsCid"], mi = [
	...fi,
	...pi,
	"sscid"
], hi = function(e, t, n) {
	if (!(e && t && t.length && e.includes("?"))) return e;
	var r = e.split(/#(.*)/), i = r[1], a = (r[0] || "").split(/\?(.*)/), o = a[1];
	if (o == null) return e;
	for (var s = new Set(t), c = (e) => !!s.has(e) || (e.includes("%") || e.includes("+")) && s.has(((e) => {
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
	})(e)), l = a[0], u = o.split("&"), d = [], f = 0; u.length > f; f++) {
		for (var p = u[f].split("?"), m = 0; p.length > m && !c(p[m].split("=")[0]);) m++;
		d.push(p.length > m ? p.slice(0, m).concat(p[m].split("=")[0] + "=" + n).join("?") : u[f]);
	}
	var h = l + "?" + d.join("&");
	return i != null && (h += "#" + i), h;
}, gi = (e, t) => {
	try {
		var n;
		return JSON.stringify(e, (e, t) => xe(t) ? (n ??= /* @__PURE__ */ new WeakMap(), n.has(t) || n.set(t, yr(t)), n.get(t)) : typeof t == "bigint" ? t.toString() : t, t);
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
}, _i = function(e, t) {
	for (var n, r = ((e.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&"), i = 0; r.length > i; i++) {
		var a = r[i].split(/=(.*)/);
		if (a[0] === t) {
			n = a;
			break;
		}
	}
	if (!L(n) || 2 > n.length) return "";
	var o = n[1].replace(/\+/g, " ");
	try {
		o = decodeURIComponent(o);
	} catch {
		W.error("Skipping decoding for malformed query param: " + o);
	}
	return o;
}, vi = { sccid: pi }, yi = [
	"utm_source",
	"utm_medium",
	"utm_campaign",
	"utm_content",
	"utm_term",
	"gad_source",
	"mc_cid",
	...fi
], bi = ["li_fat_id"];
function xi(e, t) {
	var n = yi.concat(t || []), r = {};
	return G(n, function(t) {
		var n = _i(e, t);
		!n && de.call(vi, t) && gr(vi[t], function(t) {
			n ||= _i(e, t);
		}), r[t] = n || null;
	}), r;
}
function Si(e) {
	var t = function(e) {
		return e ? e.search("https?://(.*)google.([^/?]*)") === 0 ? "google" : e.search("https?://(.*)bing.com") === 0 ? "bing" : e.search("https?://(.*)yahoo.com") === 0 ? "yahoo" : e.search("https?://(.*)duckduckgo.com") === 0 ? "duckduckgo" : null : null;
	}(e), n = t == "yahoo" ? "p" : "q", r = {};
	if (!H(t)) {
		r.$search_engine = t;
		var i = f ? _i(f.referrer, n) : "";
		i.length && (r.ph_keyword = i);
	}
	return r;
}
function Ci() {
	return navigator.language || navigator.userLanguage;
}
var wi = "$direct";
function Ti() {
	return f?.referrer || wi;
}
function Ei(e, t, n) {
	n === void 0 && (n = !1);
	var r = e ? [...mi, ...t || []] : [], i = (n ? Nt(p?.href) : p?.href)?.substring(0, 1e3);
	return {
		r: Ti().substring(0, 1e3),
		u: i ? hi(i, r, di) : void 0
	};
}
function Di(e, t, n, r) {
	t === void 0 && (t = !1);
	var i = e.r, a = e.u, o = t ? Nt(a) : a, s = o && n ? hi(o, [...mi, ...r || []], di) : o, c = {
		$referrer: i,
		$referring_domain: i == null ? void 0 : i == wi ? wi : ui(i)?.host
	};
	if (s) {
		c.$current_url = s;
		var l = ui(s);
		c.$host = l?.host, c.$pathname = l?.pathname, K(c, xi(s));
	}
	return i && K(c, Si(i)), c;
}
function Oi() {
	try {
		return (/* @__PURE__ */ new Date()).getTimezoneOffset();
	} catch {
		return;
	}
}
var ki = {
	flags: E,
	surveys: an
}, Ai = [
	"cookie",
	"localstorage",
	"localstorage+cookie",
	"sessionstorage",
	"memory"
], ji = (e) => e + "_cookie_identity_change_pending", Mi = (e) => {
	var t = "", n = 0;
	for (var r of e) {
		var i = encodeURIComponent(JSON.stringify(r).slice(1, -1)).length;
		if (n + i > 1e3) break;
		t += r, n += i;
	}
	return t;
}, Z = "main", Ni = [
	k,
	C,
	w,
	P,
	D,
	E,
	O,
	j
], Pi = (e) => Ni.indexOf(e) !== -1, Fi = [gn, vn], Ii = (e) => Fi.indexOf(e) !== -1, Li = (e, t) => {
	try {
		return JSON.stringify(e) === JSON.stringify(t);
	} catch {
		return e === t;
	}
}, Ri = (e) => {
	if (!e) return {};
	var t = JSON.parse(e);
	return z(t) ? t : {};
}, zi = (e) => {
	var t = e[w];
	return z(t) ? i({}, e, { [w]: Object.fromEntries(Object.entries(t).map((e) => {
		var t = e[0], n = e[1];
		if (!z(n) || !("value" in n) || n.metadata?.config_version !== 1) return [t, n];
		var r = i({}, n, { metadata: i({}, n.metadata) });
		for (var a of (delete r.value, [
			"config_version",
			"rule_type",
			"rule_id",
			"variant_key",
			"forced_variant"
		])) delete r.metadata[a];
		return [t, r];
	})) }) : e;
}, Bi = (e, t) => {
	G(e, (n, r) => {
		var i = X(r);
		i && i.exposure !== "event" || {}.hasOwnProperty.call(t, r) || delete e[r];
	});
}, Vi = class {
	constructor(e, t, n, r) {
		if (n === void 0 && (n = !0), r === void 0 && (r = !e.cookieless_mode), this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = /* @__PURE__ */ new Map(), this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = /* @__PURE__ */ new Set(), this._crossTabFeatureFlagHandlers = /* @__PURE__ */ new Set(), this._config = e, this._ownsSplitStorage = n, this.props = {}, this._campaign_params_url = void 0, this._name = ((e) => {
			var t = "";
			return e.token && (t = e.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), e.persistence_name ? "ph_" + e.persistence_name : "ph_" + t + "_posthog";
		})(e), this._disabled = e.disable_persistence || !!t, this._storage = this._buildStorage(e), this._splitStorage = this._resolveSplitStorage(e), this.load(r), this._markLoadedCrossTabFeatureFlagChangesPending(), e.debug && W.info("Persistence loaded", e.persistence, i({}, this.props)), this.update_config(e, e, t), this.save(), l) {
			var a = () => this.flush();
			Sr(l, "beforeunload", a, { capture: !1 }), Sr(l, "pagehide", a, { capture: !1 }), this._onStorage = (e) => {
				if (this._splitStorageEligible && (!e.storageArea || e.storageArea === l?.localStorage) && e.key) {
					if (e.key !== this._name) {
						if (this._splitStorage) {
							var t = oi.find((t) => e.key === this._groupEntryName(t));
							t && this._syncCrossTabFeatureFlagProperties(e.key, t);
						}
					} else this._syncCrossTabFeatureFlagProperties(e.key, Z);
				}
			}, Sr(l, "storage", this._onStorage);
		}
	}
	reconcileFeatureFlagsBeforeMerge() {
		return !(this._disabled || this._cookieSyncSuppressed || this._storageMigrationInProgress) && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
	}
	markCrossTabFeatureFlagChanges(e) {
		Object.entries(e).forEach((e) => {
			var t = e[0], n = e[1], r = this._pendingCrossTabFeatureFlagChanges.get(t);
			if (Pi(t) && !0 !== r) {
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
		this._onStorage && l && (l.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear();
	}
	_syncCrossTabFeatureFlagProperties(e, t, n) {
		if (n === void 0 && (n = !0), this._disabled) return !1;
		var r, i;
		try {
			if (i = J._get(e), H(i)) {
				var a = this._slotWriteState(t);
				return a.storageValue = null, t === Z ? this._mergeMetaIdentifierProperties({}) : a.persisted = !1, !1;
			}
			r = Ri(i);
		} catch {
			return !1;
		}
		t === Z && this._mergeMetaIdentifierProperties(r);
		var o = t === Z ? r : J._parse(this._name);
		if (o && this._hasCrossTabFeatureFlagIdentityMismatch(o)) return !1;
		var s = this._mergeCrossTabFeatureFlagProperties(r, t, n);
		return t === Z && this._splitStorage && !Li(this._partitionProps().main, r) || this._rememberCrossTabStorageFingerprint(r, t, !0, i), s;
	}
	_hasCrossTabFeatureFlagIdentityMismatch(e) {
		var t = this.props[un], n = e[un];
		return !B(t) && !B(n) && t !== n;
	}
	_rememberCrossTabStorageFingerprint(e, t, n, r) {
		var i = this._slotWriteState(t);
		i.storageValue = r, t !== Z && (i.persisted = n);
		try {
			i.fingerprint = this._entryFingerprint(e, t);
		} catch {
			i.fingerprint = void 0;
		}
	}
	_mergeCrossTabFeatureFlagProperties(e, t, n) {
		var r = !1;
		return Ni.forEach((n) => {
			var i = X(n)?.storageGroup;
			if (!(t === Z && this._splitStorage && i || t !== Z && i !== t)) {
				var a = n in e, o = this._mergePendingCrossTabFeatureFlagChanges(n, a ? e[n] : void 0), s = this._pendingCrossTabFeatureFlagChanges.has(n) ? n in this.props : a;
				s === n in this.props && Li(o, this.props[n]) || (s ? this._setProp(n, o, !1) : this._deleteProp(n, !1), r = !0);
			}
		}), r && n && this._crossTabFeatureFlagHandlers.forEach((e) => e()), r;
	}
	_mergeMetaIdentifierProperties(e) {
		var t = this._storesIdentityInCookie && this._config.cookieWinsOnConflict ? [...Lr, ...this._config.cookie_persisted_properties || []] : [];
		Fi.forEach((n) => {
			this._metaIdentifierChangePending.has(n) || t.indexOf(n) !== -1 || (n in e ? Li(e[n], this.props[n]) || this._setProp(n, e[n], !1) : n in this.props && this._deleteProp(n, !1));
		});
	}
	_metaIdentifierCookieSyncEnabled() {
		return this._storesIdentityInCookie && this._splitStorageEligible && !this._config.cookieWinsOnConflict;
	}
	_adoptMetaIdentifiersFromCookie() {
		if (this._metaIdentifierCookieSyncEnabled()) {
			var e;
			try {
				e = q._get(this._name) || void 0;
			} catch {
				return;
			}
			if (e && e !== this._lastSeenMetaIdentifierCookieValue) {
				var t;
				this._lastSeenMetaIdentifierCookieValue = e;
				try {
					t = Br(JSON.parse(e));
				} catch {
					return;
				}
				Fi.forEach((e) => {
					!(e in t) || e in this.props || this._metaIdentifierChangePending.has(e) || this._setProp(e, t[e], !1);
				});
			}
		}
	}
	_rememberMetaIdentifierCookieValue(e) {
		if (this._metaIdentifierCookieSyncEnabled()) try {
			var t = JSON.stringify(Vr(e, this._config.cookie_persisted_properties || [])), n = q._get(this._name) || void 0;
			n === t && (this._lastSeenMetaIdentifierCookieValue = n);
		} catch {}
	}
	_reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
		if (!this._splitStorageEligible) return !1;
		try {
			this._crossTabFeatureFlagIdentityMismatch = !1;
			var e, t = J._get(this._name), n = this._slotWriteState(Z), r = !1, i = !1;
			if (t !== n.storageValue) {
				if (H(t)) V(n.storageValue) && this._mergeMetaIdentifierProperties({}), n.storageValue = null;
				else {
					if (e = Ri(t), this._mergeMetaIdentifierProperties(e), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(e), this._crossTabFeatureFlagIdentityMismatch) return !1;
					i = this._mergeCrossTabFeatureFlagProperties(e, Z, !1), !this._splitStorage || Li(this._partitionProps().main, e) ? this._rememberCrossTabStorageFingerprint(e, Z, !0, t) : n.storageValue = t, r = !0;
				}
			}
			return this._splitStorage && oi.forEach((t) => {
				var n = J._get(this._groupEntryName(t)), a = this._slotWriteState(t), o = e || {}, s = r && Ni.some((e) => X(e)?.storageGroup === t && e in o);
				if (n !== a.storageValue || s) {
					if (H(n)) return a.storageValue = null, a.persisted = !1, void (s && (i = this._mergeCrossTabFeatureFlagProperties(o, t, !1) || i));
					var c = Ri(n);
					i = this._mergeCrossTabFeatureFlagProperties(c, t, !1) || i, this._rememberCrossTabStorageFingerprint(c, t, !0, n);
				}
			}), i;
		} catch {
			return !1;
		}
	}
	_setCrossTabFeatureFlagChangesPending(e, t) {
		this._pendingCrossTabFeatureFlagChanges.set(e, t);
		var n = X(e);
		n != null && n.volatile || (this._slotWriteState((this._splitStorage ? n?.storageGroup : void 0) || Z).fingerprint = void 0, this._markGroupDirty(e));
	}
	_markAllCrossTabFeatureFlagChangesPending() {
		Ni.forEach((e) => this._pendingCrossTabFeatureFlagChanges.set(e, !0));
	}
	_markLoadedCrossTabFeatureFlagChangesPending() {
		if (this._splitStorageEligible) try {
			var e = J._get(this._name), t = Ri(e);
			this._slotWriteState(Z).storageValue = e, Ni.forEach((e) => {
				var n = this._splitStorage ? X(e)?.storageGroup : void 0, r = n ? J._get(this._groupEntryName(n)) : null;
				if (n) {
					var i = this._slotWriteState(n);
					i.storageValue = r, i.persisted = !H(r);
				}
				var a = n && !H(r) ? Ri(r) : t;
				e in this.props ? this._markPendingCrossTabFeatureFlagChanges(e, a[e], this.props[e]) : e in a && this._setCrossTabFeatureFlagChangesPending(e, !0);
			});
		} catch {}
	}
	_mergePendingCrossTabFeatureFlagChanges(e, t) {
		var n = this._pendingCrossTabFeatureFlagChanges.get(e);
		if (!n) return t;
		if (!0 === n) return this.props[e];
		if (e === "$active_feature_flags") {
			var r = new Set(L(t) ? t : []), a = new Set(L(this.props[e]) ? this.props[e] : []);
			return n.forEach((e) => a.has(e) ? r.add(e) : r.delete(e)), Array.from(r);
		}
		var o = z(t) ? i({}, t) : {}, s = z(this.props[e]) ? this.props[e] : {};
		return n.forEach((e) => {
			e in s ? o[e] = s[e] : delete o[e];
		}), o;
	}
	_markPendingCrossTabFeatureFlagChanges(e, t, n) {
		if (Pi(e)) {
			var r = this._pendingCrossTabFeatureFlagChanges.get(e);
			if (!0 !== r) {
				var i = t;
				if (this._splitStorageEligible) try {
					var a = this._splitStorage ? X(e)?.storageGroup : void 0, o = a ? this._groupEntryName(a) : this._name;
					i = Ri(J._get(o))[e];
				} catch {}
				var s = new Set(r || []);
				if (e === "$active_feature_flags") {
					if (!B(t) && !L(t) || !B(i) && !L(i) || !L(n)) return void this._setCrossTabFeatureFlagChangesPending(e, !0);
					var c = new Set(t || []), l = new Set(i || []), u = new Set(n);
					(/* @__PURE__ */ new Set([...c, ...u])).forEach((e) => {
						c.has(e) !== u.has(e) && s.add(e);
					}), s.forEach((e) => {
						l.has(e) === u.has(e) && s.delete(e);
					});
				} else {
					if (!z(n)) return void (Li(i, n) ? this._pendingCrossTabFeatureFlagChanges.delete(e) : this._setCrossTabFeatureFlagChangesPending(e, !0));
					if (!B(t) && !z(t) || B(t) && pe(n) && B(i)) return void this._setCrossTabFeatureFlagChangesPending(e, !0);
					var d = z(t) ? t : {}, f = z(i) ? i : {};
					(/* @__PURE__ */ new Set([...Object.keys(d), ...Object.keys(n)])).forEach((e) => {
						e in d == e in n && Li(d[e], n[e]) || s.add(e);
					}), s.forEach((e) => {
						e in f == e in n && Li(f[e], n[e]) && s.delete(e);
					});
				}
				s.size ? this._setCrossTabFeatureFlagChangesPending(e, s) : this._pendingCrossTabFeatureFlagChanges.delete(e);
			}
		}
	}
	_saveDebounceMs() {
		var e = this._config?.persistence_save_debounce_ms;
		return ge(e) && e > 0 ? e : 0;
	}
	_rememberCurrentCookieProperties(e) {
		if (this._config.cookieWinsOnConflict && this._config.persistence.toLowerCase() === "localstorage+cookie") {
			if (e) try {
				var t = Vr(e, this._config.cookie_persisted_properties || []), n = Ur(t, this._config.cookie_persisted_properties || []), r = JSON.stringify(t) + "|" + JSON.stringify(n), i = q._get(this._name) || void 0;
				i && Gr(this._name, i) === r && (this._lastSeenCookiePropertiesFingerprint = r, this._lastSeenMainCookieValue = i);
			} catch {}
			else try {
				var a = q._get(this._name) || void 0;
				this._lastSeenCookiePropertiesFingerprint = a ? Gr(this._name, a) : void 0, this._lastSeenMainCookieValue = a;
			} catch {}
		}
	}
	syncCookieProperties() {
		return this._syncCookieProperties(this._config);
	}
	_syncCookieProperties(e, t) {
		if (t === void 0 && (t = !1), this._disabled && !t || this._cookieSyncSuppressed || !e.cookieWinsOnConflict || e.persistence.toLowerCase() !== "localstorage+cookie") return !1;
		var n;
		try {
			n = q._get(this._name) || void 0;
		} catch {}
		if (!n || n === this._lastSeenMainCookieValue) return !1;
		var r, i = Gr(this._name, n);
		try {
			r = Br(JSON.parse(n));
		} catch {
			return !1;
		}
		if ((q._get(this._name) || void 0) !== n) return !1;
		this._lastSeenCookiePropertiesFingerprint = i, this._lastSeenMainCookieValue = n;
		var a = Wr(this._name, n), o = [...Lr, ...a.properties], s = {};
		if (Object.keys(r).forEach((e) => {
			var t = r[e];
			(B(t) || H(t) || t === "" || e === "$user_state" && t !== "anonymous" && t !== "identified") && (s[e] = !0, delete r[e]);
		}), pe(r)) return !1;
		var c = "distinct_id" in r || r.$user_state === "anonymous" || r.$user_state === "identified", l = this.props, u = l[un], d = l[U], f = K({}, l);
		[...Lr, ...e.cookie_persisted_properties || []].forEach((e) => {
			if (o.indexOf(e) !== -1 && !(e in r) && !s[e] && (c || e !== "distinct_id" && e !== "$user_state")) {
				var t = f[e];
				(a.isValid || Lr.indexOf(e) === -1 || !1 !== t && t !== 0) && delete f[e];
			}
		}), this.props = K(f, r), Ni.forEach((e) => {
			var t = e in this.props;
			e in l === t && Li(l[e], this.props[e]) || (t ? this._markPendingCrossTabFeatureFlagChanges(e, l[e], this.props[e]) : this._setCrossTabFeatureFlagChangesPending(e, !0));
		}), !c || "$user_state" in r || "$user_state" in this.props || this._setProp(U, Xn);
		var p = this.props[un], m = this.props[U];
		return !c || p === u && m === d || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, Y._set(ji(this._name), !0), this._deleteProp(j), this._deleteProp(C), this._deleteProp(k), this._deleteProp(w), this._deleteProp(P), this._deleteProp(D), this._deleteProp(E), this._deleteProp(T), this._deleteProp(M), m !== "anonymous" || d !== "identified" && r.$user_state !== "anonymous" && (B(u) || p === u) || (Bi(this.props, r), this._deleteProp(A)), m === "identified" ? this.props.$user_id = p : delete this.props.$user_id, this._deleteProp(pn)), !0;
	}
	consumeCookieIdentityChange() {
		var e = ji(this._name), t = this._cookieIdentityChangePending || !!Y._get(e);
		return this._cookieIdentityChangePending = !1, t && Y._remove(e), t;
	}
	_beginCookieSyncSuppression(e) {
		return e === void 0 && (e = !1), !(this._cookieSyncSuppressed || this._disabled && !e || !this._config.cookieWinsOnConflict || this._config.persistence.toLowerCase() !== "localstorage+cookie" || (this._cookieSyncSuppressed = !0, 0));
	}
	_publishSuppressedCookieSnapshot() {
		this._cookieSyncSuppressed && (B(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[Z], this._writeNow(!0));
	}
	_endCookieSyncSuppression(e) {
		if (e === void 0 && (e = !0), this._cookieSyncSuppressed) try {
			e ? this._publishSuppressedCookieSnapshot() : B(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0);
		} finally {
			this._cookieSyncSuppressed = !1;
		}
	}
	isDisabled() {
		return !!this._disabled;
	}
	_buildStorage(e) {
		Ai.indexOf(e.persistence.toLowerCase()) === -1 && (W.critical("Unknown persistence type " + e.persistence + "; falling back to localStorage+cookie"), e.persistence = "localStorage+cookie");
		var t, n = function(e, t, n) {
			e === void 0 && (e = []), t === void 0 && (t = !1), n === void 0 && (n = () => !1);
			var r = [...Lr, ...e];
			return i({}, J, {
				_parse(e) {
					try {
						var i, a = {};
						try {
							i = q._get(e) || void 0, a = i ? Br(JSON.parse(i)) : {};
						} catch {}
						var o, s = JSON.parse(J._get(e) || "{}");
						if (t) {
							var c = Wr(e, i), l = [...Lr, ...c.properties], u = {};
							Object.keys(a).forEach((e) => {
								var t = a[e];
								H(t) || t === "" || e === "$user_state" && t !== "anonymous" && t !== "identified" || (u[e] = t);
							});
							var d = "distinct_id" in u || u.$user_state === "anonymous" || u.$user_state === "identified";
							if (Object.keys(u).length > 0) {
								var f = s[un], p = s.$user_state ?? "anonymous";
								r.forEach((e) => {
									if (l.indexOf(e) !== -1 && !(e in a) && (d || e !== "distinct_id" && e !== "$user_state")) {
										var t = s[e];
										(c.isValid || Lr.indexOf(e) === -1 || !1 !== t && t !== 0) && delete s[e];
									}
								}), !d || "$user_state" in a || "$user_state" in s || (s[U] = Xn), !d || ("distinct_id" in u ? u[un] : s[un]) === f && ("$user_state" in u ? u[U] : s[U]) === p || (Ir.forEach((e) => delete s[e]), u.$user_state === "identified" && "distinct_id" in u ? s.$user_id = u[un] : delete s.$user_id, u.$user_state !== "identified" && (delete s[kn], delete s[A]), delete s.__alias);
							}
							o = K(s, u);
						} else o = K(a, s);
						return n() || J._set(e, o), o;
					} catch {}
					return null;
				},
				_set(n, r, i, a, o, s) {
					var c = J._set(n, r, void 0, void 0, s);
					try {
						var l = Vr(r, e);
						if (Object.keys(l).length) {
							if (t) {
								var u = Rr(n), d = Ur(l, e);
								if (q._set(u, d, i, a, o, s), q._get(u) !== JSON.stringify(d)) {
									q._remove(u, a);
									var f = Vr(r);
									return q._set(n, f, i, a, o, s), c;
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
						l?.localStorage.removeItem(e), q._remove(e, t), q._remove(Rr(e), t);
					} catch (e) {
						J._error(e);
					}
				}
			});
		}(e.cookie_persisted_properties || [], e.cookieWinsOnConflict, () => !!this._disabled), r = !1, a = !1, o = e.persistence.toLowerCase();
		return o === "localstorage" && J._is_supported() ? (t = J, a = !0) : o === "localstorage+cookie" && n._is_supported() ? (t = n, a = !0, r = !0) : o === "sessionstorage" && Y._is_supported() ? t = Y : o === "memory" ? t = qr : o === "cookie" && q._is_supported() ? (t = q, r = !0) : n._is_supported() ? (t = n, a = !0, r = !0) : q._is_supported() ? (t = q, r = !0) : t = qr, this._splitStorageEligible = a, this._storesIdentityInCookie = r, t;
	}
	_groupEntryName(e) {
		return this._name + "__" + e;
	}
	_resolveSplitStorage(e) {
		return this._splitStorageEligible && !!e.split_storage;
	}
	_isCookieOnly() {
		return this._storage === q;
	}
	properties() {
		var e = {};
		return G(this.props, (t, n) => {
			var r = X(n);
			if (!r || r.exposure === "event") {
				if (r != null && r.shouldSkipFromEventProperties != null && r.shouldSkipFromEventProperties(t)) return;
				e[n] = t;
			}
		}), e;
	}
	load(e) {
		if (e === void 0 && (e = !1), !this._disabled || e) {
			var t = this._config.cookieWinsOnConflict && this._config.persistence.toLowerCase() === "localstorage+cookie", n = t ? J._parse(this._name) : null, r = {};
			if (t) try {
				G(r = Br(q._parse(this._name)), (e, t) => {
					(B(e) || H(e) || e === "") && delete r[t];
				});
			} catch {}
			var i = this._storage._parse(this._name);
			if (i && (this.props = K({}, i)), this._splitStorage && this._loadGroupEntries(), t && i) {
				var a = n?.[un], o = n?.$user_state ?? "anonymous", s = i[un], c = i.$user_state ?? "anonymous", l = Y._parse(this._name), u = !B(a) || !B(n?.$user_state) || !!l && !pe(l);
				if (s !== a || c !== o) {
					u && (this._cookieIdentityChangePending = !0, this._disabled || Y._set(ji(this._name), !0));
					var d = K({}, this.props);
					Ir.forEach((e) => delete d[e]), u && c === "anonymous" && (o === "identified" || r.$user_state === "anonymous" || !B(a) && s !== a) && (Bi(d, r), delete d[A]), this.props = d;
					var f = /* @__PURE__ */ new Set();
					Ir.forEach((e) => {
						var t = X(e)?.storageGroup;
						t && f.add(t);
					}), f.forEach((e) => {
						if (!this._disabled) {
							var t = {};
							G(this.props, (n, r) => {
								X(r)?.storageGroup === e && (t[r] = n);
							});
							var n = zi(t);
							pe(t) ? (J._remove(this._groupEntryName(e)), this._slotState[e] = {}) : J._set(this._groupEntryName(e), n) && (this._slotState[e] = {
								persisted: !0,
								fingerprint: this._entryFingerprint(n, e)
							});
						}
					});
				}
			}
			Y._get(ji(this._name)) && (this._cookieIdentityChangePending = !0);
		}
	}
	_loadGroupEntries() {
		for (var e of oi) {
			var t = J._parse(this._groupEntryName(e));
			if (t && !pe(t)) {
				var n = this._slotWriteState(e);
				n.persisted = !0, this._mainCarriesGroupKey(e) || (n.fingerprint = this._entryFingerprint(t, e)), this._groupEntryIsStale(e, t) || K(this.props, t);
			}
		}
	}
	_mainCarriesGroupKey(e) {
		return Object.keys(this.props).some((t) => X(t)?.storageGroup === e);
	}
	_groupEntryIsStale(e, t) {
		var n = ki[e];
		if (!n) return !1;
		var r = t[n], i = this.props[n];
		return ge(r) && ge(i) && i > r;
	}
	refreshKey(e) {
		this._refreshKeys([e]);
	}
	_refreshKeys(e) {
		if (!this._disabled) {
			var t, n = !1, r = () => (n ||= (t = this._storage._parse(this._name), !0), t);
			e.forEach((e) => {
				if (!this._metaIdentifierChangePending.has(e)) {
					var t = this._splitStorage ? X(e)?.storageGroup : void 0, n = t ? J._parse(this._groupEntryName(t)) : r();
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
		this._disabled || (this._usesMetaIdentifierSnapshotRefresh() ? this._refreshMetaIdentifiersIfStorageChanged() : this._refreshKeys(Fi));
	}
	_refreshMetaIdentifiersIfStorageChanged() {
		var e = this._storageSnapshot();
		(B(e) || e !== this._metaIdentifierStorageSnapshot) && (this._refreshKeys(Fi), this._rememberMetaIdentifierStorageSnapshot(e));
	}
	_rememberMetaIdentifierStorageSnapshot(e) {
		e === void 0 && (e = this._storageSnapshot()), this._metaIdentifierStorageSnapshot = this._metaIdentifierChangePending.size === 0 ? e : void 0;
	}
	refreshMetaIdentifiersBeforeCapture() {
		this._disabled || this._cookieSyncSuppressed || (this._usesMetaIdentifierSnapshotRefresh() || this._adoptMetaIdentifiersFromCookie(), this._refreshMetaIdentifiersIfStorageChanged());
	}
	_usesMetaIdentifierSnapshotRefresh() {
		return this._storage === q || this._storage === Y || this._storage === qr;
	}
	_storageSnapshot() {
		var e = this._storage._get(this._name);
		return V(e) ? e : void 0;
	}
	save() {
		if (!this._disabled) {
			var e = this._saveDebounceMs();
			e > 0 ? B(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout(() => {
				this._pendingSaveTimer = void 0, this._writeNow();
			}, e)) : this._writeNow();
		}
	}
	flush() {
		B(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow());
	}
	_writeNow(e) {
		if (e === void 0 && (e = !1), !(this._disabled || this._cookieSyncSuppressed && !e)) {
			e || (this.syncCookieProperties(), this._usesMetaIdentifierSnapshotRefresh() && this.refreshMetaIdentifiers());
			var t = !e && !this._storageMigrationInProgress;
			t || (this._crossTabFeatureFlagIdentityMismatch = !1);
			var n = !!t && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
			if (this._crossTabFeatureFlagIdentityMismatch) this._config.debug && W.warn("skipping persistence write because storage belongs to a different distinct ID");
			else {
				if (e || this._adoptMetaIdentifiersFromCookie(), this._splitStorage) return this._writeNowSplit(), void (n && this._crossTabFeatureFlagHandlers.forEach((e) => e()));
				var r = this._writeEntry(this._storage, this._name, this.props, Z);
				r === "written" && (this._rememberCurrentCookieProperties(this.props), this._rememberMetaIdentifierCookieValue(this.props)), r !== "failed" && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), r === "written" && this._rememberMetaIdentifierStorageSnapshot(), n && this._crossTabFeatureFlagHandlers.forEach((e) => e());
			}
		}
	}
	_writeNowSplit() {
		var e = this, t = this._partitionProps(), n = t.main, r = t.groups, i = this._writeEntry(this._storage, this._name, n, Z);
		i === "written" && (this._rememberCurrentCookieProperties(n), this._rememberMetaIdentifierCookieValue(n)), i !== "failed" && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), Ni.forEach((e) => {
			var t;
			(t = X(e)) != null && t.storageGroup || this._pendingCrossTabFeatureFlagChanges.delete(e);
		})), i === "written" && this._rememberMetaIdentifierStorageSnapshot();
		var a = function(t) {
			var n, i = r[t];
			if (pe(i) && ((n = e._slotState[t]) == null || !n.persisted)) return Ni.forEach((n) => {
				X(n)?.storageGroup === t && e._pendingCrossTabFeatureFlagChanges.delete(n);
			}), 1;
			var a = e._writeEntry(J, e._groupEntryName(t), i, t);
			a !== "failed" && Ni.forEach((n) => {
				var r = X(n);
				r?.storageGroup !== t || a !== "written" && r.volatile || e._pendingCrossTabFeatureFlagChanges.delete(n);
			});
		};
		for (var o of oi) if (a(o)) continue;
	}
	_partitionProps() {
		var e = {}, t = {
			flags: {},
			surveys: {}
		};
		return G(this.props, (n, r) => {
			var i = X(r)?.storageGroup;
			i ? t[i][r] = n : e[r] = n;
		}), {
			main: e,
			groups: t
		};
	}
	_entryFingerprint(e, t) {
		if (t === Z) return JSON.stringify(e) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
		var n = {};
		return G(e, (e, t) => {
			var r;
			n[t] = (r = X(t)) != null && r.volatile ? "__volatile__" : e;
		}), JSON.stringify(n);
	}
	_writeEntry(e, t, n, r) {
		var i = this._slotWriteState(r);
		if (r !== Z && !i.dirty && !B(i.fingerprint)) return "skipped";
		var a, o = n;
		try {
			if (o = zi(n), (a = this._entryFingerprint(o, r)) === i.fingerprint) return i.dirty = !1, "skipped";
		} catch {
			a = void 0;
		}
		return e._set(t, o, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (i.dirty = !1, r !== Z && (i.persisted = !0), B(a) || (i.fingerprint = a), this._splitStorageEligible && (i.storageValue = J._get(t)), "written") : (this._config.debug && W.warn("failed to persist storage entry \"" + t + "\"; will retry on next save"), "failed");
	}
	remove(e) {
		var t = (e === void 0 ? {} : e).keepGroupEntries, n = t !== void 0 && t;
		if (this._markAllCrossTabFeatureFlagChangesPending(), B(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this._storage._remove(this._name, !1), this._storage._remove(this._name, !0), !n && this._ownsSplitStorage) for (var r of oi) J._remove(this._groupEntryName(r));
		n ? delete this._slotState[Z] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._lastSeenMetaIdentifierCookieValue = void 0;
	}
	clear() {
		this.remove(), this.props = {}, this._campaign_params_url = void 0;
	}
	register_once(e, t, n) {
		if (z(e)) {
			this.syncCookieProperties(), B(t) && (t = "None"), this._expire_days = B(n) ? this._default_expiry : n;
			var r = !1;
			if (G(e, (e, n) => {
				this.props.hasOwnProperty(n) && this.props[n] !== t || (this._setProp(n, e), r = !0);
			}), r) return this.save(), !0;
		}
		return !1;
	}
	register(e, t) {
		if (z(e)) {
			this.syncCookieProperties(), this._expire_days = B(t) ? this._default_expiry : t;
			var n = !1;
			if (G(e, (t, r) => {
				e.hasOwnProperty(r) && (this.props[r] !== t || z(t) || L(t)) && (this._setProp(r, t), n = !0);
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
		var e = f?.URL;
		if (e !== this._campaign_params_url) {
			var t = function(e, t, n) {
				if (!f) return {};
				var r, i = t ? [...mi, ...n || []] : [], a = xi(hi(f.URL, i, di), e);
				return K((r = {}, G(bi, function(e) {
					var t = Tr(e);
					r[e] = t || null;
				}), r), a);
			}(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties), n = !pe(vr(t));
			return n && this.register(t), this._campaign_params_url = e, n ? t : void 0;
		}
	}
	update_search_keyword() {
		var e;
		this.register((e = f?.referrer) ? Si(e) : {});
	}
	update_referrer_info() {
		this.register_once({
			$referrer: Ti(),
			$referring_domain: f != null && f.referrer && ui(f.referrer)?.host || wi
		}, void 0);
	}
	set_initial_person_info() {
		if (!this.props.$initial_campaign_params && !this.props.$initial_referrer_info) {
			var e = Ei(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
			this.register_once({ [Hn]: this._storesIdentityInCookie ? {
				r: Mi(e.r),
				u: e.u ? Mi(e.u) : void 0
			} : e }, void 0);
		}
	}
	get_initial_props() {
		var e = {};
		G([Vn, Bn], (t) => {
			var n = this.props[t];
			n && G(n, function(t, n) {
				e["$initial_" + le(n)] = t;
			});
		});
		var t = this.props[Hn];
		return t && K(e, function(e, t, n, r) {
			t === void 0 && (t = !1);
			var i = Di(e, t, n, r), a = {};
			return G(i, function(e, t) {
				a["$initial_" + le(t)] = e;
			}), a;
		}(t, this._config.disable_capture_url_hashes, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties)), e;
	}
	safe_merge(e) {
		return G(this.props, function(t, n) {
			n in e || (e[n] = t);
		}), e;
	}
	update_config(e, t, n) {
		var r = e.persistence !== t.persistence, a = !((e, t) => {
			if (e.length !== t.length) return !1;
			var n = [...e].sort(), r = [...t].sort();
			return n.every((e, t) => e === r[t]);
		})(e.cookie_persisted_properties || [], t.cookie_persisted_properties || []), o = r || a, s = e.cookieWinsOnConflict !== t.cookieWinsOnConflict, c = e.disable_persistence || !!n, l = !!this._disabled && !c;
		c || this._syncCookieProperties(t, l), this._config = e, !c && (r || a || s) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._lastSeenMetaIdentifierCookieValue = void 0, this._syncCookieProperties(i({}, e, { cookie_persisted_properties: t.cookie_persisted_properties }), l));
		var u = o || s ? this._buildStorage(e) : this._storage;
		this._truncateExistingPersonInfoForCookie();
		var d = this._resolveSplitStorage(e), f = o || d !== this._splitStorage, p = !c && (f || e.cross_subdomain_cookie !== this._cross_subdomain || e.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(l);
		this._storageMigrationInProgress = f;
		try {
			if (this._default_expiry = this._expire_days = e.cookie_expiration, this.set_disabled(c), this.set_cross_subdomain(e.cross_subdomain_cookie), this.set_secure(e.secure_cookie), f) {
				var m = this.props;
				this.clear(), this._storage = u, this._splitStorage = d, this.props = m, this.save();
			} else s && (this._storage = u, c || (delete this._slotState[Z], this._writeNow()));
		} finally {
			this._storageMigrationInProgress = !1, p && this._endCookieSyncSuppression();
		}
	}
	_truncateExistingPersonInfoForCookie() {
		var e = this.props[Hn];
		if (this._storesIdentityInCookie && z(e) && typeof e.r == "string") {
			var t = Mi(e.r), n = typeof e.u == "string" ? Mi(e.u) : e.u;
			t === e.r && n === e.u || this._setProp(Hn, i({}, e, {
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
		n[e] = t, this._setProp(yn, n), this.save();
	}
	remove_event_timer(e) {
		var t = this.props.__timers || {}, n = t[e];
		return B(n) || (delete t[e], this._setProp(yn, t), this.save()), n;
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
		this.props[e] = t, n && (e !== "distinct_id" && e !== "$user_state" || i === t || (this._localIdentityChangePending = !0), Ii(e) && !Li(i, t) && this._metaIdentifierChangePending.add(e), this._markPendingCrossTabFeatureFlagChanges(e, i, t), (r = X(e)) != null && r.volatile || this._markGroupDirty(e));
	}
	_deleteProp(e, t) {
		t === void 0 && (t = !0), delete this.props[e], t && (Pi(e) && this._setCrossTabFeatureFlagChangesPending(e, !0), Ii(e) && this._metaIdentifierChangePending.add(e), this._markGroupDirty(e));
	}
	_markGroupDirty(e) {
		var t = X(e)?.storageGroup;
		t && (this._slotWriteState(t).dirty = !0);
	}
	_slotWriteState(e) {
		return this._slotState[e] || (this._slotState[e] = {});
	}
}, Hi = {
	GZipJS: "gzip-js",
	Base64: "base64"
}, Ui = {
	SHOWN: "survey shown",
	DISMISSED: "survey dismissed",
	SENT: "survey sent",
	ABANDONED: "survey abandoned"
}, Wi = {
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
}, Gi = {
	Popover: "popover",
	Inline: "inline"
};
function Ki(e) {
	var t = !0;
	return { dispose() {
		if (t) {
			t = !1;
			var n = e();
			n && R(n.then) && n.then(void 0, () => {});
		}
	} };
}
var qi = {
	SHOWN: "product tour shown",
	DISMISSED: "product tour dismissed",
	COMPLETED: "product tour completed",
	STEP_SHOWN: "product tour step shown",
	STEP_COMPLETED: "product tour step completed",
	BUTTON_CLICKED: "product tour button clicked",
	STEP_SELECTOR_FAILED: "product tour step selector failed",
	BANNER_CONTAINER_SELECTOR_FAILED: "product tour banner container selector failed",
	BANNER_ACTION_CLICKED: "product tour banner action clicked"
}, Ji = {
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
}, Yi = hr("[RateLimiter]"), Xi = class {
	constructor(e) {
		this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = (e) => {
			var t = e.text;
			if (t && t.length) try {
				(JSON.parse(t).quota_limited || []).forEach((e) => {
					Yi.info((e || "events") + " is quota limited."), this.serverLimits[e] = (/* @__PURE__ */ new Date()).getTime() + 6e4;
				});
			} catch (e) {
				Yi.warn("could not rate limit - continuing. Error: \"" + e?.message + "\"", { text: t });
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
	clientRateLimitContext(e) {
		var t;
		e === void 0 && (e = !1);
		var n = this._refilledBucket(), r = 1 > n.tokens;
		if (r || e || (n.tokens = Math.max(0, n.tokens - 1)), r && !e) {
			var i = (ge(n.dropped) ? n.dropped : 0) + 1;
			n.dropped = i, !this.lastEventRateLimited && this._captureWarning(i) && (n.dropped = 0);
		}
		return this.lastEventRateLimited = r, (t = this.instance.persistence) == null || t.set_property(zn, n), {
			isRateLimited: r,
			remainingTokens: n.tokens
		};
	}
	_refilledBucket() {
		var e = this.captureEventsBurstLimit, t = this.captureEventsPerSecond, n = (/* @__PURE__ */ new Date()).getTime(), r = this.instance.persistence?.get_property(zn), a = r ? i({}, r) : {
			tokens: e,
			last: n
		};
		return a.tokens += Math.max(0, n - a.last) / 1e3 * t, a.last = Math.max(a.last, n), a.tokens > e && (a.tokens = e), a;
	}
	_isPropertyAllowed(e) {
		var t = this.instance.config.property_denylist;
		return !L(t) || !t.includes(e);
	}
	_triggeringPage() {
		if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && p != null && p.pathname) return "" + (p.origin ?? "") + p.pathname;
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
}, Zi = hr("[RemoteConfig]"), Qi = class {
	constructor(e) {
		this._instance = e;
	}
	get remoteConfig() {
		var e;
		return (e = b._POSTHOG_REMOTE_CONFIG) == null || (e = e[this._instance.config.token]) == null ? void 0 : e.config;
	}
	_loadRemoteConfigJs(e) {
		var t = x(this._instance);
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
			if (this.remoteConfig) return Zi.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
			if (this._instance._shouldDisableFlags()) return void Zi.warn("Remote config is disabled. Falling back to local config.");
			if (!this._instance.config.opt_in_site_apps) return void this._loadRemoteConfigJSON((e) => {
				this._onRemoteConfig(e.json, e);
			});
			this._loadRemoteConfigJs((e) => {
				if (!e) return Zi.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((e) => {
					this._onRemoteConfig(e.json, e);
				});
				this._onRemoteConfig(e);
			});
		} catch (e) {
			Zi.error("Error loading remote config", e), this._onRemoteConfig();
		}
	}
	_onRemoteConfig(e, t) {
		!e && t && (t.statusCode === 0 ? t.error || Zi.warn("Failed to fetch remote config from PostHog.") : Zi.error("Failed to fetch remote config from PostHog."));
		try {
			this._instance._onRemoteConfig(e ? {
				ok: !0,
				config: e
			} : { ok: !1 });
		} catch (e) {
			Zi.error("Error applying remote config", e);
		}
		if (!1 !== e?.hasFeatureFlags && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
			var n;
			(n = this._instance.featureFlags) == null || n.ensureFlagsLoaded();
		} catch (e) {
			Zi.error("Error loading feature flags", e);
		}
	}
}, $i = Uint8Array, Q = Uint16Array, ea = Uint32Array, ta = new $i([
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
]), na = new $i([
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
]), ra = new $i([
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
]), ia = function(e, t) {
	for (var n = new Q(31), r = 0; 31 > r; ++r) n[r] = t += 1 << e[r - 1];
	var i = new ea(n[30]);
	for (r = 1; 30 > r; ++r) for (var a = n[r]; n[r + 1] > a; ++a) i[a] = a - n[r] << 5 | r;
	return [n, i];
}, aa = ia(ta, 2), oa = aa[1];
aa[0][28] = 258, oa[258] = 28;
for (var sa = ia(na, 0)[1], ca = new Q(32768), $ = 0; 32768 > $; ++$) {
	var la = (43690 & $) >>> 1 | (21845 & $) << 1;
	ca[$] = ((65280 & (la = (61680 & (la = (52428 & la) >>> 2 | (13107 & la) << 2)) >>> 4 | (3855 & la) << 4)) >>> 8 | (255 & la) << 8) >>> 1;
}
var ua = function(e, t, n) {
	for (var r = e.length, i = 0, a = new Q(t); r > i; ++i) ++a[e[i] - 1];
	var o, s = new Q(t);
	for (i = 0; t > i; ++i) s[i] = s[i - 1] + a[i - 1] << 1;
	if (n) {
		o = new Q(1 << t);
		var c = 15 - t;
		for (i = 0; r > i; ++i) if (e[i]) for (var l = i << 4 | e[i], u = t - e[i], d = s[e[i] - 1]++ << u, f = d | (1 << u) - 1; f >= d; ++d) o[ca[d] >>> c] = l;
	} else for (o = new Q(r), i = 0; r > i; ++i) o[i] = ca[s[e[i] - 1]++] >>> 15 - e[i];
	return o;
}, da = new $i(288);
for ($ = 0; 144 > $; ++$) da[$] = 8;
for ($ = 144; 256 > $; ++$) da[$] = 9;
for ($ = 256; 280 > $; ++$) da[$] = 7;
for ($ = 280; 288 > $; ++$) da[$] = 8;
var fa = new $i(32);
for ($ = 0; 32 > $; ++$) fa[$] = 5;
var pa = ua(da, 9, 0), ma = ua(fa, 5, 0), ha = function(e) {
	return (e / 8 | 0) + (7 & e && 1);
}, ga = function(e, t, n) {
	(t == null || 0 > t) && (t = 0), (n == null || n > e.length) && (n = e.length);
	var r = new (e instanceof Q ? Q : e instanceof ea ? ea : $i)(n - t);
	return r.set(e.subarray(t, n)), r;
}, _a = function(e, t, n) {
	var r = t / 8 | 0;
	e[r] |= n <<= 7 & t, e[r + 1] |= n >>> 8;
}, va = function(e, t, n) {
	var r = t / 8 | 0;
	e[r] |= n <<= 7 & t, e[r + 1] |= n >>> 8, e[r + 2] |= n >>> 16;
}, ya = function(e, t) {
	for (var n = [], r = 0; e.length > r; ++r) e[r] && n.push({
		s: r,
		f: e[r]
	});
	var i = n.length, a = n.slice();
	if (!i) return [new $i(0), 0];
	if (i == 1) {
		var o = new $i(n[0].s + 1);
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
	var p = new Q(f + 1), m = ba(n[u - 1], p, 0);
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
	return [new $i(p), m];
}, ba = function(e, t, n) {
	return e.s == -1 ? Math.max(ba(e.l, t, n + 1), ba(e.r, t, n + 1)) : t[e.s] = n;
}, xa = function(e) {
	for (var t = e.length; t && !e[--t];);
	for (var n = new Q(++t), r = 0, i = e[0], a = 1, o = function(e) {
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
}, Sa = function(e, t) {
	for (var n = 0, r = 0; t.length > r; ++r) n += e[r] * t[r];
	return n;
}, Ca = function(e, t, n) {
	var r = n.length, i = ha(t + 2);
	e[i] = 255 & r, e[i + 1] = r >>> 8, e[i + 2] = 255 ^ e[i], e[i + 3] = 255 ^ e[i + 1];
	for (var a = 0; r > a; ++a) e[i + a + 4] = n[a];
	return 8 * (i + 4 + r);
}, wa = function(e, t, n, r, i, a, o, s, c, l, u) {
	_a(t, u++, n), ++i[256];
	for (var d = ya(i, 15), f = d[0], p = d[1], m = ya(a, 15), h = m[0], g = m[1], _ = xa(f), v = _[0], y = _[1], b = xa(h), x = b[0], S = b[1], C = new Q(19), w = 0; v.length > w; ++w) C[31 & v[w]]++;
	for (w = 0; x.length > w; ++w) C[31 & x[w]]++;
	for (var T = ya(C, 7), E = T[0], D = T[1], O = 19; O > 4 && !E[ra[O - 1]]; --O);
	var k, A, j, M, N = l + 5 << 3, P = Sa(i, da) + Sa(a, fa) + o, ee = Sa(i, f) + Sa(a, h) + o + 14 + 3 * O + Sa(C, E) + (2 * C[16] + 3 * C[17] + 7 * C[18]);
	if (P >= N && ee >= N) return Ca(t, u, e.subarray(c, c + l));
	if (_a(t, u, 1 + (P > ee)), u += 2, P > ee) {
		k = ua(f, p, 0), A = f, j = ua(h, g, 0), M = h;
		var te = ua(E, D, 0);
		for (_a(t, u, y - 257), _a(t, u + 5, S - 1), _a(t, u + 10, O - 4), u += 14, w = 0; O > w; ++w) _a(t, u + 3 * w, E[ra[w]]);
		u += 3 * O;
		for (var ne = [v, x], re = 0; 2 > re; ++re) {
			var ie = ne[re];
			for (w = 0; ie.length > w; ++w) _a(t, u, te[ae = 31 & ie[w]]), u += E[ae], ae > 15 && (_a(t, u, ie[w] >>> 5 & 127), u += ie[w] >>> 12);
		}
	} else k = pa, A = da, j = ma, M = fa;
	for (w = 0; s > w; ++w) if (r[w] > 255) {
		var ae;
		va(t, u, k[257 + (ae = r[w] >>> 18 & 31)]), u += A[ae + 257], ae > 7 && (_a(t, u, r[w] >>> 23 & 31), u += ta[ae]);
		var F = 31 & r[w];
		va(t, u, j[F]), u += M[F], F > 3 && (va(t, u, r[w] >>> 5 & 8191), u += na[F]);
	} else va(t, u, k[r[w]]), u += A[r[w]];
	return va(t, u, k[256]), u + A[256];
}, Ta = new ea([
	65540,
	131080,
	131088,
	131104,
	262176,
	1048704,
	1048832,
	2114560,
	2117632
]), Ea = new $i(0), Da = function() {
	for (var e = new ea(256), t = 0; 256 > t; ++t) {
		for (var n = t, r = 9; --r;) n = (1 & n && 0xedb88320) ^ n >>> 1;
		e[t] = n;
	}
	return e;
}(), Oa = function(e, t, n) {
	for (; n; ++t) e[t] = n, n >>>= 8;
};
function ka(e, t) {
	t === void 0 && (t = {});
	var n = function() {
		var e = 0xffffffff;
		return {
			p(t) {
				for (var n = e, r = 0; t.length > r; ++r) n = Da[255 & n ^ t[r]] ^ n >>> 8;
				e = n;
			},
			d() {
				return 0xffffffff ^ e;
			}
		};
	}(), r = e.length;
	n.p(e);
	var i, a, o, s, c, l, u = (s = 10 + ((i = t).filename && i.filename.length + 1 || 0), c = 8, function(e, t, n, r, i, a) {
		var o = e.length, s = new $i(r + o + 5 * (1 + Math.floor(o / 7e3)) + i), c = s.subarray(r, s.length - i), l = 0;
		if (!t || 8 > o) for (var u = 0; o >= u; u += 65535) {
			var d = u + 65535;
			o > d ? l = Ca(c, l, e.subarray(u, d)) : (c[u] = a, l = Ca(c, l, e.subarray(u, o)));
		}
		else {
			for (var f = Ta[t - 1], p = f >>> 13, m = 8191 & f, h = (1 << n) - 1, g = new Q(32768), _ = new Q(h + 1), v = Math.ceil(n / 3), y = 2 * v, b = function(t) {
				return (e[t] ^ e[t + 1] << v ^ e[t + 2] << y) & h;
			}, x = new ea(25e3), S = new Q(288), C = new Q(32), w = 0, T = 0, E = (u = 0, 0), D = 0, O = 0; o > u; ++u) {
				var k = b(u), A = 32767 & u, j = _[k];
				if (g[A] = j, _[k] = A, u >= D) {
					var M = o - u;
					if ((w > 7e3 || E > 24576) && M > 423) {
						l = wa(e, c, 0, x, S, C, T, E, O, u - O, l), E = w = T = 0, O = u;
						for (var N = 0; 286 > N; ++N) S[N] = 0;
						for (N = 0; 30 > N; ++N) C[N] = 0;
					}
					var P = 2, ee = 0, te = m, ne = A - j & 32767;
					if (M > 2 && k == b(u - ne)) for (var re = Math.min(p, M) - 1, ie = Math.min(32767, u), ae = Math.min(258, M); ie >= ne && --te && A != j;) {
						if (e[u + P] == e[u + P - ne]) {
							for (var F = 0; ae > F && e[u + F] == e[u + F - ne]; ++F);
							if (F > P) {
								if (P = F, ee = ne, F > re) break;
								var oe = Math.min(ne, F - 2), se = 0;
								for (N = 0; oe > N; ++N) {
									var ce = u - ne + N + 32768 & 32767, I = ce - g[ce] + 32768 & 32767;
									I > se && (se = I, j = ce);
								}
							}
						}
						ne += (A = j) - (j = g[A]) + 32768 & 32767;
					}
					if (ee) {
						x[E++] = 268435456 | oa[P] << 18 | sa[ee];
						var le = 31 & oa[P], ue = 31 & sa[ee];
						T += ta[le] + na[ue], ++S[257 + le], ++C[ue], D = u + P, ++w;
					} else x[E++] = e[u], ++S[e[u]];
				}
			}
			l = wa(e, c, a, x, S, C, T, E, O, u - O, l), a || (l = Ca(c, l, Ea));
		}
		return ga(s, 0, r + ha(l) + i);
	}(a = e, (o = t).level == null ? 6 : o.level, o.mem == null ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(a.length)))) : 12 + o.mem, s, c, !l)), d = u.length;
	return function(e, t) {
		var n = t.filename;
		if (e[0] = 31, e[1] = 139, e[2] = 8, e[8] = 2 > t.level ? 4 : t.level == 9 ? 2 : 0, e[9] = 3, t.mtime != 0 && Oa(e, 4, Math.floor(new Date(t.mtime || Date.now()) / 1e3)), n) {
			e[3] = 8;
			for (var r = 0; n.length >= r; ++r) e[r + 10] = n.charCodeAt(r);
		}
	}(u, t), Oa(u, d - 8, n.d()), Oa(u, d - 4, r), u;
}
var Aa = !!h || !!m, ja = /* @__PURE__ */ new WeakMap(), Ma = "text/plain", Na = 0, Pa = !1, Fa = (e, t) => {
	var n = e.split("#"), r = n[1], i = n[0].split("?"), a = i[0], o = i[1];
	if (!o) return e;
	var s = o.split("&").filter((e) => e.split("=")[0] !== t).join("&");
	return a + (s ? "?" + s : "") + (r ? "#" + r : "");
}, Ia = function(e, t, n) {
	n === void 0 && (n = !0);
	var r = e.indexOf("#"), a = r === -1 ? "" : e.slice(r), o = r === -1 ? e : e.slice(0, r), s = o.indexOf("?"), c = s === -1 ? o : o.slice(0, s), l = s === -1 ? "" : o.slice(s + 1), u = i({}, t), d = l.split("&").filter((e) => e !== "").map((e) => {
		var t = e.indexOf("="), r = t === -1 ? e : e.slice(0, t), i = n ? u[r] : void 0;
		return delete u[r], he(i) ? e : r + "=" + i;
	}), f = function(e, t) {
		var n, r;
		t === void 0 && (t = "&");
		var i = [];
		return G(e, function(e, t) {
			B(e) || B(t) || t === "undefined" || (n = encodeURIComponent(((e) => e instanceof File)(e) ? e.name : e.toString()), r = encodeURIComponent(t), i[i.length] = r + "=" + n);
		}), i.join(t);
	}(u);
	return f && d.push(f), "" + (d.length > 0 ? c + "?" + d.join("&") : c) + a;
}, La = (e) => {
	if (e._encodedBody) return e._encodedBody;
	var t = e.data, n = e.compression;
	if (t) {
		if (n === Hi.GZipJS) {
			var r = ka(function(e) {
				var t = e.length;
				if (typeof TextEncoder < "u") return new TextEncoder().encode(e);
				for (var n = new $i(e.length + (e.length >>> 1)), r = 0, i = function(e) {
					n[r++] = e;
				}, a = 0; t > a; ++a) {
					if (r + 5 > n.length) {
						var o = new $i(r + 8 + (t - a << 1));
						o.set(n), n = o;
					}
					var s = e.charCodeAt(a);
					128 > s ? i(s) : 2048 > s ? (i(192 | s >>> 6), i(128 | 63 & s)) : s > 55295 && 57344 > s ? (i(240 | (s = 65536 + (0xffc00 & s) | 1023 & e.charCodeAt(++a)) >>> 18), i(128 | s >>> 12 & 63), i(128 | s >>> 6 & 63), i(128 | 63 & s)) : (i(224 | s >>> 12), i(128 | s >>> 6 & 63), i(128 | 63 & s));
				}
				return ga(n, 0, r);
			}(gi(t)), { mtime: 0 });
			return {
				contentType: Ma,
				body: r.buffer.slice(r.byteOffset, r.byteOffset + r.byteLength),
				estimatedSize: r.byteLength
			};
		}
		if (n === Hi.Base64) {
			var i = function(e) {
				return e && btoa(encodeURIComponent(e).replace(/%([0-9A-F]{2})/g, (e, t) => String.fromCharCode(parseInt(t, 16))));
			}(gi(t)), a = e.transport === "sendBeacon", o = a ? i : ((e) => "data=" + encodeURIComponent(typeof e == "string" ? e : gi(e)))(i);
			return {
				contentType: a ? Ma : "application/x-www-form-urlencoded",
				body: o,
				estimatedSize: new Blob([o]).size
			};
		}
		var s = gi(t);
		return {
			contentType: "application/json",
			body: s,
			estimatedSize: new Blob([s]).size
		};
	}
}, Ra = (e) => {
	var t, n, r = () => e.transport === "sendBeacon" ? {
		url: Ia(e.url, { compression: Hi.Base64 }),
		encodedBody: La(i({}, e, {
			compression: Hi.Base64,
			_encodedBody: void 0
		}))
	} : {
		url: Fa(e.url, "compression"),
		encodedBody: La(i({}, e, {
			compression: void 0,
			_encodedBody: void 0
		}))
	};
	try {
		t = La(e);
	} catch (t) {
		if (sr(e.compression, _i(e.url, "compression"))) return W.error("Failed to gzip request body, sending uncompressed payload", t), r();
		throw t;
	}
	return t && sr(e.compression, _i(e.url, "compression")) && !((n = t.body) instanceof ArrayBuffer ? or(new Uint8Array(n)) : ArrayBuffer.isView(n) && or(new Uint8Array(n.buffer, n.byteOffset, n.byteLength))) ? (Pa = !0, r()) : {
		url: e.url,
		encodedBody: t
	};
}, za = (e) => {
	try {
		return Ra(e);
	} catch (t) {
		W.error(t), e.callback == null || e.callback({
			statusCode: 0,
			error: t
		});
		return;
	}
}, Ba = function() {
	var e = o(function* (e) {
		var t = yield function(e, t, n) {
			return pr.apply(this, arguments);
		}(gi(e.data), c.DEBUG, { rethrow: !0 });
		if (!t) return e;
		var n = yield t.arrayBuffer();
		return i({}, e, { _encodedBody: {
			contentType: Ma,
			body: n,
			estimatedSize: n.byteLength
		} });
	});
	return function(t) {
		return e.apply(this, arguments);
	};
}(), Va = (e) => Mt("AbortError", "PostHog request timed out" + (e ? " after " + e + "ms" : "")), Ha = /Failed to fetch|NetworkError|Load failed/i, Ua = (e) => e?.name === "TypeError" && Ha.test(e?.message || ""), Wa = (e) => {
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
		return B(t) ? void 0 : Math.min(t, 3e4);
	} catch {
		return;
	}
}, Ga = (e) => {
	var t = za(e);
	if (t) {
		var n = new h();
		ja.set(n, !0);
		var r = t.url, i = t.encodedBody;
		n.open(e.method || "GET", r, !0);
		var a = i ?? {}, o = a.contentType, s = a.body;
		G(e.headers, function(e, t) {
			n.setRequestHeader(t, e);
		}), o && n.setRequestHeader("Content-Type", o), e.timeout && (n.timeout = e.timeout);
		var c = !1;
		n.ontimeout = () => {
			c = !0;
		}, n.onloadend = () => {
			if (c) {
				var t = Va(e.timeout);
				W.warn(t), e.callback == null || e.callback({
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
				e.callback == null || e.callback(r, Wa(() => n.getResponseHeader("Retry-After")));
			}
		}, e.onSend == null || e.onSend(r), n.send(s);
	}
}, Ka = (e) => {
	var t = za(e);
	if (t) {
		var n = t.url, r = t.encodedBody ?? {}, a = r.contentType, o = r.body, s = r.estimatedSize, c = new Headers();
		G(e.headers, function(e, t) {
			c.append(t, e);
		}), a && c.append("Content-Type", a);
		var l = null, u = !1;
		if (g) {
			var d = new g();
			l = {
				signal: d.signal,
				timeout: setTimeout(() => {
					u = !0;
					try {
						d.abort(Va(e.timeout));
					} catch (e) {
						p(e);
					}
				}, e.timeout)
			};
		}
		var f = !1, p = (t) => {
			f || (f = !0, u && t?.name === "AbortError" || Ua(t) ? W.warn(t) : W.error(t), e.callback == null || e.callback({
				statusCode: 0,
				error: t
			}));
		}, h = 0, _ = () => {
			Na -= h, h = 0, l && clearTimeout(l.timeout);
		};
		try {
			var v = i({
				method: e?.method || "GET",
				headers: c,
				referrerPolicy: "strict-origin",
				body: o,
				signal: l?.signal
			}, e.fetchOptions);
			e.onSend == null || e.onSend(n);
			var y = s ?? (B(o) ? 0 : void 0);
			v.keepalive = v.method === "POST" && !e._keepaliveDisabled && !1 !== v.keepalive && v.body === o && !B(y) && y >= 0 && 52428.8 > Na + y, v.keepalive && (Na += h = y), m(n, v).then((t) => t.text().then((n) => {
				if (!f) {
					var r = {
						statusCode: t.status,
						text: n
					};
					if (t.status === 200) try {
						r.json = JSON.parse(n);
					} catch (e) {
						W.error(e);
					}
					f = !0, _(), e.callback == null || e.callback(r, Wa(() => t.headers.get("Retry-After")));
				}
			})).catch((e) => {
				_(), p(e);
			}).finally(_);
		} catch (e) {
			_(), p(e);
		}
	}
}, qa = (e) => {
	try {
		var t = Ra(e), n = t.url, r = t.encodedBody ?? {}, a = r.body, o = r.estimatedSize;
		if (!a) return;
		var s = a instanceof Blob ? a : new Blob([a], { type: r.contentType });
		if (d.sendBeacon(n, s)) return;
		var c = L(e.data) ? e.data : e.data?.batch;
		if (L(c) && c.length > 1 && (o ?? 0) > 16384) {
			var l = Math.ceil(c.length / 2), u = (t) => L(e.data) ? t : i({}, e.data, { batch: t });
			qa(i({}, e, { data: u(c.slice(0, l)) })), qa(i({}, e, { data: u(c.slice(l)) }));
			return;
		}
		W.warn("Beacon of ~" + (o ?? 0) + " bytes was rejected by the browser, falling back to " + (m ? "fetch" : "XHR")), m ? Ka(i({}, e, { _keepaliveDisabled: !0 })) : Ga(e);
	} catch (e) {
		W.warn("Beacon send failed", e);
	}
}, Ja = (e, t, n, r) => {
	var a = r === "query" ? t === "POST" ? "sent_at" : "_" : void 0;
	return Ia(n === Hi.GZipJS ? Fa(e, "compression") : e, i({}, a ? { [a]: Date.now().toString() } : {}, n === Hi.GZipJS ? {} : { compression: n }));
}, Ya = (() => {
	var e = [];
	return m && e.push({
		transport: "fetch",
		method: Ka
	}), h && e.push({
		transport: "XHR",
		method: Ga
	}), d != null && d.sendBeacon && e.push({
		transport: "sendBeacon",
		method: qa
	}), e;
})(), Xa = !Aa && v?.indexOf("MSIE") === -1 && v?.indexOf("Mozilla") === -1;
function Za(e, t, n) {
	n && (t = i({}, t, { callback: (e) => n(e) })), e.__loaded ? Xa ? e.__request_queue.push(t) : e.rateLimiter.isServerRateLimited(t.batchKey) ? t.fireCallbackOnDrop && (t.callback == null || t.callback({ statusCode: 429 })) : (t.transport = t.transport || e.config.api_transport, t.headers = i({}, e.config.request_headers, t.headers), t.compression = t.compression === "best-available" ? e.compression ?? t.compressionFallback : t.compression, (B(e.config.disable_beacon) ? e.config.__preview_disable_beacon : e.config.disable_beacon) && (t.disableTransport = ["sendBeacon"]), t.fetchOptions = t.fetchOptions || e.config.fetch_options, t.onDispatch == null || t.onDispatch(), ((e, t) => {
		var n = i({}, e, { callback: t ?? ((t) => e.callback == null ? void 0 : e.callback(t)) });
		n.timeout = n.timeout || 6e4;
		var r, a, o, s, c = n.transport ?? "fetch";
		c === "sendBeacon" && B(n.compression) && n.data && (n.compression = Hi.Base64), n.method === "POST" && n.data && (n.timestampMode === "capture-body" ? n.data = {
			api_key: ((s = (o = (L(r = n.data) ? r : [r]).map((e) => i({}, e, e.timestamp instanceof Date && !isNaN(e.timestamp.getTime()) ? { timestamp: e.timestamp.toISOString() } : {})))[0]) == null || (a = s.properties) == null ? void 0 : a.token) ?? s?.token,
			batch: o,
			sent_at: (/* @__PURE__ */ new Date()).toISOString()
		} : n.timestampMode === "body" && (n.data = function(e, t) {
			return t === void 0 && (t = (/* @__PURE__ */ new Date()).toISOString()), L(e) ? e.map((e) => i({}, e, { sent_at: t })) : i({}, e, { sent_at: t });
		}(n.data))), n.url = Ja(n.url, n.method, n.compression, n.timestampMode);
		var l = Ya.filter((e) => !n.disableTransport || !e.transport || !n.disableTransport.includes(e.transport)), u = function(e, t) {
			for (var n = 0; e.length > n; n++) if (t(e[n])) return e[n];
		}(l, (e) => e.transport === c)?.method ?? l[0].method;
		if (!u) throw Error("No available transport method");
		var d = (e) => {
			try {
				u(e);
			} catch (e) {
				Ua(e) ? W.warn(e) : W.error(e), n.callback == null || n.callback({
					statusCode: 0,
					error: e
				});
			}
		};
		c !== "sendBeacon" && !n.preferSyncCompression && n.data && n.compression === Hi.GZipJS && _ && typeof Promise < "u" && !Pa ? Ba(n).then((e) => {
			d(e);
		}).catch((t) => {
			if (cr(t)) return Pa = !0, void d(i({}, n, {
				compression: void 0,
				url: Ja(e.url, e.method, void 0, e.timestampMode)
			}));
			((e) => {
				if (!e || typeof e != "object") return !1;
				var t = "name" in e ? String(e.name) : "";
				return cr(e) || t === ar;
			})(t) && (Pa = !0), d(n);
		}) : d(n);
	})(t, (r, i) => {
		e.rateLimiter.checkForLimiting(r), 400 > r.statusCode || e.config.on_request_error == null || e.config.on_request_error(r), n ? n(r, i) : t.callback == null || t.callback(r);
	})) : t.fireCallbackOnDrop && (t.callback == null || t.callback({ statusCode: 0 }));
}
var Qa = class {
	constructor(e, t) {
		this._isPaused = !0, this._queue = [], this._flushTimeoutMs = Oe(t?.flush_interval_ms || 3e3, 250, 5e3, W.createLogger("flush interval"), 3e3), this._sendRequest = e;
	}
	enqueue(e) {
		this._queue.push(e), this._flushTimeout || this._setFlushTimeout();
	}
	unload() {
		this._clearFlushTimeout();
		var e = this._queue.length > 0 ? this._formatQueue() : {}, t = Object.values(e);
		[...t.filter((e) => e.url.indexOf("/e") === 0), ...t.filter((e) => e.url.indexOf("/e") !== 0)].map((e) => {
			this._sendRequestSafely(i({}, e, { callback: void 0 }), "sendBeacon");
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
			var e = this._formatQueue();
			for (var t in e) this._sendRequestSafely(e[t]);
		}
	}
	_sendRequestSafely(e, t) {
		try {
			this._sendRequest(e, t);
		} catch (e) {
			W.error(e);
		}
	}
	_clearFlushTimeout() {
		clearTimeout(this._flushTimeout), this._flushTimeout = void 0;
	}
	_formatQueue() {
		var e = {}, t = {};
		G(this._queue, (n) => {
			var r, a = n, o = ((a ? a.batchKey : null) || a.url) + (a.batchGroup ? ":" + a.batchGroup : "");
			B(e[o]) && (e[o] = i({}, a, {
				data: [],
				callback: void 0,
				fireCallbackOnDrop: void 0
			}), t[o] = []), (r = e[o].data) == null || r.push(a.data), a.callback && t[o].push(a.callback);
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
}, $a = class {
	constructor(e) {
		this._instance = e, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume();
	}
	resume() {
		if (!B(l) && "onLine" in l.navigator) {
			if (this._areWeOnline = l.navigator.onLine, this._onlineListener) return;
			this._onlineListener = () => {
				this._areWeOnline = !0, this._flush();
			}, this._offlineListener = () => {
				this._areWeOnline = !1;
			}, Sr(l, "online", this._onlineListener), Sr(l, "offline", this._offlineListener);
		}
	}
	get length() {
		return this._queue.length;
	}
	retriableRequest(e, t) {
		var n = e.retriesPerformedSoFar, a = function(e, t) {
			if (e == null) return {};
			var n = {};
			for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
				if (t.indexOf(r) !== -1) continue;
				n[r] = e[r];
			}
			return n;
		}(e, r);
		_e(n) && (a.url = Ia(a.url, { retry_count: n })), Za(this._instance, t ? i({}, a, { transport: t }) : a, (e, t) => {
			if (e.statusCode !== 200 && (400 > e.statusCode || e.statusCode >= 500)) {
				if ((e.statusCode === 0 ? 3 : 10) > (n ?? 0)) return void this._enqueue(i({ retriesPerformedSoFar: n }, a), t);
				e.statusCode === 0 && W.warn("Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after " + (n ?? 0) + " retries.");
			}
			a.callback == null || a.callback(e);
		});
	}
	_enqueue(e, t) {
		var n = e.retriesPerformedSoFar || 0;
		e.retriesPerformedSoFar = n + 1;
		var r = Math.max(function(e) {
			var t = 3e3 * 2 ** e, n = t / 2, r = Math.min(18e5, t), i = (Math.random() - .5) * (r - n);
			return Math.ceil(r + i);
		}(n), t ?? 0), i = Date.now() + r;
		this._queue.push({
			retryAt: i,
			requestOptions: e
		});
		var a = "Enqueued failed request for retry in " + r;
		navigator.onLine || (a += " (Browser is offline)"), W.warn(a), this._isPolling || (this._isPolling = !0, this._poll());
	}
	_poll() {
		if (this._poller && clearTimeout(this._poller), this._queue.length === 0) return this._isPolling = !1, void (this._poller = void 0);
		this._poller = setTimeout(() => {
			this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll();
		}, this._pollIntervalMs);
	}
	_flush() {
		var e = Date.now(), t = [], n = this._queue.filter((n) => e > n.retryAt || (t.push(n), !1));
		if (this._queue = t, n.length > 0) for (var r of n) this.retriableRequest(r.requestOptions);
	}
	unload() {
		for (var e of (this._poller &&= (clearTimeout(this._poller), void 0), this._isPolling = !1, B(l) || (this._onlineListener &&= (l.removeEventListener("online", this._onlineListener), void 0), this._offlineListener &&= (l.removeEventListener("offline", this._offlineListener), void 0)), this._queue)) {
			var t = e.requestOptions;
			try {
				this._instance._send_request(i({}, t, {
					callback: L(t.data) ? void 0 : t.callback,
					transport: "sendBeacon"
				}));
			} catch (e) {
				W.error(e);
			}
		}
		this._queue = [];
	}
}, eo = class {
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
			e && (e !== this._observedRoot && Pt(() => this._observeContentResize()), this._context && e.scrollHeight !== this._context.maxContentHeight && this._instance.is_capturing() && this._measure());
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
		return this._context = void 0, this._hasProvisionalSample = !0, setTimeout(this._updateScrollData, 0), Pt(() => this._observeContentResize()), e;
	}
	_observeContentResize() {
		var e, t = l?.ResizeObserver;
		if (!this._instance.config.disable_scroll_properties && t) {
			var n = this.scrollElement();
			if (n) {
				this._contentResizeObserver = this._contentResizeObserver ?? new t(this._onContentResize), this._contentResizeObserver.disconnect(), this._contentResizeObserver.observe(n), this._observedRoot = n;
				var r = l == null || (e = l.document) == null ? void 0 : e.body;
				!this._scrollRoot && r && this._contentResizeObserver.observe(r);
			}
		}
	}
	startMeasuringScrollPosition() {
		Sr(l, "scroll", this._measure, { capture: !0 }), Sr(l, "scrollend", this._measure, { capture: !0 }), Sr(l, "resize", this._measure);
	}
	scrollElement() {
		var e;
		if (!this._scrollRoot) return l == null || (e = l.document) == null ? void 0 : e.documentElement;
		for (var t of L(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot]) {
			var n, r = l == null || (n = l.document) == null ? void 0 : n.querySelector(t);
			if (r) return r;
		}
	}
	_scrollPosition(e) {
		var t, n, r = e === "y" ? "scrollTop" : "scrollLeft";
		if (this._scrollRoot) {
			var i = this.scrollElement();
			return i && i[r] || 0;
		}
		return l ? e === "y" ? l.scrollY || l.pageYOffset || ((t = l.document) == null || (t = t.documentElement) == null ? void 0 : t.scrollTop) || 0 : l.scrollX || l.pageXOffset || ((n = l.document) == null || (n = n.documentElement) == null ? void 0 : n.scrollLeft) || 0 : 0;
	}
	scrollY() {
		return this._scrollPosition("y");
	}
	scrollX() {
		return this._scrollPosition("x");
	}
}, to = (e) => Ei(e?.config.mask_personal_data_properties, e?.config.custom_personal_data_properties, e?.config.disable_capture_url_hashes), no = class {
	constructor(e, t, n, r) {
		this._onSessionIdCallback = (e) => {
			var t = this._getStored();
			if (!t || t.sessionId !== e) {
				var n = {
					sessionId: e,
					props: this._sessionSourceParamGenerator(this._instance)
				};
				this._persistence.register({ [Rn]: n });
			}
		}, this._instance = e, this._sessionIdManager = t, this._persistence = n, this._sessionSourceParamGenerator = r || to, this._sessionIdManager.onSessionId(this._onSessionIdCallback);
	}
	_getStored() {
		return this._persistence.props[Rn];
	}
	getSetOnceProps() {
		var e = this._getStored()?.props;
		return e ? "r" in e ? Di(e, this._instance.config.disable_capture_url_hashes, this._instance.config.mask_personal_data_properties, this._instance.config.custom_personal_data_properties) : {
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
		return G(vr(this.getSetOnceProps()), (t, n) => {
			n === "$current_url" && (n = "url"), e["$session_entry_" + le(n)] = t;
		}), e;
	}
}, ro = class {
	on(e, t) {
		return this._events[e] || (this._events[e] = []), this._events[e].push(t), () => {
			this._events[e] = this._events[e].filter((e) => e !== t);
		};
	}
	emit(e, t) {
		for (var n of this._events[e] || []) n(t);
		for (var r of this._events["*"] || []) r(e, t);
	}
	constructor() {
		this._events = {};
	}
}, io = hr("[SessionId]"), ao = 864e5, oo = class {
	on(e, t) {
		return this._eventEmitter.on(e, t);
	}
	constructor(e, t, n) {
		var r;
		if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new ro(), this._sessionHasBeenIdleTooLong = (e, t) => !(!_e(e) || !_e(t)) && Math.abs(e - t) > this.sessionTimeoutMs, !e.persistence) throw Error("SessionIdManager requires a PostHogPersistence instance");
		if (e.config.cookieless_mode === "always") throw Error("SessionIdManager cannot be used with cookieless_mode=\"always\"");
		this._config = e.config, this._persistence = e.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = t || Ar, this._windowIdGenerator = n || Ar;
		var i = this._config.persistence_name || this._config.token;
		if (this._sessionTimeoutMs = 1e3 * Oe(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, io.createLogger("session_idle_timeout_seconds"), 1800), e.register({ $configured_session_timeout_ms: this._sessionTimeoutMs }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + i + "_window_id", this._primary_window_exists_storage_key = "ph_" + i + "_primary_window_exists", this._canUseSessionStorage()) {
			var a = Y._parse(this._window_id_storage_key), o = Y._parse(this._primary_window_exists_storage_key);
			a && !o ? this._windowId = a : Y._remove(this._window_id_storage_key), Y._set(this._primary_window_exists_storage_key, !0);
		}
		(r = this._config.bootstrap) != null && r.sessionID && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow();
	}
	get sessionTimeoutMs() {
		return this._sessionTimeoutMs;
	}
	onSessionId(e) {
		return B(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(e), this._sessionId && e(this._sessionId, this._windowId), () => {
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
		var t = this._lastPersistedActivityTimestamp;
		return !H(t) && !H(e) && 5e3 > Math.abs(e - t);
	}
	_setSessionId(e, t, n) {
		var r = t !== this._sessionActivityTimestamp, i = e === this._sessionId && n === this._sessionStartTimestamp;
		this._sessionStartTimestamp = n, this._sessionActivityTimestamp = t, this._sessionId = e, i && !r || i && this._isActivityChangeBelowGranularity(t) || (this._lastPersistedActivityTimestamp = t, this._persistence.register({ [En]: [
			t,
			e,
			n
		] }));
	}
	_useCrossTabRefreshHardening() {
		var e = this._config?.persistence_save_debounce_ms;
		return _e(e) && e > 0;
	}
	_refreshSessionIdFromStorage() {
		this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(En) : (this._persistence.flush(), this._persistence.load());
	}
	_flushPendingActivityTimestamp() {
		if (!H(this._sessionActivityTimestamp) && this._sessionActivityTimestamp !== this._lastPersistedActivityTimestamp) {
			this._refreshSessionIdFromStorage();
			var e = this._getSessionId();
			e[1] === this._sessionId && e[2] === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({ [En]: [
				this._sessionActivityTimestamp,
				this._sessionId ?? null,
				this._sessionStartTimestamp
			] }), this._persistence.flush());
		}
	}
	_freshestActivityTimestamp() {
		var e = this._getSessionId()[0], t = _e(e) ? e : 0, n = _e(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
		return Math.max(t, n);
	}
	_isSessionIdleAfterCrossTabRefresh(e) {
		return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(e, this._freshestActivityTimestamp());
	}
	_getSessionId() {
		var e = this._persistence.props[En];
		return L(e) && e.length === 2 && e.push(e[0]), e || [
			0,
			null,
			0
		];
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
				return n > t + 6e4 ? void io.error("Bootstrap sessionID cannot be in the future") : n;
			} catch (e) {
				io.error("Invalid sessionID in bootstrap", e);
				return;
			}
		}(e);
		return !B(n) && (t ? this._pendingBootstrapSession = {
			sessionId: e,
			sessionStartTimestamp: n
		} : this._setSessionId(e, (/* @__PURE__ */ new Date()).getTime(), n), !0);
	}
	destroy() {
		this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && l && (l.removeEventListener($n, this._beforeUnloadListener, { capture: !1 }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = [];
	}
	_listenToReloadWindow() {
		this._beforeUnloadListener = () => {
			this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && Y._remove(this._primary_window_exists_storage_key);
		}, Sr(l, $n, this._beforeUnloadListener, { capture: !1 });
	}
	checkAndGetSessionAndWindowId(e, t, n) {
		if (e === void 0 && (e = !1), t === void 0 && (t = null), n === void 0 && (n = !1), this._config.cookieless_mode === "always") throw Error("checkAndGetSessionAndWindowId should not be called with cookieless_mode=\"always\"");
		var r = t || (/* @__PURE__ */ new Date()).getTime(), i = this._sessionId;
		if (n) this._lastCookieSyncTimestamp = r;
		else if (H(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > r || r - this._lastCookieSyncTimestamp >= 1e3) {
			var a, o;
			(a = (o = this._persistence).syncCookieProperties) == null || a.call(o), this._lastCookieSyncTimestamp = r;
		}
		var s = this._getSessionId(), c = s[1], l = s[2], u = !B(i) && c !== i, d = this._freshestActivityTimestamp(), f = this._getWindowId(), p = this._pendingBootstrapSession, m = !!p && (p.sessionStartTimestamp > r + 6e4 || r - p.sessionStartTimestamp > ao), h = p ? m : _e(l) && Math.abs(r - l) > ao, g = !1, _ = u, v = !c || !!p, y = c, b = !v && !e && this._sessionHasBeenIdleTooLong(r, d);
		if (b) {
			(b = this._isSessionIdleAfterCrossTabRefresh(r)) || io.info("cross-tab refresh kept the session alive", { sessionId: c });
			var x = this._getSessionId();
			c = x[1], l = x[2], b || (v = !c || !!p);
		}
		if (v || b || h) {
			_ = !1;
			var S = p && !m;
			c = S ? p.sessionId : this._sessionIdGenerator(), f = this._windowIdGenerator(), io.info("new session ID assigned", {
				sessionId: c,
				windowId: f,
				bootstrapped: !!S,
				changeReason: {
					noSessionId: v,
					activityTimeout: b,
					sessionPastMaximumLength: h
				}
			}), l = S ? p.sessionStartTimestamp : r, this._pendingBootstrapSession = void 0, g = !0;
		} else f || (f = this._windowIdGenerator(), g = !0), (_ ||= c !== y) && (io.info("adopted cross-tab session id", {
			sessionId: c,
			windowId: f
		}), g = !0);
		var C = _e(d) && e && !h ? d : r, w = _e(l) ? l : (/* @__PURE__ */ new Date()).getTime();
		this._setWindowId(f), this._setSessionId(c, C, w), e || this._resetIdleTimer();
		var T = {
			noSessionId: v,
			activityTimeout: b,
			sessionPastMaximumLength: h,
			crossTabAdoption: _
		};
		return g && this._sessionIdChangedHandlers.forEach((e) => e(c, f, T)), {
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
}, so = Object.freeze([
	"2026-08-30",
	"2026-08-29",
	"2026-06-25",
	"2026-05-30",
	"2026-01-30",
	"2025-11-30",
	"2025-05-24"
]);
function co() {
	return (co = o(function* () {
		var e = d?.userAgentData;
		if (e != null && e.getHighEntropyValues) try {
			var t = (yield e.getHighEntropyValues(["model"]))?.model;
			return V(t) && t.length > 0 ? t : void 0;
		} catch (e) {
			W.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", e);
			return;
		}
	})).apply(this, arguments);
}
function lo(e, t, n) {
	return gi({
		distinct_id: e,
		userPropertiesToSet: t,
		userPropertiesToSetOnce: n
	});
}
var uo, fo = "custom", po = "i.posthog.com", mo = /^\/static\//, ho = [
	"/s/",
	"/e/",
	"/i/",
	"/api/conversations/v1/widget/"
], go = class {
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
		return e ||= this.apiHost.replace("." + po, ".posthog.com"), e === "https://app.posthog.com" ? "https://us.posthog.com" : e;
	}
	get region() {
		return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : fo), this._regionCache[this.apiHost];
	}
	_staticAssetHostOverride(e) {
		if (mo.test(e)) {
			var t = this.instance.config.asset_host;
			if (typeof t == "string") return t.trim().replace(/\/$/, "") || void 0;
		}
	}
	_urlKey(e) {
		var t = ui(e);
		return t ? t.protocol + "//" + t.host + t.pathname : void 0;
	}
	_prepareEndpoint(e, t, n) {
		if (e === "ui") return n;
		var r = n, i = this.instance.config.rewriteRequestPath;
		if (i) {
			var a = ui(n)?.href || n;
			r = i(new URL(a)).toString();
		}
		if (i && e === "api" && ho.some((e) => t.indexOf(e) === 0)) {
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
		if (this.region === fo) return this._prepareEndpoint(e, t, this.apiHost + t);
		var r = po + t;
		switch (e) {
			case "assets": return this._prepareEndpoint(e, t, "https://" + this.region + "-assets." + r);
			case "api": return this._prepareEndpoint(e, t, "https://" + this.region + "." + r);
		}
	}
}, _o = hr("[Surveys]"), vo = {
	ignoreConditions: !1,
	ignoreDelay: !1,
	displayType: Gi.Popover
}, yo = hr("[PostHog ExternalIntegrations]"), bo = {
	intercom: "intercom-integration",
	crispChat: "crisp-chat-integration"
}, xo = class {
	constructor(e) {
		this._instance = e;
	}
	_loadScript(e, t) {
		var n;
		(n = x(this._instance)) == null || n(this._instance, e, (e) => {
			if (e) return yo.error("failed to load script", e);
			t();
		});
	}
	startIfEnabledOrStop() {
		var e = this, t = function() {
			var t, r, i, a = n[0], o = n[1];
			!o || (t = b.__PosthogExtensions__) != null && (t = t.integrations) != null && t[a] || e._loadScript(bo[a], () => {
				var t;
				(t = b.__PosthogExtensions__) == null || (t = t.integrations) == null || (t = t[a]) == null || t.start(e._instance);
			}), !o && (r = b.__PosthogExtensions__) != null && (r = r.integrations) != null && r[a] && ((i = b.__PosthogExtensions__) == null || (i = i.integrations) == null || (i = i[a]) == null || i.stop());
		};
		for (var n of Object.entries((r = this._instance.config.integrations) ?? {})) {
			var r;
			t();
		}
	}
}, So = () => {
	var e;
	return l != null && (e = l.performance) != null && e.now ? l.performance.now() : Date.now();
}, Co = [], wo = [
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
], To = [
	5,
	10,
	25,
	...wo
], Eo = class {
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
			B(i) || (n[r] = i);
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
}, Do = class {
	constructor(e) {
		this.instance = e, this._logger = W, this.kv = new Eo(e), this.onSession = (e) => Ki(this.instance.onSessionId((t) => {
			try {
				e(t);
			} catch (e) {
				this._logger.error("Browser extension session listener failed", e);
			}
		})), this.onEvent = (e) => Ki(this.instance._addCaptureHook((t, n) => {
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
			return this.instance._lastRemoteConfig && t(this.instance._lastRemoteConfig), Ki(n);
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
		var e = this.instance.get_property(dn);
		return typeof e == "string" ? e : void 0;
	}
	get library() {
		return {
			name: c.LIB_NAME,
			version: c.LIB_VERSION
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
		return R(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut;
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
		var r = i({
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
		return !B(e) || !((t = this.instance.rateLimiter) != null && t.lastEventRateLimited);
	}
	registerDynamicEventProperties(e) {
		return Ki(this.instance._registerExtensionEventProperties(e));
	}
	sendRequest(e, t) {
		var n = this;
		return o(function* () {
			t === void 0 && (t = {});
			var r = t.target ?? "api", i = t.query ? Ia(e, t.query) : e, a = n.instance.requestRouter.endpointFor(r, i), o = {
				method: t.method,
				url: a,
				data: t.body,
				headers: t.headers,
				timeout: t.timeoutMs,
				fireCallbackOnDrop: !0,
				transport: t.transport,
				compression: t.compression,
				compressionFallback: t.target === "flags" && t.compression === "best-available" ? oe.Base64 : void 0,
				timestampMode: t.sentAt
			};
			return r === "api" && e === "/i/v1/logs" && (o.batchKey = "logs"), t.transport === "sendBeacon" ? (n.instance._send_request(o), { statusCode: 202 }) : new Promise((e) => {
				var t, i, s;
				o.callback = e, r === "flags" && (t = n.instance.config.metrics) != null && t.flags && (o.onDispatch = () => {
					i = So();
				}, o.onSend = (e) => {
					s = ((e) => {
						try {
							return ((e) => {
								var t = l?.PerformanceObserver, n = ui(e)?.href;
								if (t && n) {
									var r, i, a, o = So(), s = {
										name: n,
										before: 1 / 0,
										inFlight: !0
									}, c = 1 / 0, u = !1, d = () => {
										u || (u = !0, clearTimeout(a), m.disconnect(), Co.splice(Co.indexOf(s), 1));
									}, f = !1, p = (e) => {
										for (var t of e) {
											var a = t.startTime;
											t.name !== n || (f ? o >= a : o > a) || a >= s.before || r && a >= r.startTime || (r = t);
										}
										if (r && i && c >= r.startTime) {
											var l = i;
											d(), l(r);
										}
									}, m = new t((e) => p(e.getEntriesByName(n, "resource")));
									for (var h of (m.observe({ entryTypes: ["resource"] }), Co)) h.name === n && (h.before = Math.min(h.before, o), f ||= h.inFlight);
									return Co.push(s), {
										take(e, t) {
											u || (c = e, s.inFlight = !1, i = t, a = setTimeout(d, 5e3), R(m.takeRecords) && p(m.takeRecords()));
										},
										stop: d
									};
								}
							})(e);
						} catch {
							return;
						}
					})(e);
				}, o.callback = (t) => {
					var r;
					if (e(t), !B(i)) {
						var o = i, c = So();
						try {
							var l = ((e, t) => {
								var n = t.statusCode || void 0, r = { "server.address": (ui(e)?.hostname ?? e).replace(/^\[(.*)\]$/, "$1") };
								n && (r["http.response.status_code"] = n);
								var i = ((e, t) => e ? 400 > e ? void 0 : String(e) : t?.name === "AbortError" ? "timeout" : "_OTHER")(n, t.error);
								i && (r["error.type"] = i);
								var a = li();
								return a && (r["client.timezone"] = a), r;
							})(a, t);
							if (n._recordFlagsHistogram("posthog.flags.request.duration", c - o, wo, l), t.statusCode && s) return void s.take(c, (e) => n._recordFlagsSplit(e, o, c, l));
						} catch (e) {
							W.error("Failed to record the /flags request timing", e);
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
			this._recordFlagsHistogram("posthog.flags.request.pre_send_duration", e.startTime - t, To, r), this._recordFlagsHistogram("posthog.flags.request.network_duration", i - e.startTime, wo, r), this._recordFlagsHistogram("posthog.flags.request.main_thread_duration", n - i, To, r);
		} catch (e) {
			W.error("Failed to record the /flags request timing split", e);
		}
	}
	_recordFlagsHistogram(e, t, n, r) {
		var a;
		(a = this.instance.metrics) == null || a.histogram(e, t, {
			unit: "ms",
			attributes: i({}, r),
			bounds: n
		});
	}
}, Oo = {}, ko = 0, Ao = () => {}, jo = (e) => I(["distinct_id", "distinctid"], e.toLowerCase()) || I(["undefined", "null"], e.toLowerCase()), Mo = "Consent opt in/out is not valid with cookieless_mode=\"always\" and will be ignored", No = "Surveys module not available", Po = [
	Ln,
	kn,
	A,
	Un,
	pn
], Fo = "sanitize_properties is deprecated. Use before_send instead", Io = "Invalid value for property_denylist config: ", Lo = [
	"$recording_status",
	"$sdk_debug_recording_script_not_loaded",
	"$sdk_debug_replay_url_trigger_status",
	"$sdk_debug_replay_event_trigger_status",
	"$sdk_debug_replay_linked_flag_trigger_status",
	"$sdk_debug_replay_rrweb_error",
	"$sdk_debug_replay_internal_buffer_length",
	"$sdk_debug_replay_flushed_size"
], Ro = [
	"$feature_flag_called",
	"$$heatmap",
	"$snapshot"
], zo = (e) => e.charAt(0) === "$" && !I(Ro, e), Bo = /^[A-Za-z0-9_-]{1,400}$/, Vo = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/, Ho = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/, Uo = [
	"token",
	"distinct_id",
	Gn
], Wo = "posthog", Go = [...so].sort()[so.length - 1], Ko = (e) => {
	var t = {};
	return e && e !== "unset" && ("2025-11-30" > e || (t.strictMinimumDuration = !0), "2026-05-30" > e || (t.canvasCapture = { resolutionScale: .6 }), "2026-06-25" > e || (t.streamNetworkBody = !0), "2026-08-30" > e || (t.captureJsonLd = !0)), t;
}, qo = (e) => {
	var t;
	return i({
		api_host: "https://us.i.posthog.com",
		flags_api_host: null,
		ui_host: null,
		asset_host: null,
		token: "",
		autocapture: !0,
		cross_subdomain_cookie: xr(f?.location),
		persistence: "localStorage+cookie",
		persistence_name: "",
		cookie_persisted_properties: [],
		loaded: Ao,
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
		debug: p && V(p?.search) && p.search.indexOf("__posthog_debug=true") !== -1 || !1,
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
		secure_cookie: (l == null || (t = l.location) == null ? void 0 : t.protocol) === "https:",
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
			W.error("Bad HTTP status: " + e.statusCode + " " + e.text);
		},
		get_device_id: (e) => e,
		capture_performance: void 0,
		name: "posthog",
		bootstrap: {},
		disable_compression: !1,
		session_idle_timeout_seconds: 1800,
		person_profiles: Qn,
		before_send: void 0,
		get_current_url: void 0,
		request_queue_config: { flush_interval_ms: 3e3 },
		error_tracking: {},
		_onCapture: Ao
	}, ((e) => ({
		rageclick: e && e >= "2026-05-30" ? {
			content_ignorelist: Zr,
			ignore_text_selection: !0
		} : !e || "2025-11-30" > e || { content_ignorelist: !0 },
		capture_pageview: !e || "2025-05-24" > e || "history_change",
		session_recording: Ko(e),
		external_scripts_inject_target: e && e >= "2026-01-30" ? "head" : "body",
		internal_or_test_user_hostname: e && e >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
		persistence_save_debounce_ms: e && e >= "2026-05-30" ? 250 : 0,
		split_storage: !(!e || "2026-05-30" > e),
		detect_google_search_app: !(!e || "2026-05-30" > e),
		disable_capture_url_hashes: !(!e || "2026-06-25" > e),
		cookieWinsOnConflict: !(!e || e === "unset" || "2026-08-29" > e)
	}))(e));
}, Jo = [
	["process_person", "person_profiles"],
	["xhr_headers", "request_headers"],
	["cookie_name", "persistence_name"],
	["disable_cookie", "disable_persistence"],
	["__preview_disable_beacon", "disable_beacon"],
	["store_google", "save_campaign_params"],
	["verbose", "debug"],
	["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
], Yo = (e) => {
	var t = {};
	for (var n of Jo) {
		var r = n[0], i = n[1];
		B(e[r]) || (t[i] = e[r]);
	}
	var a = K({}, t, e), o = e.__preview_external_dependency_versioned_paths;
	return B(o) || (B(e.strict_script_versioning) && (a.strict_script_versioning = !!o), V(o) && B(e.asset_host) && (a.asset_host = o)), L(e.property_blacklist) && (B(e.property_denylist) ? a.property_denylist = e.property_blacklist : L(e.property_denylist) ? a.property_denylist = [...e.property_blacklist, ...e.property_denylist] : W.error(Io + e.property_denylist)), a;
}, Xo = class {
	constructor() {
		this.__forceAllowLocalhost = !1;
	}
	get _forceAllowLocalhost() {
		return this.__forceAllowLocalhost;
	}
	set _forceAllowLocalhost(e) {
		W.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = e;
	}
}, Zo = (n = class e {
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
		if (!this._hasWarnedAboutMissingHistoryAutocapture && this._originalUserConfig && "capture_pageview" in this._originalUserConfig && !i({}, e.__defaultExtensionClasses, this.config.__extensionClasses).historyAutocapture) {
			var t = this.config.capture_pageview;
			(t === "history_change" || z(t) && (t.path || t.search || t.hash && !this.config.disable_capture_url_hashes)) && (this._hasWarnedAboutMissingHistoryAutocapture = !0, W.warn("capture_pageview is set to capture history changes, but the history autocapture extension is not loaded, so only the first pageview of each page load is captured. With the slim bundle, pass __extensionClasses: { historyAutocapture: AnalyticsExtensions.historyAutocapture } from 'posthog-js/dist/extension-bundles', or set capture_pageview: true to capture page loads only."));
		}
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
					var n = this.config.get_device_id(Ar());
					this.register({
						distinct_id: n,
						$device_id: n
					}), e.set_property(U, Xn);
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
		this._botFilterWarned = !1, this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new Xo(), this._personProcessingSetOncePropertiesSent = !1, this.version = c.LIB_VERSION, this.__loadExternalDependency = void 0, this._sessionRegisteredPropKeys = /* @__PURE__ */ new Set(), this._sessionRegisteredPropKeysUnsaved = !1, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new ro(), this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._hasWarnedAboutMissingHistoryAutocapture = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = qo(), this.SentryIntegration = ii, this.sentryIntegration = (e) => function(e, t) {
			var n = ri(e, t);
			return {
				name: ni,
				processEvent: (e) => n(e)
			};
		}(this, e), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new eo(this), this.pageViewManager = new ai(this), this.rateLimiter = new Xi(this), this.requestRouter = new go(this), this.consent = new Xr(this), this.externalIntegrations = new xo(this);
		var t = e.__defaultExtensionClasses ?? {};
		this.featureFlags = t.featureFlags && new t.featureFlags(this), this.toolbar = t.toolbar && new t.toolbar(this), this.surveys = t.surveys && new t.surveys(this), this.conversations = t.conversations && new t.conversations(this), this.logs = t.logs && new t.logs(this), this.metrics = t.metrics && new t.metrics(this), this.experiments = t.experiments && new t.experiments(this), this.exceptions = t.exceptions && new t.exceptions(this), this.people = {
			set: (e, t, n) => {
				var r = V(e) ? { [e]: t } : e;
				this.setPersonProperties(r), n?.({});
			},
			set_once: (e, t, n) => {
				var r = V(e) ? { [e]: t } : e;
				this.setPersonProperties(void 0, r), n?.({});
			}
		}, this.on("eventCaptured", (e) => W.info("send \"" + e?.event + "\"", e));
	}
	init(t, n, r) {
		if (r && r !== Wo) {
			var i = Oo[r] ?? new e();
			return i._init(t, n, r), Oo[r] = i, Oo[Wo][r] = i, i;
		}
		return this._init(t, n, r);
	}
	_init(t, n, r) {
		var a, o;
		n === void 0 && (n = {});
		var s = V(t) ? t.trim() : "";
		if (!s) return W.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
		if (this.__loaded) return s === this.config?.token ? console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op") : console.warn("[PostHog.js]", "You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('" + s + "', { ... }, 'project2')"), this;
		this.__loaded = !0, this.config = qo(n.defaults), n.debug = this._checkLocalStorageForDebug(n.debug), this._originalUserConfig = n, this._triggered_notifs = [], n.person_profiles ? this._initialPersonProfilesConfig = n.person_profiles : n.process_person && (this._initialPersonProfilesConfig = n.process_person);
		var u = qo(n.defaults), d = Yo(n), f = K({}, u, d, {
			name: r,
			token: s
		});
		z(u.rageclick) && z(d.rageclick) && (f.rageclick = K({}, u.rageclick, d.rageclick)), z(u.session_recording) && z(d.session_recording) && (f.session_recording = K({}, u.session_recording, d.session_recording)), this.set_config(f), this.config.on_xhr_error && W.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = n.disable_compression ? void 0 : Hi.GZipJS;
		var p = this._is_persistence_disabled(), m = !this._inCookielessMode();
		if (this.persistence = new Vi(this.config, p, !0, m), this.sessionPersistence = this.config.persistence === "sessionStorage" || this.config.persistence === "memory" ? this.persistence : new Vi(i({}, this.config, { persistence: "sessionStorage" }), p, !1, m), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", this.config.persistence !== "memory" && !p && Y._is_supported()) {
			var h = Y._parse(this._sessionRegisteredPropertiesStorageKey);
			L(h) && h.forEach((e) => {
				V(e) && this._sessionRegisteredPropKeys.add(e);
			});
		} else Y._remove(this._sessionRegisteredPropertiesStorageKey);
		var g = i({}, this.persistence.props), _ = i({}, this.sessionPersistence.props);
		this.register({ $initialization_time: (/* @__PURE__ */ new Date()).toISOString() }), this._requestQueue = new Qa((e, t) => this._send_retriable_request(e, t), this.config.request_queue_config), this._retryQueue = new $a(this), this.__request_queue = [];
		var v = this._inCookielessMode();
		v || (this.sessionManager = new oo(this), this.sessionPropsManager = new no(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId((e, t, n) => {
			(n != null && n.activityTimeout || n != null && n.sessionPastMaximumLength || n != null && n.crossTabAdoption) && this._clearSessionRegisteredProps();
		})), B(this.get_distinct_id()) || this._hasValidDistinctId() || (this.persistence.syncCookieProperties(), this._hasValidDistinctId() || (this.persistence.unregister(Ir), this.persistence.unregister(Po))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (W.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout(() => {
			this._extensionInitTimeout = void 0, this._initExtensions(v);
		}, 0)) : (W.info("Initializing extensions synchronously"), this._initExtensions(v)), c.DEBUG = c.DEBUG || this.config.debug, c.DEBUG && W.info("Starting in debug mode", {
			this: this,
			config: n,
			thisC: i({}, this.config),
			p: g,
			s: _
		}), !this.config.identity_distinct_id || (a = n.bootstrap) != null && a.distinctID || (n.bootstrap = i({}, n.bootstrap, {
			distinctID: this.config.identity_distinct_id,
			isIdentifiedID: !0
		}));
		var y = n.bootstrap?.distinctID;
		if (this._hasStableInitialDistinctId = !!y && !me(y), (o = n.bootstrap) != null && o.distinctID) {
			var b = n.bootstrap.distinctID, x = !B(this.get_distinct_id()) && !this._hasValidDistinctId(), S = x ? void 0 : this.get_distinct_id(), C = this.persistence.get_property(U);
			if (n.bootstrap.isIdentifiedID && S != null && S !== b && C === "anonymous") this.identify(b);
			else if (n.bootstrap.isIdentifiedID && S != null && S !== b && C === "identified") W.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
			else {
				var w = this.config.get_device_id(Ar()), T = x ? this._getValidStoredDeviceId() : void 0, E = n.bootstrap.isIdentifiedID ? T ?? w : b;
				this.persistence.set_property(U, n.bootstrap.isIdentifiedID ? Zn : Xn), this.register({
					distinct_id: b,
					$device_id: E
				});
			}
		}
		if (v) this.register_once({
			distinct_id: Wn,
			$device_id: null
		}, "");
		else if (!this._hasValidDistinctId()) {
			var D = this.get_distinct_id();
			B(D) || me(D) || W.warn("Replacing invalid persisted distinct_id of type " + typeof D + " with a new anonymous ID");
			var O = this.config.get_device_id(Ar());
			this.persistence.syncCookieProperties(), this._hasValidDistinctId() || this.register({
				distinct_id: O,
				$device_id: this._getValidStoredDeviceId() ?? O,
				[U]: Xn
			});
		}
		var k, A, j = i({}, e.__defaultExtensionClasses, this.config.__extensionClasses);
		return j.exceptions && (this.exceptions = this.exceptions ?? new j.exceptions(this), (k = (A = this.exceptions)._loadSavedSuppressionRules) == null || k.call(A), this._extensions.push(this.exceptions)), j.exceptionObserver && this._extensions.push(this.exceptionObserver = new j.exceptionObserver(this)), Sr(l, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), { passive: !1 }), Sr(l, "pageshow", (e) => {
			if (this._isPageUnloading = !1, !this._isShutdown) {
				var t;
				if (e.persisted && this.persistence) {
					var n = this.persistence.get_property(un), r = this.persistence.get_property(U);
					this.persistence.load(), this._processCookieIdentityChange() || n === this.persistence.get_property("distinct_id") && r === this.persistence.get_property("$user_state") || this._processIdentityChange();
				}
				(t = this._retryQueue) == null || t.resume();
			}
		}), n.segment ? ti(this, () => this._loaded()) : this._loaded(), R(this.config._onCapture) && this.config._onCapture !== Ao && (W.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (e) => this.config._onCapture(e.event, e))), this.config.ip && W.warn("The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or \"Discard IP data\" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information."), this.config.disableDeviceModel || function() {
			return co.apply(this, arguments);
		}().then((e) => {
			e && this.register({ [fn]: e });
		}).catch(Ao), this;
	}
	_isSharedExtension(e) {
		var t = e;
		return V(t.name) && R(t.setup);
	}
	_enrollExtension(e, t) {
		var n = this;
		this._isSharedExtension(e) ? t.push(o(function* () {
			try {
				yield e.setup(n._getBrowserClientAdapter());
			} catch (t) {
				W.error("Failed to set up extension \"" + e.name + "\"", t);
				try {
					yield e.dispose == null ? void 0 : e.dispose();
				} catch (t) {
					W.error("Failed to dispose extension \"" + e.name + "\"", t);
				}
			}
		})) : this._extensions.push(e);
	}
	_enrollFeatureFlags() {
		var t, n, r, i = this, a = this.config.__extensionClasses?.featureFlags ?? e.__defaultExtensionClasses?.featureFlags;
		if (a) {
			if (this.featureFlags && this.featureFlags instanceof a || ((r = this._featureFlagsReloadingUnsubscribe) == null || r.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new a(this)), R(this.featureFlags.onReloading) && R(this.featureFlags.setup)) {
				if (!this._featureFlagsReloadingUnsubscribe) {
					this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading(() => {
						this._internalEventEmitter.emit("featureFlagsReloading", !0);
					});
					var s = this.featureFlags;
					o(function* () {
						try {
							yield s.setup(i._getBrowserClientAdapter());
						} catch (t) {
							W.error("Failed to set up feature flags", t);
							var e = i._featureFlagsReloadingUnsubscribe;
							i._featureFlagsReloadingUnsubscribe = void 0;
							try {
								e?.();
							} catch (e) {
								W.error("Failed to unsubscribe feature flag reloading", e);
							}
							try {
								yield s.dispose();
							} catch (e) {
								W.error("Failed to dispose feature flags", e);
							}
						}
					})();
				}
			} else (t = (n = this.featureFlags).initialize) == null || t.call(n);
		}
	}
	_initExtensions(t) {
		var n = performance.now(), r = i({}, e.__defaultExtensionClasses, this.config.__extensionClasses), a = [];
		r.historyAutocapture && this._extensions.push(this.historyAutocapture = new r.historyAutocapture(this)), this._warnIfHistoryAutocaptureMissing(), r.tracingHeaders && this._extensions.push(this.tracingHeaders = new r.tracingHeaders(this)), r.siteApps && this._extensions.push(this.siteApps = new r.siteApps(this)), r.sessionRecording && !t && this._extensions.push(this.sessionRecording = new r.sessionRecording(this)), r.autocapture && this._enrollExtension(this.autocapture = new r.autocapture(this), a), r.surveys && this._enrollExtension(this.surveys = this.surveys ?? new r.surveys(this), a), r.logs && this._enrollExtension(this.logs = this.logs ?? new r.logs(this), a), r.metrics && this._extensions.push(this.metrics = this.metrics ?? new r.metrics(this)), r.conversations && this._extensions.push(this.conversations = this.conversations ?? new r.conversations(this)), r.productTours && this._extensions.push(this.productTours = new r.productTours(this)), r.heatmaps && this._extensions.push(this.heatmaps = new r.heatmaps(this)), r.webVitalsAutocapture && this._enrollExtension(this.webVitalsAutocapture = new r.webVitalsAutocapture(this), a), r.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new r.deadClicksAutocapture(this, $r)), r.toolbar && this._extensions.push(this.toolbar = this.toolbar ?? new r.toolbar(this)), r.experiments && this._extensions.push(this.experiments = this.experiments ?? new r.experiments(this)), r.webMCP && this._extensions.push(this.webMCP = this.webMCP ?? new r.webMCP(this));
		var o = this._extensions.length > 0 || a.length > 0;
		this.config.disable_scroll_properties || a.unshift(() => {
			this.scrollManager.startMeasuringScrollPosition();
		}), this._extensions.forEach((e) => {
			e.initialize && a.push(() => {
				e.initialize == null || e.initialize();
			});
		}), a.push(() => {
			if (this._pendingRemoteConfig) {
				var e = this._pendingRemoteConfig;
				this._pendingRemoteConfig = void 0, this._extensions.forEach((t) => t.onRemoteConfig == null ? void 0 : t.onRemoteConfig(e));
			}
		}), this._processInitTaskQueue(a, n, o);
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
				W.error("Error initializing extension:", e);
			}
		}
		var i = Math.round(performance.now() - t);
		n && i > 0 ? this.register_for_session({
			[Kn]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
			[qn]: i
		}) : B(this.sessionPersistence?.props.$sdk_debug_extensions_init_method) && B(this.sessionPersistence?.props.$sdk_debug_extensions_init_time_ms) || (this.unregister_for_session(Kn), this.unregister_for_session(qn)), this.config.__preview_deferred_init_extensions && W.info("PostHog extensions initialized (" + i + "ms)");
	}
	_onRemoteConfig(e) {
		if (!f || !f.body) return W.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout(() => {
			this._onRemoteConfig(e);
		}, 500);
		if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = e), this._lastRemoteConfig = e, this.compression = void 0, e.ok) {
			var t, n = e.config;
			n.supportedCompression && !this.config.disable_compression && (this.compression = I(n.supportedCompression, Hi.GZipJS) ? Hi.GZipJS : I(n.supportedCompression, Hi.Base64) ? Hi.Base64 : void 0), (t = n.analytics) != null && t.endpoint && (this.analyticsDefaultEndpoint = n.analytics.endpoint);
		}
		this.set_config({ person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : Qn }), this._internalEventEmitter.emit("extensionsRemoteConfig", e), this._extensions.forEach((t) => t.onRemoteConfig == null ? void 0 : t.onRemoteConfig(e));
	}
	_loaded() {
		try {
			this.config.loaded(this);
		} catch (e) {
			W.critical("`loaded` function failed", e);
		}
		if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && p != null && p.hostname) {
			var e = p.hostname, t = this.config.internal_or_test_user_hostname;
			(typeof t == "string" ? e === t : t.test(e)) && this.setInternalOrTestUser();
		}
		this.config.capture_pageview && setTimeout(() => {
			(this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview();
		}, 1), this._remoteConfigLoader = new Qi(this), this._remoteConfigLoader.load();
	}
	_start_queue_if_opted_in() {
		var e;
		this.is_capturing() && this.config.request_batching && ((e = this._requestQueue) == null || e.enable());
	}
	_dom_loaded() {
		this.is_capturing() && gr(this.__request_queue, (e) => this._send_retriable_request(e)), this.__request_queue = [], this._start_queue_if_opted_in();
	}
	_handle_unload() {
		var e, t, n, r, i;
		this._isPageUnloading = !0, (e = this.surveys) == null || e.handlePageUnload == null || e.handlePageUnload(), (t = this.metrics) == null || t.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(tr), (n = this.logs) == null || n.flushLogs("sendBeacon"), (r = this._requestQueue) == null || r.unload(), (i = this._retryQueue) == null || i.unload()) : this._shouldCapturePageleave() && this.capture(tr, null, { transport: "sendBeacon" });
	}
	_send_request(e) {
		Za(this, e);
	}
	_send_retriable_request(e, t) {
		this._retryQueue ? this._retryQueue.retriableRequest(e, t) : this._send_request(t ? i({}, e, { transport: t }) : e);
	}
	_execute_array(e) {
		ko++;
		try {
			var t, n = [], r = [], i = [];
			gr(e, (e) => {
				if (e) {
					if (L(t = e[0])) i.push(e);
					else if (R(e)) try {
						e.call(this);
					} catch (t) {
						W.error("Error executing queued PostHog call", e, t);
					}
					else L(e) && t === "alias" ? n.push(e) : L(e) && t.indexOf("capture") !== -1 && R(this[t]) ? i.push(e) : r.push(e);
				}
			});
			var a = function(e, t) {
				gr(e, function(e) {
					try {
						if (L(e[0])) {
							var n = t;
							G(e, function(e) {
								n = n[e[0]].apply(n, e.slice(1));
							});
						} else t[e[0]].apply(t, e.slice(1));
					} catch (t) {
						W.error("Error executing queued PostHog call", e, t);
					}
				});
			};
			a(n, this), a(r, this), a(i, this);
		} finally {
			ko--;
		}
	}
	push(t) {
		if (ko > 0 && L(t) && V(t[0])) {
			var n = e.prototype[t[0]];
			R(n) && n.apply(this, t.slice(1));
		} else this._execute_array([t]);
	}
	get _facebookClickIdChannel() {
		return {
			property: hn,
			persistenceKey: gn,
			cookieName: "_fbc",
			pattern: Vo,
			register: (e, t) => this.persistence?.register({ [gn]: {
				value: e,
				delivered: t
			} }),
			unregister: () => this.persistence?.unregister(gn)
		};
	}
	get _facebookBrowserIdChannel() {
		return {
			property: _n,
			persistenceKey: vn,
			cookieName: "_fbp",
			pattern: Ho,
			register: (e, t) => this.persistence?.register({ [vn]: {
				value: e,
				delivered: t
			} }),
			unregister: () => this.persistence?.unregister(vn)
		};
	}
	_getPersistedMetaIdentifier(e) {
		var t = this.persistence?.get_property(e.persistenceKey);
		return V(t) && e.pattern.test(t) ? {
			value: t,
			delivered: !1
		} : z(t) && V(t.value) && e.pattern.test(t.value) ? {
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
		if (this.config.save_campaign_params && !this._inCookielessMode()) {
			var t = Tr(e.cookieName);
			return V(t) && e.pattern.test(t) ? t : void 0;
		}
	}
	_updateFacebookClickId(e, t, n, r) {
		if (this.persistence) {
			var i = this._facebookClickIdChannel, a = this._getPersistedMetaIdentifier(i);
			if (!r) {
				if (n) return V(t) && Vo.test(t) ? this._storeMetaIdentifier(i, t, a) : void i.unregister();
				var o = V(e) && Bo.test(e) ? e : void 0, s = this._readMetaCookie(i);
				return s && ((e, t, n) => {
					var r = e.split(".");
					if (t) return r[3] === t;
					if (!n) return !0;
					var i = n.value.split(".");
					return r[3] === i[3] || Number(r[2]) > Number(i[2]);
				})(s, o, a) ? this._storeMetaIdentifier(i, s, a) : o ? a?.value.split(".")[3] === o ? {
					value: a.value,
					pending: !a.delivered
				} : this._storeMetaIdentifier(i, "fb.1." + Date.now() + "." + o, a) : a ? {
					value: a.value,
					pending: !a.delivered
				} : void 0;
			}
			i.unregister();
		}
	}
	_updateFacebookBrowserId(e, t, n) {
		if (this.persistence) {
			var r = this._facebookBrowserIdChannel, i = this._getPersistedMetaIdentifier(r);
			if (!n) {
				if (t) return V(e) && Ho.test(e) ? this._storeMetaIdentifier(r, e, i) : void r.unregister();
				var a = this._readMetaCookie(r);
				return a ? this._storeMetaIdentifier(r, a, i) : i ? {
					value: i.value,
					pending: !i.delivered
				} : void 0;
			}
			r.unregister();
		}
	}
	_markMetaIdentifiersDelivered(e) {
		if (this.persistence) {
			var t = (e) => {
				var t = e.value, n = this._getPersistedMetaIdentifier(e.channel);
				return n?.value === t && !n.delivered;
			}, n = e.filter(t);
			n.length && (this.persistence.refreshMetaIdentifiers(), n.filter(t).forEach((e) => e.channel.register(e.value, !0)));
		}
	}
	capture(e, t, n) {
		return this._captureEvent(e, t, n);
	}
	_captureEvent(e, t, n, r) {
		var a, o, s, c, l, u, d, f;
		if (this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue) {
			if (this.is_capturing()) {
				if (!B(e) && V(e)) {
					if (this._syncCookielessIdentity(), e !== "$snapshot" || !this._inCookielessMode()) {
						var p = !this.config.opt_out_useragent_filter && this._is_bot();
						if (p && !this.config.__preview_capture_bot_pageviews) return this._botFilterWarned || (this._botFilterWarned = !0, console.warn("[PostHog.js] Events are being dropped because the user agent looks like a bot. Set `opt_out_useragent_filter: true` to capture them, e.g. in end-to-end tests. Note that logs from `captureLog` are not subject to this filter.")), void W.info("Event \"" + e + "\" was not captured because the user agent looks like a bot. Set `opt_out_useragent_filter: true` to capture it.");
						var m = n != null && n.skip_client_rate_limiting ? void 0 : this.rateLimiter.clientRateLimitContext();
						if (m != null && m.isRateLimited) W.critical("This capture call is ignored due to client rate limiting.");
						else {
							t != null && t.$current_url && !V(t?.$current_url) && (W.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), t == null || delete t.$current_url), e !== "$exception" || n != null && n._originatedFromCaptureException || W.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.persistence.syncCookieProperties();
							var h = this._processCookieIdentityChange();
							if (!r || !h || this.persistence.get_property("$user_state") !== "anonymous") {
								var g;
								this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (g = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
								var _ = /* @__PURE__ */ new Date(), v = n?.timestamp || _, y = jt(n?.uuid, Ar);
								r && !0 === r.$process_person_profile && this._hasPersonProcessing() && this._requirePersonProcessing("_calculate_event_properties");
								var b = {
									uuid: y,
									event: e,
									properties: r ?? this._calculateEventProperties(e, t || {}, v, y, !1, !0)
								}, x = (a = this.featureFlags) == null || a.flagEventCapture == null ? void 0 : a.flagEventCapture(t);
								if (!x || (G(x.omit, (e) => {
									delete b.properties[e];
								}), !1 !== (x.resolved == null ? void 0 : x.resolved(b.properties)))) {
									e === "$pageview" && this.config.__preview_capture_bot_pageviews && p && (b.event = "$bot_pageview", b.properties.$browser_type = "bot"), m && (b.properties.$lib_rate_limit_remaining_tokens = m.remainingTokens);
									var S = e === "$feature_flag_called" && !1 === b.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
									n != null && n.$set && !S && (b.$set = n?.$set);
									var C = z(t?.$set) ? t.$set : void 0, w = L(t?.$unset) ? t.$unset : [], T = n?.$unset || [], E = (e) => {
										var t, r = !(n == null || !n.$set) && e in n.$set;
										return {
											hasProvided: r || !!C && e in C,
											provided: r ? n == null || (t = n.$set) == null ? void 0 : t[e] : C?.[e],
											unset: w.indexOf(e) !== -1 || T.indexOf(e) !== -1
										};
									};
									this.persistence.refreshMetaIdentifiersBeforeCapture();
									var D = E(hn), O = E(_n), k = [{
										channel: this._facebookClickIdChannel,
										hasProvided: D.hasProvided,
										update: this._updateFacebookClickId(g?.fbclid, D.provided, D.hasProvided, D.unset)
									}, {
										channel: this._facebookBrowserIdChannel,
										hasProvided: O.hasProvided,
										update: this._updateFacebookBrowserId(O.provided, O.hasProvided, O.unset)
									}];
									for (var A of k) {
										var j = A.channel, M = A.update;
										M && !0 === b.properties.$process_person_profile && M.pending && !A.hasProvided && !S && (b.$set = i({ [j.property]: M.value }, b.$set));
									}
									var N = n?.$unset;
									N && (b.$unset = N);
									var P = S || r && !1 === b.properties.$process_person_profile ? void 0 : this._calculate_set_once_properties(n?.$set_once, e !== rr, e === nr);
									if (P && (b.$set_once = P), n != null && n._noTruncate || (l = this.config.properties_string_max_length, u = b, d = (e) => V(e) ? e.slice(0, l) : e, f = /* @__PURE__ */ new Set(), b = function e(t, n) {
										if (t !== Object(t)) return d ? d(t) : t;
										if (!f.has(t)) {
											var r;
											if (f.add(t), L(t)) r = [], gr(t, (t) => {
												r.push(e(t));
											});
											else {
												var i = {};
												G(xe(t) ? yr(t) : t, (t, n) => {
													f.has(t) || (i[n] = e(t, n));
												}), r = i;
											}
											return r;
										}
									}(u)), b.timestamp = v, B(n?.timestamp) || (b.properties.$event_time_override_provided = !0, b.properties.$event_time_override_system_time = _), S && (b.properties = function(e, t) {
										t === void 0 && (t = []);
										var n = {}, r = (t) => {
											e[t] !== void 0 && (n[t] = e[t]);
										};
										return ir.forEach(r), t.forEach(r), n;
									}(b.properties, x ? Uo.concat(x.keep) : Uo)), e === Ui.DISMISSED || e === Ui.SENT) {
										var ee = t?.[Wi.SURVEY_ID], te = t?.[Wi.SURVEY_ITERATION];
										((e) => {
											try {
												var t = ((e) => ((e, t) => "seenSurvey_" + function(e) {
													return e.current_iteration && e.current_iteration > 0 ? e.id + "_" + e.current_iteration : e.id;
												}(t))(0, e))(e);
												if (localStorage.getItem(t)) return;
												localStorage.setItem(t, "true");
											} catch (e) {
												_o.error("Failed to persist survey seen state", e);
											}
										})({
											id: ee,
											current_iteration: te
										}), b.$set = i({}, b.$set, { [Ft({
											id: ee,
											current_iteration: te
										}, e === Ui.SENT ? "responded" : "dismissed")]: !0 });
									} else e === Ui.SHOWN && (b.$set = i({}, b.$set, { [Wi.SURVEY_LAST_SEEN_DATE]: (/* @__PURE__ */ new Date()).toISOString() }));
									if (e === qi.SHOWN) {
										var ne = t?.[Ji.TOUR_TYPE];
										ne && (b.$set = i({}, b.$set, { [Ji.TOUR_LAST_SEEN_DATE + "/" + ne]: (/* @__PURE__ */ new Date()).toISOString() }));
									}
									var re = i({}, b.properties.$set, b.$set), ie = this.persistence.get_property("$stored_person_properties") || {};
									if (Object.keys(re).some((e) => ie[e] !== re[e]) && this.setPersonPropertiesForFlags(re), !he(this.config.before_send)) {
										var ae = this._runBeforeSend(b, x?.failed);
										if (!ae) return;
										(b = ae).uuid = jt(b.uuid, Ar);
									}
									if (e === "$$heatmap" && (o = this.heatmaps) != null && o.filterHeatmapEvent) {
										var F = this.heatmaps.filterHeatmapEvent(b);
										if (!F) return;
										b = F;
									}
									this.sessionRecording && !this.sessionRecording.isReplayOff && !this._replayDebugPropertiesPaused && zo(e) && (this._replayDebugPropertiesPaused = !0, setTimeout(() => this._replayDebugPropertiesPaused = !1, 3e4));
									var oe = [];
									k.forEach((e) => {
										var t = e.channel, n = e.update, r = b.$set?.[t.property] ?? (z(b.properties?.$set) ? b.properties.$set[t.property] : void 0);
										n != null && n.pending && r === n.value && oe.push({
											channel: t,
											value: n.value
										});
									}), this._internalEventEmitter.emit("eventCaptured", b);
									var se, ce = n?._url ?? this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint), I = n?._batchKey === "recordings" || /\/s\/(?:\?|$)/.test(ce), le = i({
										method: "POST",
										url: ce,
										data: b,
										compression: "best-available",
										preferSyncCompression: n?.send_instantly,
										timestampMode: I ? "body" : "capture-body",
										batchKey: n?._batchKey
									}, I && (s = b.properties) != null && s.$session_id ? { batchGroup: b.properties.$session_id + (b.properties.$window_id ? "-" + b.properties.$window_id : "") } : {}, n != null && n.transport ? { transport: n.transport } : {}, oe.length ? {
										fireCallbackOnDrop: !0,
										callback: (e) => {
											e.statusCode >= 200 && 300 > e.statusCode && this._markMetaIdentifiersDelivered(oe);
										}
									} : {});
									return !this.config.request_batching || n && (n == null || !n._batchKey) || n != null && n.send_instantly ? (!le.transport && !le.callback && pe(this.config.request_headers ?? {}) && this._isPageUnloading && (se = "sendBeacon"), this._send_retriable_request(le, se)) : this._requestQueue.enqueue(le), (c = this.featureFlags) == null || c.sendFlagCallsPendingCapture(), b;
								}
							}
						}
					}
				} else W.error("No event name provided to posthog.capture");
			} else W.info("Event \"" + e + "\" was not captured because capturing is disabled (opted out or consent pending).");
		} else W.uninitializedWarning("posthog.capture");
	}
	_addCaptureHook(e) {
		return this.on("eventCaptured", (t) => e(t.event, t));
	}
	getExtension(e) {
		return this._browserClientAdapter?.getExtension(e);
	}
	_getBrowserClientAdapter() {
		return this._browserClientAdapter ??= new Do(this);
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
	_calculateEventProperties(e, t, n, r, a, o) {
		if (o === void 0 && (o = !1), n ||= /* @__PURE__ */ new Date(), !this.persistence || !this.sessionPersistence) return t;
		this._syncCookielessIdentity(), o || (this.persistence.syncCookieProperties(), this._processCookieIdentityChange());
		var c = a ? void 0 : this.persistence.remove_event_timer(e), u = i({}, t);
		if (u.token = this.config.token, u.$config_defaults = this.config.defaults === "latest" ? Go : this.config.defaults, this._inCookielessMode() && (u[Gn] = !0), e === "$snapshot") {
			var d = i({}, this.persistence.properties(), this.sessionPersistence.properties());
			return u.distinct_id = d.distinct_id, (!V(u.distinct_id) && !ge(u.distinct_id) || me(u.distinct_id)) && W.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), u;
		}
		var m, h, g = function(e, t, n, r) {
			var i, a, o;
			if (r === void 0 && (r = !1), !v) return {};
			var c, u = e ? [...mi, ...t || []] : [], d = function(e) {
				for (var t = 0; Et.length > t; t++) {
					var n = Et[t], r = n[1], i = n[0].exec(e), a = i && (R(r) ? r(i, e) : r);
					if (a) return a;
				}
				return ["", ""];
			}(v), f = d[0], m = d[1], h = function(e) {
				for (var t = 0; kt.length > t; t++) {
					var n = kt[t], r = n[1], i = n[2], a = e.match(n[0]);
					if (a) return [r, (i && e.match(i) || a)?.[1] || ""];
				}
				return ["", ""];
			}(v), g = h[0], _ = h[1], y = (c = "u" > typeof navigator ? navigator : void 0) != null && c.brave ? { brave: !0 } : {}, b = {};
			B(n) || (b.detectGoogleSearchApp = n);
			var x = {}, S = (i = navigator) == null || (i = i.userAgentData) == null ? void 0 : i.platform, C = navigator?.maxTouchPoints, w = l == null || (a = l.screen) == null ? void 0 : a.width, T = l == null || (o = l.screen) == null ? void 0 : o.height, E = l?.devicePixelRatio;
			B(S) || (x.userAgentDataPlatform = S), B(C) || (x.maxTouchPoints = C), B(w) || (x.screenWidth = w), B(T) || (x.screenHeight = T), B(E) || (x.devicePixelRatio = E);
			var D, O, k, A, j = K(vr({
				$os: f,
				$os_version: m,
				$browser: Ct(v, navigator.vendor, y, b),
				$webview_app: g,
				$webview_app_version: _,
				$device: Dt(v),
				$device_type: (O = v, k = x, A = Dt(O), A === Ne || A === Me || A === "Kobo" || A === "Kindle Fire" || A === tt ? je : A === Ke || A === Je || A === qe || A === et ? "Console" : A === Pe ? "Wearable" : A ? ke : k?.userAgentDataPlatform === "Android" && (k?.maxTouchPoints ?? 0) > 0 ? 600 > Math.min(k?.screenWidth ?? 0, k?.screenHeight ?? 0) / (k?.devicePixelRatio ?? 1) ? ke : je : "Desktop"),
				$timezone: li(),
				$timezone_offset: Oi()
			}), {
				$current_url: hi(r ? Nt(p?.href) : p?.href, u, di),
				$host: p?.host,
				$pathname: p?.pathname,
				$raw_user_agent: v.length > 1e3 ? v.substring(0, 997) + "..." : v,
				$browser_version: Tt(v, navigator.vendor, y, b),
				$browser_language: Ci(),
				$browser_language_prefix: (D = Ci(), typeof D == "string" ? D.split("-")[0] : void 0),
				$screen_height: l?.screen.height,
				$screen_width: l?.screen.width,
				$viewport_height: l?.innerHeight,
				$viewport_width: l?.innerWidth,
				$lib: s.LIB_NAME,
				$lib_version: s.LIB_VERSION,
				$insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
				$time: Date.now() / 1e3
			});
			return s.SDK_DIST_CHANNEL && (j.$sdk_dist_channel = s.SDK_DIST_CHANNEL), j;
		}(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
		if (this.sessionManager) {
			var _ = this.sessionManager.checkAndGetSessionAndWindowId(a, n.getTime(), !0), y = _.windowId;
			u.$session_id = _.sessionId, u.$window_id = y;
		}
		this.sessionPropsManager && K(u, this.sessionPropsManager.getSessionProps());
		try {
			if (this.sessionRecording) {
				var b = this.sessionRecording.sdkDebugProperties, x = !this._replayDebugPropertiesPaused && zo(e);
				for (var S in b) (x || I(Lo, S)) && (u[S] = b[S]);
			}
			m = this._retryQueue?.length;
		} catch (e) {
			u.$sdk_debug_error_capturing_properties = String(e);
		}
		if (this.requestRouter.region === fo && (u.$lib_custom_api_host = this.config.api_host), h = e !== "$pageview" || a ? e !== "$pageleave" || a ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(n) : this.pageViewManager.doPageView(n, r), u = K(u, h), e === "$pageview" && f && (u.title = f.title), !B(c)) {
			var C = n.getTime() - c;
			u.$duration = parseFloat((C / 1e3).toFixed(3));
		}
		v && this.config.opt_out_useragent_filter && (u.$browser_type = this._is_bot() ? "bot" : "browser");
		var w = this.persistence.properties(), T = this.sessionPersistence.properties(), E = u.$groups, D = w.$groups;
		z(E) && !pe(E) && (u.$groups = i({}, z(D) ? D : {}, E)), G(["$referrer", "$referring_domain"], (e) => {
			e in w && delete T[e];
		});
		var O = {};
		if (this._extensionEventPropertyProducers.length > 0) for (var k of this._extensionEventPropertyProducers.slice()) try {
			K(O, k());
		} catch (e) {
			W.error("Failed to produce browser extension event properties", e);
		}
		u = K({}, g, w, T, i({}, O, u)), m ? u.$sdk_debug_retry_queue_size = m : delete u.$sdk_debug_retry_queue_size, u.$is_identified = this._isIdentified(), L(this.config.property_denylist) ? G(this.config.property_denylist, function(e) {
			delete u[e];
		}) : W.error(Io + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
		var A = this.config.sanitize_properties;
		A && (W.error(Fo), u = A(u, e));
		var j = this._hasPersonProcessing();
		return u.$process_person_profile = j, j && !a && this._requirePersonProcessing("_calculate_event_properties"), u;
	}
	_calculate_set_once_properties(e, t, n) {
		if (t === void 0 && (t = !0), n === void 0 && (n = !1), !this.persistence || !this._hasPersonProcessing() || this._personProcessingSetOncePropertiesSent && !n) return e;
		var r = K({}, this.persistence.get_initial_props(), this.sessionPropsManager?.getSetOnceProps() || {}, e || {}), i = this.config.sanitize_properties;
		return i && (W.error(Fo), r = i(r, "$set_once")), t && (this._personProcessingSetOncePropertiesSent = !0), pe(r) ? void 0 : r;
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
			if (this.config.persistence === "memory" || (e = this.sessionPersistence) != null && e._disabled || !Y._is_supported()) Y._remove(this._sessionRegisteredPropertiesStorageKey);
			else {
				var t = [];
				this._sessionRegisteredPropKeys.forEach((e) => t.push(e)), t.length > 0 ? this._sessionRegisteredPropKeysUnsaved = !Y._set(this._sessionRegisteredPropertiesStorageKey, t) : Y._remove(this._sessionRegisteredPropertiesStorageKey);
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
			error: No
		}), () => {});
	}
	onSessionId(e) {
		return this.sessionManager?.onSessionId(e) ?? (() => {});
	}
	getSurveys(e, t) {
		t === void 0 && (t = !1), this.surveys ? this.surveys.getSurveys(e, t) : e([], {
			isLoaded: !1,
			error: No
		});
	}
	getActiveMatchingSurveys(e, t) {
		t === void 0 && (t = !1), this.surveys ? this.surveys.getActiveMatchingSurveys(e, t) : e([], {
			isLoaded: !1,
			error: No
		});
	}
	onActiveMatchingSurveysChanged(e) {
		return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(e) : (e([], {
			isLoaded: !1,
			error: No
		}), () => {});
	}
	renderSurvey(e, t) {
		var n;
		(n = this.surveys) == null || n.renderSurvey(e, t);
	}
	displaySurvey(e, t) {
		var n;
		t === void 0 && (t = vo), (n = this.surveys) == null || n.displaySurvey(e, t);
	}
	cancelPendingSurvey(e) {
		var t;
		(t = this.surveys) == null || t.cancelPendingSurvey(e);
	}
	canRenderSurvey(e) {
		return this.surveys?.canRenderSurvey(e) ?? {
			visible: !1,
			disabledReason: No
		};
	}
	canRenderSurveyAsync(e, t) {
		return t === void 0 && (t = !1), this.surveys?.canRenderSurveyAsync(e, t) ?? Promise.resolve({
			visible: !1,
			disabledReason: No
		});
	}
	_hasValidDistinctId() {
		var e = this.get_distinct_id();
		return ge(e) ? isFinite(e) : !(!V(e) || me(e)) && (e === "$posthog_cookieless" ? this._inCookielessMode() : !jo(e));
	}
	_getValidStoredDeviceId() {
		var e = this.get_property("$device_id");
		return V(e) && !me(e) ? e : void 0;
	}
	_validateIdentifyId(e) {
		return !e || me(e) ? (W.critical("Unique user id has not been set in posthog.identify"), !1) : e === "$posthog_cookieless" ? (W.critical("The string \"" + e + "\" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value."), !1) : !jo(e) || (W.critical("The string \"" + e + "\" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string."), !1);
	}
	identify(e, t, n) {
		if (!this.__loaded || !this.persistence) return W.uninitializedWarning("posthog.identify");
		if (ge(e) && (e = e.toString(), W.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), this._validateIdentifyId(e) && this._requirePersonProcessing("posthog.identify")) {
			this._syncCookielessIdentity();
			var r = this.get_distinct_id(), i = this.persistence.syncCookieProperties() && this.get_distinct_id() !== r, a = this._processCookieIdentityChange(!1), o = this.persistence._beginCookieSyncSuppression(), s = !1;
			try {
				var c, l = this.get_distinct_id();
				this.register({ $user_id: e }), this.get_property("$device_id") || this.register_once({
					$had_persisted_distinct_id: !0,
					$device_id: l
				}, ""), e !== l && e !== this.get_property("__alias") && (this.unregister(pn), this.register({ distinct_id: e }));
				var u = (this.persistence.get_property("$user_state") || "anonymous") === Xn, d = e !== l, f = !d && u;
				if (d && !u && ((c = this.sessionRecording) == null || c.discardHeldDataOnStop()), d && u) {
					var p, m = this.config.reuseAnonymousId ? { distinct_id: e } : {
						distinct_id: e,
						$anon_distinct_id: l
					};
					this.persistence.set_property(U, Zn), this.setPersonPropertiesForFlags({
						$set: t || {},
						$set_once: n || {}
					}, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", m, {
						$set: t || {},
						$set_once: n || {}
					}) && (this._cachedPersonProperties = lo(e, t, n)), (p = this.featureFlags) == null || p.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : l);
				} else if (f) {
					this.persistence.set_property(U, Zn);
					var h = t || {}, g = n || {};
					this.setPersonPropertiesForFlags({
						$set: h,
						$set_once: g
					}, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
						$set: h,
						$set_once: g
					}) && (this._cachedPersonProperties = lo(e, t, n));
				} else (t || n) && this.setPersonProperties(t, n);
				d || i || a ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(M)) : f && (t || n) && this.reloadFeatureFlags(), s = !0;
			} finally {
				o && this.persistence._endCookieSyncSuppression(s);
			}
		}
	}
	setPersonProperties(e, t) {
		if ((e || t) && this._requirePersonProcessing("posthog.setPersonProperties")) {
			var n = lo(this.get_distinct_id(), e, t);
			this._cachedPersonProperties === n ? W.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.") : (this.setPersonPropertiesForFlags({
				$set: e || {},
				$set_once: t || {}
			}, !0), this.capture("$set", {
				$set: e || {},
				$set_once: t || {}
			}) && (this._cachedPersonProperties = n));
		}
	}
	unsetPersonProperties(e) {
		var t, n = (L(e) ? e : [e]).filter((e) => V(e) && e.length > 0);
		n.length !== 0 && this._requirePersonProcessing("posthog.unsetPersonProperties") && ((t = this.featureFlags) == null || t.unsetPersonPropertiesForFlags(n, !0), this.capture("$set", { $unset: n }), this._cachedPersonProperties = null);
	}
	group(e, t, n) {
		var r;
		if (e && t) {
			(r = this.persistence) == null || r.syncCookieProperties(), this._processCookieIdentityChange();
			var a = this.getGroups(), o = a[e] !== t;
			if (o && this.resetGroupPropertiesForFlags(e), this.register({ $groups: i({}, a, { [e]: t }) }), (o || n) && this._hasPersonProcessing()) {
				var s = {
					$group_type: e,
					$group_key: t
				};
				n && (s.$group_set = n), this.capture(rr, s);
			}
			n && this.setGroupPropertiesForFlags({ [e]: n }), o && !n && this.reloadFeatureFlags();
		} else W.error("posthog.group requires a group type and group key");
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
		var t = ve(e) ? e : e?.resetDeviceID, n = ve(e) || e == null ? void 0 : e.bootstrap;
		this._reset(t, !1, n);
	}
	_reset(e, t, n) {
		var r, a, o, s, c;
		if (t === void 0 && (t = !1), W.info("reset"), !this.__loaded) return W.uninitializedWarning("posthog.reset");
		var l = n?.sessionID;
		this.config.bootstrap = n || this._originalUserConfig?.bootstrap || {}, (r = this.featureFlags) == null || r.updateConfig == null || r.updateConfig(this.config, this._shouldDisableFlags());
		var u = this.get_property(dn), d = this.get_property(fn), f = this.get_property(zt);
		(a = this.sessionRecording) == null || a.flushBeforeIdentityReset();
		var p = this.is_capturing(), m = this.has_opted_out_capturing();
		(o = this.exceptionObserver) == null || o.reset(), t || this.consent.reset(), t || !p || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
		var h = (s = this.persistence) == null || s._beginCookieSyncSuppression == null ? void 0 : s._beginCookieSyncSuppression(), g = this._isConsentTransition;
		this._isConsentTransition = g || t;
		var _ = !1;
		try {
			var v, y, b, x, S, C, w, T, E, D, O, k, A;
			if ((v = this.persistence) == null || v.clear(), (y = this.sessionPersistence) == null || y.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), B(f) || (b = this.persistence) == null || b.register({ [zt]: f }), (x = this.surveys) == null || x.reset(), (S = this.featureFlags) == null || S.reset(), (C = this.conversations) == null || C.reset(), (w = this.logs) == null || w.reset(), (T = this.metrics) == null || T.reset(), (E = this.persistence) == null || E.set_property(U, Xn), (D = this.sessionManager) == null || D.resetSessionId(), this._cachedPersonProperties = null, this.config.cookieless_mode === "always") this.register_once({
				distinct_id: Wn,
				$device_id: null
			}, "");
			else {
				var j = this.config.get_device_id(Ar());
				this.register_once({
					distinct_id: j,
					$device_id: e ? j : u
				}, ""), e || B(d) || this.register({ [fn]: d });
			}
			if (this.register({ $last_posthog_reset: (/* @__PURE__ */ new Date()).toISOString() }, 1), n && (n.distinctID && !this._inCookielessMode() && ((A = this.persistence) == null || A.set_property(U, n.isIdentifiedID ? Zn : Xn), this.register({ distinct_id: n.distinctID })), (O = this.featureFlags) == null || O.initialize(), !(he(l) || (k = this.sessionManager) != null && k.setBootstrapSessionId(l, !0)))) {
				var M = i({}, n);
				delete M.sessionID, this.config.bootstrap = M;
			}
			delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, _ = !0;
		} finally {
			var N;
			this._isConsentTransition = g, h && ((N = this.persistence) == null || N._endCookieSyncSuppression == null || N._endCookieSyncSuppression(_));
		}
		this._lastRemoteConfig && ((c = this.conversations) == null || c.onRemoteConfig(this._lastRemoteConfig)), !t && m && this._startReplayIfConsentAllows(), this.reloadFeatureFlags();
	}
	shutdown(e) {
		var t = this;
		return o(function* () {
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
					r && R(r.then) && r.then(void 0, (e) => {
						W.error("Error during shutdown", e);
					});
				} catch (e) {
					W.error("Error during shutdown", e);
				}
			} else W.uninitializedWarning("posthog.shutdown");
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
		return e === this.get_property("$people_distinct_id") ? (W.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (B(t) && (t = this.get_distinct_id()), e === t ? (W.warn("alias matches current distinct_id - skipping api call."), this.identify(e), -1) : (this._register_single(pn, e), this.capture("$create_alias", {
			alias: e,
			distinct_id: t
		}))) : void 0;
	}
	set_config(e) {
		var t = i({}, this.config);
		if (z(e)) {
			var n, r, a, o, s, l, u, d, f, p, m, h, g, _, v = Yo(e);
			K(this.config, v);
			var y = this._is_persistence_disabled();
			if (this.persistence) {
				var b, x, S, C = this.config.persistence === "sessionStorage" || this.config.persistence === "memory";
				C && this.sessionPersistence !== this.persistence && ((x = this.sessionPersistence) == null || x.remove(), (S = this.sessionPersistence) == null || S.destroy()), this.persistence.update_config(this.config, t, y), C ? this.sessionPersistence = this.persistence : this.sessionPersistence === this.persistence ? this.sessionPersistence = new Vi(i({}, this.config, { persistence: "sessionStorage" }), y, !1) : (b = this.sessionPersistence) == null || b.update_config(i({}, this.config, { persistence: "sessionStorage" }), i({}, t, { persistence: "sessionStorage" }), y);
			}
			var w = this._checkLocalStorageForDebug(this.config.debug);
			ve(w) && (this.config.debug = w), ve(this.config.debug) && (this.config.debug ? (c.DEBUG = !0, J._is_supported() && J._set("ph_debug", !0), W.info("set_config", {
				config: e,
				oldConfig: t,
				newConfig: i({}, this.config)
			})) : (c.DEBUG = !1, J._is_supported() && J._remove("ph_debug"))), (n = this.featureFlags) == null || n.updateConfig == null || n.updateConfig(this.config, this._shouldDisableFlags()), (r = this.exceptionObserver) == null || r.onConfigChange(v, t), (a = this.exceptions) == null || a.onConfigChange(), (o = this.metrics) == null || o.onConfigChange(), (s = this.webMCP) == null || s.startIfEnabled(), (l = this.sessionRecording) == null || l.startIfEnabledOrStop(), (u = this.tracingHeaders) == null || u.startIfEnabledOrStop(), (d = this.autocapture) == null || d.startIfEnabled(), (f = this.heatmaps) == null || f.startIfEnabled(), ("capture_pageview" in e || "disable_capture_url_hashes" in e) && ((p = this.historyAutocapture) == null || p.startIfEnabledOrStop()), (m = this.exceptionObserver) == null || m.startIfEnabledOrStop(), (h = this.deadClicksAutocapture) == null || h.startIfEnabledOrStop(), (g = this.surveys) == null || g.loadIfEnabled(), this._sync_opt_out_with_persistence(), (_ = this.externalIntegrations) == null || _.startIfEnabledOrStop(), !t.segment && this.config.segment && this.persistence && ti(this, Ao, !1);
		}
	}
	_overrideSDKInfo(e, t) {
		c.LIB_NAME = e, c.LIB_VERSION = t;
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
	captureException(e, t) {
		try {
			if (!this.exceptions) return;
			var n = this.exceptions.buildProperties(e, {
				handled: !0,
				syntheticException: /* @__PURE__ */ Error("PostHog syntheticException")
			});
			return this.exceptions.sendExceptionEvent(i({}, n, t));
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
		var e = this.config.name ?? Wo;
		return e !== Wo && (e = "posthog." + e), e;
	}
	_isIdentified() {
		return this.persistence?.get_property("$user_state") === "identified" || this.sessionPersistence?.get_property("$user_state") === "identified";
	}
	_hasPersonProcessing() {
		var e, t;
		return !(this.config.person_profiles === "never" || this.config.person_profiles === "identified_only" && !this._isIdentified() && pe(this.getGroups()) && ((e = this.persistence) == null || (e = e.props) == null || !e.__alias) && ((t = this.persistence) == null || (t = t.props) == null || !t.$epp));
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
		return this.config.person_profiles === "never" ? (W.error(e + " was called, but process_person is set to \"never\". This call will be ignored."), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(Un, !0), !0);
	}
	_is_persistence_disabled() {
		if (this.config.cookieless_mode === "always") return !0;
		var e = this.consent.isOptedOut();
		return this.config.disable_persistence || e && !(!this.config.opt_out_persistence_by_default && this.config.cookieless_mode !== "on_reject");
	}
	_sync_opt_out_with_persistence() {
		var e, t, n, r, i, a = this._is_persistence_disabled();
		return this.is_capturing() || ((n = this.logs) == null || n._onOptOut(), (r = this.heatmaps) == null || r.discardPending(), (i = this.exceptionObserver) == null || i.reset()), this.persistence?._disabled !== a && ((e = this.persistence) == null || e.set_disabled(a)), this.sessionPersistence?._disabled !== a && ((t = this.sessionPersistence) == null || t.set_disabled(a)), this._persistSessionRegisteredPropKeys(), a;
	}
	opt_in_capturing(t) {
		var n, r, i, a;
		if (this.config.cookieless_mode !== "always") {
			if (this._inCookielessMode()) {
				var o, s, c;
				(o = this.sessionRecording) == null || o.dispose({ discardBufferedEvents: !0 }), this._reset(!0, !0), (s = this.sessionManager) == null || s.destroy(), (c = this.pageViewManager) == null || c.destroy(), this.sessionManager = new oo(this), this.pageViewManager = new ai(this), this.persistence && (this.sessionPropsManager = new no(this, this.sessionManager, this.persistence));
				var l, u = this.config.__extensionClasses?.sessionRecording ?? e.__defaultExtensionClasses?.sessionRecording;
				u && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new u(this)), this._lastRemoteConfig && ((l = this.sessionRecording) == null || l.onRemoteConfig == null || l.onRemoteConfig(this._lastRemoteConfig)));
			}
			var d, f, p = this.consent.consent === 1;
			p ? this._syncCookielessIdentity() : (n = this.heatmaps) == null || n.discardPending(), this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), (r = this.sessionRecording) == null || r.startIfEnabledOrStop(), this.config.cookieless_mode == "on_reject" && ((d = this.surveys) == null || d.loadIfEnabled(), (f = this.conversations) == null || f.loadIfEnabled()), !p && (B(t?.captureEventName) || t != null && t.captureEventName) && this.capture(t?.captureEventName ?? "$opt_in", t?.captureProperties, { send_instantly: !0 }), (i = this.persistence) == null || i.syncCookieProperties(), this._processCookieIdentityChange(), (a = this.featureFlags) == null || a.sendFlagCallsPendingCapture(), this.config.capture_pageview && this._captureInitialPageview();
		} else W.warn(Mo);
	}
	opt_out_capturing() {
		var e, t;
		if (this.config.cookieless_mode !== "always") {
			if (this.config.cookieless_mode !== "on_reject" && !this.has_opted_out_capturing()) try {
				var n;
				(n = this.sessionRecording) == null || n.stopBeforeOptOut();
			} catch (e) {
				W.error("could not hand over session recording data before opting out", e);
			}
			(e = this.exceptionObserver) == null || e.reset(), this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), this.config.cookieless_mode === "on_reject" ? this._enterCookielessMode() : (t = this.sessionRecording) == null || t.startIfEnabledOrStop();
		} else W.warn(Mo);
	}
	_enterCookielessMode() {
		var e, t, n, r = this.sessionRecording;
		r?.dispose({ discardBufferedEvents: !0 }), (e = this.heatmaps) == null || e.discardPending(), this.get_distinct_id() !== "$posthog_cookieless" && this._reset(!0, !0), this.register({
			distinct_id: Wn,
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
		this.consent.reset(), this._sync_opt_out_with_persistence(), this._startReplayIfConsentAllows();
	}
	_startReplayIfConsentAllows() {
		var e;
		this.has_opted_out_capturing() || (e = this.sessionRecording) == null || e.startIfEnabledOrStop();
	}
	_is_bot() {
		return d ? function(e, t) {
			if (!e) return !1;
			var n = e.userAgent;
			if (n && De(n, t)) return !0;
			try {
				var r = e?.userAgentData;
				if (r != null && r.brands && r.brands.some((e) => De(e?.brand, t))) return !0;
			} catch {}
			return !!e.webdriver;
		}(d, this.config.custom_blocked_useragents) : void 0;
	}
	_captureInitialPageview() {
		f && (f.visibilityState === "visible" ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(er, { title: f.title }, { send_instantly: !0 }), this._visibilityStateListener &&= (f.removeEventListener(ne, this._visibilityStateListener), null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), Sr(f, ne, this._visibilityStateListener)));
	}
	debug(e) {
		!1 === e ? (l?.console.log("You've disabled debug mode."), this.set_config({ debug: !1 })) : (l?.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({ debug: !0 }));
	}
	_shouldDisableFlags() {
		var e = this._originalUserConfig || {};
		return "advanced_disable_flags" in e ? !!e.advanced_disable_flags : !1 === this.config.advanced_disable_flags ? !0 === this.config.advanced_disable_decide ? (W.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(e, t, n, r, i) {
			var a = t in e && !he(e[t]), o = n in e && !he(e[n]);
			return a ? e[t] : !!o && (i && i.warn("Config field '" + n + "' is deprecated. Please use '" + t + "' instead. The old field will be removed in a future major version."), e[n]);
		}(e, "advanced_disable_flags", "advanced_disable_decide", 0, W) : !!this.config.advanced_disable_flags;
	}
	_runBeforeSend(e, t) {
		if (he(this.config.before_send)) return e;
		var n = Object.keys(e.properties ?? {}).filter(be), r = L(this.config.before_send) ? this.config.before_send : [this.config.before_send], i = e;
		for (var a of r) try {
			if (i = a(i), he(i)) {
				var o = "Event '" + e.event + "' was rejected in beforeSend function";
				return ye(e.event) ? W.warn(o + ". This can cause unexpected behavior.") : W.info(o), null;
			}
			i.properties && !pe(i.properties) || W.warn("Event '" + e.event + "' has no properties after beforeSend function, this is likely an error.");
		} catch (n) {
			return W.error("Error in beforeSend function for event '" + e.event + "':", n), t?.(), null;
		}
		for (var s of n) if (i.properties && he(i.properties[s])) return W.warn("Event '" + e.event + "' had its '" + s + "' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped."), null;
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
		var t = ve(e) && !e, n = J._is_supported() && J._get("ph_debug") === "true";
		return !t && (!!n || e);
	}
}, n.__defaultExtensionClasses = {}, n._noopLogger = {
	trace: uo = () => {},
	debug: uo,
	info: uo,
	warn: uo,
	error: uo,
	fatal: uo
}, n);
(function(e, t) {
	for (var n = 0; t.length > n; n++) e.prototype[t[n]] = _r(e.prototype[t[n]]);
})(Zo, ["identify"]);
var Qo = function() {
	c.SDK_DIST_CHANNEL = "npm";
	var e = Oo[Wo] = new Zo();
	return function() {
		function e() {
			e.done || (e.done = !0, Xa = !1, G(Oo, function(e) {
				e._dom_loaded();
			}));
		}
		f != null && f.addEventListener ? f.readyState === "complete" ? e() : Sr(f, "DOMContentLoaded", e, { capture: !1 }) : l && W.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized");
	}(), e;
}();
// src/modules/analytics/posthog.js
function $o(e, t) {
	Qo.capture(e, t);
}
function es() {
	try {
		Qo.init("phc_rlYc31x7Pvbc1XzLuePdrHh1JIFq4ClkniLjoqs0V1N", {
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
function ts() {
	typeof window.self == "string" && (e(), window.self = window), es();
}
export { ts as n, $o as t };

//# sourceMappingURL=posthog-DgxITdVm.js.map