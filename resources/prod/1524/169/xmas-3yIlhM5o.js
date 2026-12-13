import { t as e } from "./formatLocalDateTime-4iAJdpph.js";
import { t } from "./formatUtcTimestamp-kqDInRAL.js";
import { t as n } from "./insertHtmlBeforeEnd-Dmkf6cti.js";
import { t as r } from "./layout-DMxM2dzA.js";
// src/modules/points/xmas/xmas.js
function i() {
	"flamedeerData" in window && flamedeerData?.endTime && r() && n(r(), `<div style="color: blue; text-align: center;">
        Ends at: ${t(flamedeerData.endTime)}
        (Local: ${e(/* @__PURE__ */ new Date(flamedeerData.endTime * 1e3))})
      </div>`);
}
export { i as default };

//# sourceMappingURL=xmas-3yIlhM5o.js.map