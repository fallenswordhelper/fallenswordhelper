import { t as e } from "./interceptSubmit-CS7vQUOT.js";
import { B as t, F as n, G as r, H as i, I as a, L as o, St as s, V as c, W as l, _t as u, at as d, dt as f, gt as p, h as m, nt as h, pt as g, q as _, rt as v, v as ee, vt as y } from "./disclose-version-VpsR00ry.js";
import { t as b } from "./indexAjaxData-1q3hX08j.js";
import { t as x } from "./indexAjaxDoc-BLNvX20q.js";
import { t as S } from "./getApp-DxlUV0qI.js";
import { t as C } from "./all-C4W50BcX.js";
import { t as w } from "./fromEntries-COvL1suy.js";
import { t as T } from "./_dataAccess-B1JXdQ9J.js";
import { t as E } from "./settingsView-BoUiDcjM.js";
import { t as D } from "./isArray-PYVr_yCW.js";
import { t as O } from "./querySelector-BqTxtTyp.js";
import { t as k } from "./getValue-BptaB3YA.js";
import { t as A } from "./sendEvent-PavwS0SR.js";
import { t as j } from "./isBoolean-BBT6DI2V.js";
import { t as M } from "./setInnerHtml-0rYBKvhK.js";
import { t as N } from "./setText-BSCZj5zO.js";
import { T as P } from "./constants-U9rLdBPe.js";
import { c as F, n as I } from "./now-DlWxc2Pp.js";
import { t as L } from "./outputFormat-CrL-GkIK.js";
// src/modules/app/settings/settings.js
function R(e) {
	return S({
		cmd: "settings",
		...e
	});
}
// src/modules/app/settings/flags.js
function z(e) {
	return R({
		subcmd: "flags",
		flags: e.map((e) => +!!e)
	});
}
// src/modules/_dataAccess/daSettingsFlags.js
var B = [
	"ui_preference_11",
	"ui_preference_15",
	"disable_wordcensor",
	"ui_preference_30",
	"ui_preference_21",
	"ui_preference_33",
	"ui_preference_23"
];
function V(e, t) {
	let n = new FormData(e);
	return n.append("pvp_ladder", t), w(n.entries());
}
function H(e, t) {
	let n = new FormData(e);
	return B.forEach((e, r) => n.set(e, t[r + 1])), w(n.entries());
}
async function U(e) {
	let t = await x({ cmd: "settings" });
	if (!t) return { s: !1 };
	let n = V(t.forms[0], e[0]), r = H(t.forms[2], e);
	return await C([n, r].map((e) => b(e))), { s: !0 };
}
function W(e) {
	return T(z, U, e);
}
// src/modules/app/settings/view.js
function te() {
	return R({ subcmd: "view" });
}
// src/modules/_dataAccess/daSettingsView.js
function G() {
	return T(te, E);
}
// src/modules/ladder/OptIn.svelte
var K = i("<input type=\"checkbox\"/>"), q = i("<div class=\"svelte-lv89p4\"><span class=\"fshSpinner fshSpinner12 svelte-lv89p4\"></span></div>"), J = i("<td class=\"svelte-lv89p4\"><!></td>"), Y = i("<td class=\"svelte-lv89p4\"><div class=\"svelte-lv89p4\"><span class=\"fshSpinner fshSpinner12 svelte-lv89p4\"></span></div></td>"), X = i("<tr><td class=\"svelte-lv89p4\"><span data-tooltip=\"Ticking this box opts you in to the PVP Ladder,\n        unticking it will remove you from the PVP Ladder.\" class=\"svelte-lv89p4\">PvP Ladder Opt-in:</span></td><!></tr>");
function Z(e, i) {
	y(i, !0);
	let o = g(void 0);
	async function l() {
		f(o, await i.isOnLadder(), !0);
	}
	let b = g(void 0);
	function x() {
		f(o, !_(o)), f(b, i.toggleLadder(_(o)), !0), A("ladder", "opt in/out");
	}
	var S = X(), C = d(h(S));
	a(C, l, (e) => {
		var n = Y();
		t(e, n);
	}, (e) => {
		var i = c(), l = v(i), u = (e) => {
			var n = J(), i = h(n);
			a(i, () => _(b), (e) => {
				var n = q();
				t(e, n);
			}, (e) => {
				var n = K();
				ee(n), r("click", n, x), m(n, () => _(o), (e) => f(o, e)), t(e, n);
			}), s(n), t(e, n);
		}, d = p(() => j(_(o)));
		n(l, (e) => {
			_(d) && e(u);
		}), t(e, i);
	}), s(S), t(e, S), u();
}
l(["click"]);
// src/modules/ladder/optInWidget.js
var Q = 0;
async function ne() {
	return Q = (await G())?.r?.flags, Q?.[0];
}
function re(e) {
	if (D(Q)) return Q[0] = e, W(Q);
}
function ie(e) {
	return o(Z, {
		props: {
			toggleLadder: re,
			isOnLadder: ne
		},
		target: e
	});
}
function ae() {
	if (!k("optInOnLadderPage")) return;
	let e = O("#pCC table tbody");
	e && ie(e);
}
// src/modules/ladder/trackLastReset.js
function oe(e) {
	let t = Math.floor((I() - e) / 6e4), n = Math.floor(t / 60);
	return t %= 60, `${L(n, " hours, ") + t} mins`;
}
function $() {
	let e = k(P);
	return e < F() ? "<span class=\"fshLink tip-static\" data-tipped=\"FSH has not seen the last ladder reset.<br>You can find it in your log if you qualified<br>or Tavern Rumours.\">???</span>" : oe(e);
}
function se(e) {
	let t = e.insertCell(-1);
	t.height = 25, N("Last Reset:", t);
}
function ce(e) {
	let t = e.insertCell(-1);
	t.align = "right", M($(), t);
}
function le() {
	let e = O("#pCC table");
	if (!e) return;
	let t = e.insertRow(-1);
	se(t), ce(t);
}
function ue() {
	k("trackLadderReset") && le();
}
// src/modules/ladder/ladder.js
function de() {
	e(), ue(), ae();
}
export { de as default };

//# sourceMappingURL=ladder-86C1YMmt.js.map