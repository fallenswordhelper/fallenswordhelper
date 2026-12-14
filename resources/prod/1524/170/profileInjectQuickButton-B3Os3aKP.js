import { $ as e, B as t, F as n, G as r, H as i, L as a, St as o, W as s, _t as c, at as l, d as u, gt as d, nt as f, q as p, vt as ee, w as m, y as h } from "./disclose-version-VpsR00ry.js";
import { t as g } from "./querySelector-BqTxtTyp.js";
import "./legacy-BfNyd5X_.js";
import { t as _ } from "./sendEvent-DH5ZvYwi.js";
import { t as v } from "./currentGuildId-DtMabCH6.js";
import { t as y } from "./joinGroups-0wKxzWlo.js";
import { t as b } from "./navigateTo-CqfAPPm8.js";
import { t as x } from "./openQuickBuffById-B0n-Bt1M.js";
import { t as S } from "./playerId-l1HJJFYQ.js";
import { t as C } from "./calf-CFMXEH_H.js";
import { At as w, Dt as T, at as E, l as D } from "./constants-U9rLdBPe.js";
import { t as O } from "./getUrlParameter-B_W3RTHs.js";
import { t as k } from "./getValue-BptaB3YA.js";
import { t as A } from "./system-BuxcID9h.js";
import { t as j } from "./getIsOwnGuild-qDQcD7KE.js";
import { t as M } from "./getPlayerName-CWvM--63.js";
// src/modules/profile/profileInjectQuickButton/QuickButtons.svelte
var N = i("<button class=\"fshTempleThree svelte-1a8agm3\" type=\"button\">&nbsp;</button>"), P = i("<button type=\"button\" class=\"svelte-1a8agm3\">&nbsp;</button>"), F = i("<div class=\"svelte-1a8agm3\"><button class=\"fshQuickBuff svelte-1a8agm3\" type=\"button\">&nbsp;</button> <button class=\"fshJoin svelte-1a8agm3\" type=\"button\">&nbsp;</button> <button class=\"fshGold svelte-1a8agm3\" type=\"button\">&nbsp;</button> <button class=\"fshTempleTwo svelte-1a8agm3\" type=\"button\">&nbsp;</button> <!> <!></div>");
function I(i, a) {
	ee(a, !1);
	let s = C.enableMaxGroupSizeToJoin ? ` < ${C.maxGroupSizeToJoin} Members` : "", g = j(), I = O("player_id") || S(), L = M();
	function R(e) {
		_("profile", "quick button", e);
	}
	function z(e) {
		e.target.blur(), R("quickbuff"), x(I);
	}
	function B() {
		R("join groups"), y();
	}
	function V() {
		R("auctions"), b(`${D}&type=-3&tid=${I}`);
	}
	function H() {
		R("secure trade"), b(`${w}${L}`);
	}
	function U() {
		R("recall items"), b(`${T}${L}`);
	}
	function W() {
		R("rank"), b(`${E}members&subcmd2=changerank&member_id=${I}`);
	}
	u();
	var G = F(), K = f(G), q = l(K, 2), J = l(q, 2), Y = l(J, 2), X = l(Y, 2), Z = (n) => {
		var i = N();
		e(() => h(i, "data-tooltip", `Recall items from ${L ?? ""}`)), r("click", i, U), t(n, i);
	};
	n(X, (e) => {
		g && e(Z);
	});
	var Q = l(X, 2), $ = (n) => {
		var i = P();
		e((e) => {
			m(i, `background-image: url('${A ?? ""}guilds/${e ?? ""}_mini.png');`), h(i, "data-tooltip", `Rank ${L ?? ""}`);
		}, [() => v()]), r("click", i, W), t(n, i);
	}, te = d(() => g && k("showAdmin"));
	n(Q, (e) => {
		p(te) && e($);
	}), o(G), e(() => {
		h(K, "data-tooltip", `Buff ${L ?? ""}`), h(q, "data-tooltip", `Join All Groups${s}`), h(J, "data-tooltip", `Go to ${L ?? ""}'s auctions`), h(Y, "data-tooltip", `Create Secure Trade to ${L ?? ""}`);
	}), r("click", K, z), r("click", q, B), r("click", J, V), r("click", Y, H), t(i, G), c();
}
s(["click"]);
// src/modules/profile/profileInjectQuickButton/profileInjectQuickButton.js
function L(e, t) {
	return a(I, {
		anchor: e,
		target: t
	});
}
function R() {
	let e = g("#profileLeftColumn img[src*=\"/avatars/\"][width=\"200\"]");
	e && (e.parentNode.classList.add("fshRelative"), L(e.nextElementSibling, e.parentNode));
}
export { R as default };

//# sourceMappingURL=profileInjectQuickButton-B3Os3aKP.js.map