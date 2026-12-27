import { B, Ct as _, F, G, H, L, W, bt as s, d, et as O, ot as u, q, rt as f, vt as p, w, y, yt as g } from "./disclose-version-DPjHecZT.js";
import { t } from "./querySelector-BqTxtTyp.js";
import "./legacy-BdRjAOoW.js";
import { t as v } from "./sendEvent-BICvaXZw.js";
import { t as h } from "./currentGuildId-Dez36reP.js";
import { t as b } from "./joinGroups-9fF04ipe.js";
import { t as x } from "./navigateTo-CqfAPPm8.js";
import { t as S } from "./openQuickBuffById-D1dXkFGG.js";
import { t as C } from "./playerId-Dvy5QRm5.js";
import { t as m } from "./calf-CFMXEH_H.js";
import { At as T, Dt as E, at as D, l } from "./constants-DcTCECZz.js";
import { t as k } from "./getUrlParameter-C7ZlvKsp.js";
import { t as A } from "./getValue-CioxCfDY.js";
import { t as j } from "./system-BuxcID9h.js";
import { t as M } from "./getIsOwnGuild-DSetIN5J.js";
import { t as N } from "./getPlayerName-CmS3H6Rn.js";
// src/modules/profile/profileInjectQuickButton/QuickButtons.svelte
var P = H("<button class=\"fshTempleThree svelte-1a8agm3\" type=\"button\">&nbsp;</button>"), n = H("<button type=\"button\" class=\"svelte-1a8agm3\">&nbsp;</button>"), I = H("<div class=\"svelte-1a8agm3\"><button class=\"fshQuickBuff svelte-1a8agm3\" type=\"button\">&nbsp;</button> <button class=\"fshJoin svelte-1a8agm3\" type=\"button\">&nbsp;</button> <button class=\"fshGold svelte-1a8agm3\" type=\"button\">&nbsp;</button> <button class=\"fshTempleTwo svelte-1a8agm3\" type=\"button\">&nbsp;</button> <!> <!></div>");
function a(H, L) {
	s(L, !1);
	let W = m.enableMaxGroupSizeToJoin ? ` < ${m.maxGroupSizeToJoin} Members` : "", t = M(), a = k("player_id") || C(), R = N();
	function z(B) {
		v("profile", "quick button", B);
	}
	function e() {
		z("recall items"), x(`${E}${R}`);
	}
	function V() {
		z("rank"), x(`${D}members&subcmd2=changerank&member_id=${a}`);
	}
	d();
	var i = I(), U = f(i), o = u(U, 2), r = u(o, 2), K = u(r, 2), c = u(K, 2), J = (_) => {
		var F = P();
		O(() => y(F, "data-tooltip", `Recall items from ${R ?? ""}`)), G("click", F, e), B(_, F);
	};
	F(c, (B) => {
		t && B(J);
	});
	var Y = u(c, 2), X = (_) => {
		var F = n();
		O((B) => {
			w(F, `background-image: url('${j ?? ""}guilds/${B ?? ""}_mini.png');`), y(F, "data-tooltip", `Rank ${R ?? ""}`);
		}, [() => h()]), G("click", F, V), B(_, F);
	}, Z = p(() => t && A("showAdmin"));
	F(Y, (B) => {
		q(Z) && B(X);
	}), _(i), O(() => {
		y(U, "data-tooltip", `Buff ${R ?? ""}`), y(o, "data-tooltip", `Join All Groups${W}`), y(r, "data-tooltip", `Go to ${R ?? ""}'s auctions`), y(K, "data-tooltip", `Create Secure Trade to ${R ?? ""}`);
	}), G("click", U, function(B) {
		B.target.blur(), z("quickbuff"), S(a);
	}), G("click", o, function() {
		z("join groups"), b();
	}), G("click", r, function() {
		z("auctions"), x(`${l}&type=-3&tid=${a}`);
	}), G("click", K, function() {
		z("secure trade"), x(`${T}${R}`);
	}), B(H, i), g();
}
W(["click"]);
function R() {
	let B = t("#profileLeftColumn img[src*=\"/avatars/\"][width=\"200\"]");
	B && (B.parentNode.classList.add("fshRelative"), (
	// src/modules/profile/profileInjectQuickButton/profileInjectQuickButton.js
	function(B, _) {
		return L(a, {
			anchor: B,
			target: _
		});
	})(B.nextElementSibling, B.parentNode));
}
export { R as default };

//# sourceMappingURL=profileInjectQuickButton-LCgXn-iH.js.map