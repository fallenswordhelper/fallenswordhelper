# CLAUDE.md

Guidance for Claude Code when working in this repository.

Fallen Sword Helper (FSH) is a userscript (Tampermonkey/Greasemonkey) that adds features to the Fallen Sword browser game. Hunted Cow (HCS) runs the game. The game's own code is not in this repo, and HCS changes it without notice.

## Game rules (Hunted Cow Terms of Use)

- FSH runs under Hunted Cow's permission for third-party scripts. The Terms of Use forbid automation, or scripts that don't have that permission.
- Every game action must start with a player click or key press.
- No auto-refresh, timed reloads or unattended actions. HCS allows auto-refresh only through external tools, never in FSH.
- Background data fetches for display (for example, sidebar lists) are fine.
- Don't publish security weaknesses in the game. Report them to HCS support.

When testing on a live game account, don't spend anything (gold, FSP, stamina, items, bounty tickets), and don't do anything other players can see, unless the account owner says so for that occasion. Changing FSH settings in your own test browser is fine.

## Commands

- Don't run `npm run dev`, `npm run serve`, `npm run build` or `npm run build:dev`. The maintainer runs these.
  - If `npm run build` ran by accident, revert with `git checkout -- dist/ && git clean -fd dist/`.
  - If `npm run build:dev` ran, follow it with `npm run cleandev`.
- `npm test` runs ESLint and `prettier --check`. It is also the pre-commit hook and the CI step.
- Editors format files on save, but your edits don't go through an editor. Run `npx prettier --write <files>` on the files you changed before committing.
- `npm run knip` finds unused files and dependencies. Treat unused exports as scaffolding and leave them unless told otherwise.

## Workflow

### Fork and upstream

- Contributors work in a fork. `origin` is the fork and `upstream` is `fallenswordhelper/fallenswordhelper`. Get the fork owner from `git remote get-url origin`.
- Issues and PRs live upstream, not in the fork.
- Branch from master with a descriptive name (for example `fix-guild-stamina-nan`).
- Don't commit or push until asked. Changes are tested in the game first, and agreeing on a design point is not approval to commit.
- Open PRs with `gh pr create --repo fallenswordhelper/fallenswordhelper --head <fork-owner>:<branch>`.
- After opening a PR, watch its checks with `gh pr checks <n> --repo fallenswordhelper/fallenswordhelper --watch` in the background, then report the result.
- Upstream squash-merges, and the maintainer usually deletes the remote branch when merging, so `git branch -d` fails afterwards; `git branch -D` is expected.
- "Sync the fork" means: `git fetch upstream`, fast-forward master to `upstream/master`, `git push origin master`, then delete the merged local branch.

### CI checks

- PRs: build (GitHub Actions: `npm ci`, `npm test`, `npm run build`), AppVeyor, SonarCloud, SonarCloud Code Analysis, DeepScan and DeepSource.
- Rules from the analysers that have failed PRs before:
  - For a promise you don't await, write `void fn(); // skipcq: JS-0098`.
  - Read `data-*` attributes through `el.dataset`, not `getAttribute`.
  - `system/fallback.js` (`a || b`) exists to satisfy a DeepSource rule about redundant literals.

### Testing

