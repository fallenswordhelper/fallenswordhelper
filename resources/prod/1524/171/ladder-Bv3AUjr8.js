import { t as e } from "./interceptSubmit-D2k79xmv.js";
import { B as t, Ct as s, F, G, H, I, L, V, W, bt as u, ft as d, h, it as p, mt as m, ot as f, q, rt as _, v, vt as y, yt as b } from "./disclose-version-DPjHecZT.js";
import { t as x } from "./indexAjaxData-_I1Qu9UV.js";
import { t as S } from "./indexAjaxDoc-NX5PympK.js";
import { t as C } from "./getApp-PgRPnm4m.js";
import { t as w } from "./all-C4W50BcX.js";
import { t as r } from "./fromEntries-PBgnAI6i.js";
import { t as E } from "./_dataAccess-B1JXdQ9J.js";
import { t as D } from "./settingsView-puKUT8Zc.js";
import { t as O } from "./isArray-PYVr_yCW.js";
import { t as k } from "./querySelector-BqTxtTyp.js";
import { t as A } from "./getValue-CioxCfDY.js";
import { t as j } from "./sendEvent-BICvaXZw.js";
import { t as M } from "./isBoolean-BBT6DI2V.js";
import { t as N } from "./setInnerHtml-0rYBKvhK.js";
import { t as P } from "./setText-BSCZj5zO.js";
import { T } from "./constants-DcTCECZz.js";
import { c, n } from "./now-DlWxc2Pp.js";
import { t as R } from "./outputFormat-CrL-GkIK.js";
// src/modules/app/settings/settings.js
function z(e) {
	return C({
		cmd: "settings",
		...e
	});
}
// src/modules/app/settings/flags.js
function B(e) {
	return z({
		subcmd: "flags",
		flags: e.map((e) => +!!e)
	});
}
// src/modules/_dataAccess/daSettingsFlags.js
var o = [
	"ui_preference_11",
	"ui_preference_15",
	"disable_wordcensor",
	"ui_preference_30",
	"ui_preference_21",
	"ui_preference_33",
	"ui_preference_23"
];
async function a(e) {
	let t = await S({ cmd: "settings" });
	if (!t) return { s: !1 };
	let s = function(e, t) {
		let s = new FormData(e);
		return s.append("pvp_ladder", t), r(s.entries());
	}(t.forms[0], e[0]), F = function(e, t) {
		let s = new FormData(e);
		return o.forEach((e, F) => s.set(e, t[F + 1])), r(s.entries());
	}(t.forms[2], e);
	return await w([s, F].map((e) => x(e))), { s: !0 };
}
// src/modules/app/settings/view.js
function U() {
	return z({ subcmd: "view" });
}
// src/modules/ladder/OptIn.svelte
var l = H("<input type=\"checkbox\"/>"), i = H("<div class=\"svelte-lv89p4\"><span class=\"fshSpinner fshSpinner12 svelte-lv89p4\"></span></div>"), K = H("<td class=\"svelte-lv89p4\"><!></td>"), g = H("<td class=\"svelte-lv89p4\"><div class=\"svelte-lv89p4\"><span class=\"fshSpinner fshSpinner12 svelte-lv89p4\"></span></div></td>"), J = H("<tr><td class=\"svelte-lv89p4\"><span data-tooltip=\"Ticking this box opts you in to the PVP Ladder,\n        unticking it will remove you from the PVP Ladder.\" class=\"svelte-lv89p4\">PvP Ladder Opt-in:</span></td><!></tr>");
function Y(e, H) {
	u(H, !0);
	let L = m(void 0), W = m(void 0);
	function x() {
		d(L, !q(L)), d(W, H.toggleLadder(q(L)), !0), j("ladder", "opt in/out");
	}
	var S = J(), C = f(_(S));
	I(C, async function() {
		d(L, await H.isOnLadder(), !0);
	}, (e) => {
		var s = g();
		t(e, s);
	}, (e) => {
		var H = V(), u = p(H), m = (e) => {
			var F = K(), H = _(F);
			I(H, () => q(W), (e) => {
				var s = i();
				t(e, s);
			}, (e) => {
				var s = l();
				v(s), G("click", s, x), h(s, () => q(L), (e) => d(L, e)), t(e, s);
			}), s(F), t(e, F);
		}, f = y(() => M(q(L)));
		F(u, (e) => {
			q(f) && e(m);
		}), t(e, H);
	}), s(S), t(e, S), b();
}
W(["click"]);
// src/modules/ladder/optInWidget.js
var X = 0;
async function Z() {
	return (X = (await E(U, D))?.r?.flags)?.[0];
}
function Q(e) {
	if (O(X)) return X[0] = e, function(e) {
		return E(B, a, e);
	}(X);
}
// src/modules/ladder/ladder.js
function $() {
	e(), A("trackLadderReset") && function() {
		let e = k("#pCC table");
		if (!e) return;
		let t = e.insertRow(-1);
		(function(e) {
			let t = e.insertCell(-1);
			t.height = 25, P("Last Reset:", t);
		})(t), function(e) {
			let t = e.insertCell(-1);
			t.align = "right", N(function() {
				let e = A(T);
				return e < c() ? "<span class=\"fshLink tip-static\" data-tipped=\"FSH has not seen the last ladder reset.<br>You can find it in your log if you qualified<br>or Tavern Rumours.\">???</span>" : (
				// src/modules/ladder/trackLastReset.js
				function(e) {
					let t = Math.floor((n() - e) / 6e4), s = Math.floor(t / 60);
					return t %= 60, `${R(s, " hours, ") + t} mins`;
				})(e);
			}(), t);
		}(t);
	}(), function() {
		if (!A("optInOnLadderPage")) return;
		let e = k("#pCC table tbody");
		e && function(e) {
			return L(Y, {
				props: {
					toggleLadder: Q,
					isOnLadder: Z
				},
				target: e
			});
		}(e);
	}();
}
export { $ as default };

//# sourceMappingURL=ladder-Bv3AUjr8.js.map