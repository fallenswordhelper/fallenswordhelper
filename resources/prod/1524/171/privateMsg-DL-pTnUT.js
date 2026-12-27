import { t as e } from "./dataRows-Qd_FgmRu.js";
import { t } from "./getTextTrim-CdcfNgkx.js";
import { t as s } from "./insertHtmlBeforeEnd-gTIzfWJW.js";
import { At as r, Nt as i } from "./constants-DcTCECZz.js";
import { t as a } from "./getUrlParameter-C7ZlvKsp.js";
import { t as o } from "./getValue-CioxCfDY.js";
import { n, t as c } from "./addLogColoring-DCmB5tz-.js";
import { t as l } from "./addLogWidgets--3VOROI3.js";
import { t as u } from "./sendEvent-BICvaXZw.js";
import { t as d } from "./classPair-CKIvCSE_.js";
import { t as f } from "./closestTr-D0WlXh9x.js";
import { t as p } from "./getText-BSwwOoYz.js";
import { t as m } from "./onclick-CPLOaS-S.js";
import { t as h } from "./csvSplit-CyR5Tnoy.js";
import { t as g } from "./getPlayerId-DGzWwn3H.js";
import { t as _ } from "./openQuickBuffById-D1dXkFGG.js";
import { t as v } from "./regExpFirstCapture-CngW5js5.js";
import { t as y } from "./toLowerCase-CGmpTCTz.js";
import { t as b } from "./buffObj-DQ6w7N8O.js";
// src/modules/logs/privateMsg/getMsg.js
function x(e) {
	return t(f(e).children[3].childNodes[0]);
}
// src/modules/logs/privateMsg/parseBuffs.js
var S = (e, t) => h(t.nicks).includes(y(e));
function C(e) {
	let t = b.find((t) => S(e, t));
	if (t) return t.id;
}
var w = (e) => h(e).map(C).filter((e) => e).join(";"), T = (e) => g(f(e).children[2].children[0].href), 
// src/modules/logs/privateMsg/interceptLinks.js
E = (e) => p(f(e).children[2].children[0]), D = [
	["pmBuffBtn", function(e) {
		let { target: t } = e;
		_(T(t), function(e) {
			let t = v(/`~(?<buffs>.*)~`/, x(e));
			return t ? w(t) : "";
		}(t)), u("privateMsg", "Buff");
	}],
	["fa-reply", function(e) {
		if (!o("enableChatParsing")) return;
		let { target: t } = e;
		window.openQuickMsgDialog(E(t), "", function(e) {
			let t = x(e);
			return t.length > 140 ? `${t.substring(0, 140)}...` : t;
		}(t)), e.preventDefault(), u("privateMsg", "parseReply");
	}],
	["pmTradeUrl", () => u("privateMsg", "Trade")],
	["pmSecureUrl", () => u("privateMsg", "ST")],
	["pmAttackUrl", () => u("privateMsg", "Attack")],
	["pmIgnoreUrl", () => u("privateMsg", "Ignore")]
];
function O(e) {
	let { target: t } = e, s = D.find((e) => d(t, e));
	s && s[1](e);
}
// src/modules/logs/privateMsg/privateMsg.js
var k = (e) => [t(e.children[2]), e.children[3]];
function A() {
	a("type") === "1" ? (c("PrivateMsg", 1, 6), function() {
		let t = n();
		t && (function(t) {
			o("privateMsgButtons") && e(t, 6, 0).map(k).forEach(([e, t]) => {
				s(t, `&nbsp;&nbsp;[ <button class="pmBuffBtn" type="button">Buff</button> | <a class="pmTradeUrl" href="${i + e}">Send</a> | <a class="pmSecureUrl" href="${r + e}">Trade</a> ]`);
			});
		}(t), l(1), function(e) {
			m(e, O);
		}(t));
	}()) : c("OutBox", 1, 4);
}
export { A as default };

//# sourceMappingURL=privateMsg-DL-pTnUT.js.map