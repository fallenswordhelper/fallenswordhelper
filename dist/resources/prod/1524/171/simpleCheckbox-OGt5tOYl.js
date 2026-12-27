import { t } from "./fallback-BQWg1ttC.js";
import { t as e } from "./getValue-CioxCfDY.js";
import { t as n } from "./isChecked-Bx18rE35.js";
// src/modules/settings/networkIcon.js
var r = "<span data-tooltip=\"This function retrieves data from the network. Disable this to increase speed\"><img class=\"networkIcon\" src=\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAB3RJTUUH1QgGDTMWk1twEwAAAAlwSFlzAAALEgAACxIB0t1+/AAAAARnQU1BAACxjwv8YQUAAAC8SURBVHjahVPBEcQgCEQnHdmTqUlr0qe16I8cufOiCGZnGCcIy4LEICJwmGgWJ3o0IOCQEqVg9Y4U3CoCHQhvxuPUZEiA3XYkxyI1/6S6R6rke8AlJbkV7u95lleXq3yrdyUjLGxwnifmnHEXY3fJIQSIMcKOZCLgMltrr+1ZWgxp8wi1VrEqxfeFWloYq4wKtOHeBNqeawqmeOnNvfdYSvkbfaeUxP0w/G+k6WsT/xCBc25SuxDsnownEy4u5BHudpMFegAAAABJRU5ErkJggg==\" width=\"16\" height=\"16\" /></span>", i = {
	ajaxifyMoveRecipe: {
		helpTitle: "Ajaxify Move Recipe",
		helpText: "Move recipe without page redirect.",
		network: !0
	},
	collapseHallPosts: {
		helpTitle: "Collapse Hall Posts",
		helpText: "If enabled, will collapse hall posts."
	},
	collapseNewsArchive: {
		helpTitle: "Collapse News Archive",
		helpText: "If enabled, will collapse news archives."
	},
	disableBreakdownPrompts: {
		helpTitle: "Disable Breakdown Prompts",
		helpText: "If enabled, will disable prompts when you breakdown items.<br>NO REFUNDS OR DO-OVERS! Use at own risk."
	},
	disableDestroyPrompts: {
		helpTitle: "Disable Destroy Prompts",
		helpText: "If enabled, will disable prompts when you destroy items.<br>NO REFUNDS OR DO-OVERS! Use at own risk."
	},
	disableQuickWearPrompts: {
		helpTitle: "Disable Use/Ext Prompts",
		helpText: "If enabled, will disable prompts when you Use/Ext items.<br>NO REFUNDS OR DO-OVERS! Use at own risk.",
		title: "Disable Use/Ext<br>Prompts"
	},
	enableGuildActivityTracker: {
		helpTitle: "Enable Guild Activity Tracker",
		helpText: "If enabled, will track guild member activity over time.",
		network: !0,
		title: "Enable Tracker"
	},
	enabledHuntingMode: {
		helpTitle: "Enabled Hunting Mode",
		helpText: "This will determine which list of buffs gets checked on the world screen."
	},
	enableSeTracker: {
		helpTitle: "Enable SE Tracker",
		helpText: "If enabled, will track the last time each SE was killed.<br>This is DIFFERENT from the usual FSH network activity.<br>When this is enabled, if you have ANY game page open in a browser tab it will scan the SE Log every few minutes (5 by default).<br>You do not need auto-refresh for this to work.",
		network: !0
	},
	enableStamBars: {
		helpTitle: "Stamina Bars",
		helpText: "This shows stamina as a coloured bar. It depends on the guild activity tracker to get the data."
	},
	hidePlayerActions: {
		helpTitle: "Hide Player Actions",
		helpText: "If enabled, will hide player actions."
	},
	hideSubLvlCreature: {
		helpTitle: "Hide Sub Level Creatures",
		helpText: "If enabled, will hide creatures that are lower than the current realm level."
	},
	showBuffInfo: {
		helpTitle: "Show Buff Info",
		helpText: "This will show buff info in the action list."
	},
	showCreatureInfo: {
		helpTitle: "Show Creature Info",
		helpText: "This will show the information from the view creature link when you mouseover the link.",
		network: !0
	},
	showHuntingBuffs: {
		helpTitle: "Hunting Buffs",
		helpText: "Customize which buffs are designated as hunting buffs. You must type the full name of each buff, separated by commas. Use the checkbox to enable/disable them."
	},
	showMonsterLog: {
		helpTitle: "Keep Creature Log",
		helpText: "This will show the creature log for each creature you see when you travel.",
		network: !0
	},
	showTitanInfo: {
		helpTitle: "Show Titan Info",
		helpText: "This will show titan info in the action list.",
		network: !0
	},
	compactRanks: {
		helpTitle: "Compact Ranks",
		helpText: "This reduces ranks to a single line with overflow hidden.",
		unstable: !0
	}
};
// src/modules/settings/simpleCheckbox.js
function a(t, e) {
	return `&nbsp;[&nbsp;<span class="fshLink tip-static" data-tipped="<span class='fshHelpTitle'>${t}</span><br><br>${e}">?</span>&nbsp;]`;
}
var o = (t) => t ? "<span class=\"fsh-setting-unstable\" data-tooltip=\"Warning: Causes page instability\"></span>" : "";
function s(e) {
	let { helpText: n, helpTitle: s, network: c, title: l, unstable: u } = i[e];
	return `${c ? r : ""}${o(u)}<label class="fshNoWrap" for="${e}">${t(l, s)}${a(s, n)}:</label>`;
}
function c(t) {
	return s(t) + `<input id="${t}" name="${t}" class="fsh-va-text-bottom" type="checkbox"${function(t) {
		return n(e(t));
	}(t)}>`;
}
export { s as n, c as r, a as t };

//# sourceMappingURL=simpleCheckbox-OGt5tOYl.js.map