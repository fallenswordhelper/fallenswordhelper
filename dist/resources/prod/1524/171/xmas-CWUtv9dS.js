import { t } from "./formatLocalDateTime-CN-1_RNU.js";
import { t as e } from "./formatUtcTimestamp-C5ohK-bB.js";
import { t as n } from "./insertHtmlBeforeEnd-gTIzfWJW.js";
import { t as r } from "./layout-B0yvanw7.js";
// src/modules/points/xmas/xmas.js
function i() {
	"flamedeerData" in window && flamedeerData?.endTime && r() && n(r(), `<div style="color: blue; text-align: center;">
        Ends at: ${e(flamedeerData.endTime)}
        (Local: ${t(/* @__PURE__ */ new Date(flamedeerData.endTime * 1e3))})
      </div>`);
}
export { i as default };

//# sourceMappingURL=xmas-CWUtv9dS.js.map