There are no unit tests. Changes are checked by hand in the live game, with the dev script installed from the Vite dev server (https://localhost:9966). See CONTRIBUTING.md.

- Look at the live page before guessing at the game's DOM or behaviour.
- To fake state, write FSH settings directly in localStorage. Keys are `GM_<name>`, and values carry a type prefix: `B]true`, `N]300`, `S]text`. Defaults are in `src/modules/support/dataObj.json`, and the settings UI is in `src/modules/settings/injectHtml/*.liquid`.
- Browser automation that navigates by URL does a full page load. To reproduce in-place navigation (see below), click links in the game instead.

## How FSH meets the game

- FSH only runs on a full page load: `calfSystem.js` → `chrome/dispatch.js` → `chrome/pageSwitcher/` → a lazy-loaded page module.
- Since game 4.6, the game can swap `#pCC` in place instead of loading a page, which would bypass FSH. The game skips this while `document.querySelector('link[href*="fallenswordhelper"]')` matches. In production that link is FSH's stylesheet; in dev, `common/loadCss.js` adds an inert marker link. Keep "fallenswordhelper" in those URLs.
- So FSH users always get full page loads. FSH's AJAX versions of game actions save them a reload, which is why they are worth keeping.
- Game 4.6 also moved many button actions from `onclick="...id=123"` to delegated handlers on attributes such as `data-fs-post`, `data-fs-confirm`, `data-confirm` and `data-fs-nav`.
  - An FSH click handler on the same element can fire alongside the game's handler. Check for that.
  - Read ids with `common/fsPostParam.js`, which handles both forms.
- Parse URL parameters by name (`system/getCustomUrlParameter.js`, `URLSearchParams`), never by position.
- Add a `sendEvent` (`analytics/sendEvent.js`) to new clickable features, so usage shows up in telemetry.

## Code layout

- Check `src/modules/common/` and `src/modules/system/` for existing helpers before writing new ones.
- Put a pref on the page or feature it controls rather than on the settings page, unless it affects several pages or has nowhere obvious to go.
- `_dataAccess/da*.js` are the data-access functions. Most call the game's JSON API (`app.php`) through `src/modules/app/`.
- `_dataAccess/fallbacks/` scrape the game's HTML pages when `app.php` doesn't provide the data. A fallback is not a `da*`; name and place it accordingly.
- File prefixes: `inject*` changes a page, and `mount*.svelte.js` mounts a Svelte 5 component.

### Modals

Follow this pattern exactly. Other approaches break closing and reopening.

The modal backdrop sets `color-scheme: dark`, so set `color-scheme: light` on modal content that has form controls, or they render dark.

```javascript
// mountModalName.svelte.js
import { mount } from 'svelte';
import ModalNameModal from './ModalNameModal.svelte';

const props = $state({ visible: true }); // $state, or reopening won't work
let thisModal = 0; // singleton

export default function mountModalName() {
  if (thisModal) {
    props.visible = true;
  } else {
    thisModal = mount(ModalNameModal, { props, target: document.body });
  }
}
```

```svelte
<!-- ModalNameModal.svelte -->
<script>
  import sendEvent from '../../analytics/sendEvent';
  import ModalTitled from '../../modal/ModalTitled.svelte';
  import ModalName from './ModalName.svelte';

  let { visible = $bindable(true) } = $props();

  function close() {
    sendEvent('ModalName', 'Close');
    visible = false; // hide it; never call destroy
  }
</script>

<ModalTitled {close} {visible}>
  {#snippet title()}Modal Title{/snippet}
  <ModalName />
</ModalTitled>
```

## Release procedure (maintainers)

Players load the script from GitHub Pages, which is updated by hand. Releases use a second checkout of upstream master next to the fork, at `../master`.

1. Stop the dev server in the fork.
2. In `../master`: `git pull`, then `npm outdated`. Report the updates and wait for the maintainer to say which to install; ask about majors. Install them with `npm install <pkg>@latest ...` (`npm-check` fails on the build global `_CALFJS`). Run `npm test`. Don't run `npm audit fix` unless asked.
   - Hold back Prettier and its plugins (`prettier`, `prettier-plugin-svelte`, `@shopify/prettier-plugin-liquid`) until the rest are installed. If they reformat `.svelte` files, a whitespace change can change what the game shows.
   - Install them, then `npx prettier . --check` lists the files they would change. With the maintainer running the dev server in `../master`, capture each affected area in the game (screenshot and HTML). Then run `npx prettier --write` on the flagged files, capture again and compare.
3. The maintainer runs the dev server in `../master` and checks the game for breakage.
4. Commit directly on master with the message `deps`.
5. The maintainer runs `npm run patch` (or `minor`). It runs the tests, builds, commits `Build x.y.z`, tags and pushes master, which starts CI.
6. When CI is green, run `npm run publish:gh-pages` in `../master`. It checks CI, replaces the old build folders on the gh-pages branch (keeping the previous patch), commits `Build x.y.z` and asks before pushing. `-- --dry-run` checks without pushing; `-- --yes` pushes without asking. GitHub Pages updates in about a minute.
7. The maintainer smoke-tests the installed production script. Settings shows the version as `<major><minor>(<patch>)`, so 15.24.169 shows as `1524(169)`.
8. Sync the fork (see above), then run `npm ci` in it so its packages match the release.
9. The maintainer restarts the dev server in the fork and reinstalls the dev script.
