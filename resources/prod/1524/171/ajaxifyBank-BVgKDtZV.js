import { t as e } from "./indexAjaxDoc-NX5PympK.js";
import { t } from "./sendEvent-BICvaXZw.js";
import { t as n } from "./createDiv-BVWB432F.js";
import { t as r } from "./closestTable-_21sCY9o.js";
import { t as i } from "./getElementById-Cbk_S2nL.js";
import { t as a } from "./getText-BSwwOoYz.js";
import { t as o } from "./onclick-CPLOaS-S.js";
import { t as s } from "./partial-Dx0l5SL8.js";
import { t as c } from "./querySelector-BqTxtTyp.js";
import { t as l } from "./querySelectorArray-DJXTmWUP.js";
import { t as u } from "./setText-BSCZj5zO.js";
import { at as d } from "./constants-DcTCECZz.js";
import { t as f } from "./layout-B0yvanw7.js";
// src/modules/bank/ajaxifyBank.js
var p = "#pCC #withdraw_amount", m = "#pCC #deposit_amount", h = "#pCC input[value=\"Deposit\"]";
function g(e) {
	a(l("#pCC b")[e]) === "0" && (c(h).disabled = !0);
}
function _(e, t = document) {
	return c(e === "deposit" ? m : p, t).value;
}
async function v(t, n, o) {
	let s = await e({
		...t.data,
		mode: n,
		amount: o
	});
	if (!s) return;
	let d = i("info-msg", s);
	d && function(e, t, n) {
		(function(e) {
			let t = i("info-msg");
			t ? r(t).replaceWith(e) : f().prepend(e);
		})(n), function(e) {
			let t = Number(_("deposit")), n = Number(_("deposit", e));
			n < t && (c(m).value = n);
		}(t), c(p).value = e.initWithdraw, function(e, t) {
			let n = l(e, t);
			l(e).forEach((e, t) => {
				u(a(n[t]), e);
			});
		}("#statbar-gold, #statbar-gold-tooltip dd, #pCC b", t), g(e.depoPos);
	}(t, s, r(d));
}
function y(e, n, r) {
	r.preventDefault(), t("bank", n), v(e, n, _(n));
}
function b(e) {
	let t = c(e.headSelector);
	t && a(t) === e.headText && function(e) {
		e.appLink && f().append(n({
			classList: "fshCenter",
			innerHTML: `<a href="${d}bank">Go to Guild Bank</a>`
		}));
		let t = c(h), r = c("#pCC input[value=\"Withdraw\"]");
		r && t && (g(e.depoPos), o(t, s(y, e, "deposit")), o(r, s(y, e, "withdraw")));
	}(e);
}
export { b as t };

//# sourceMappingURL=ajaxifyBank-BVgKDtZV.js.map