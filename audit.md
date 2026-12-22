# Audit: Draggable Content v1.0.1

**Checked:** 2026-12-22 against the bPlugins WP.org Release Checklist (78 rules)
**Root:** `wp-content/plugins/draggable-content/` · **Block:** `b-blocks/draggable` (dynamic: `render.php` + `view.js`)
**Status:** Not ready. 2 🔴 closure-cause fails, 12 🟠 mandatory fails, 2 🟢 recommended fails.

> This file is a working note. Add `audit.md` to `.distignore` so it does not ship.

## How to read this file

- 🔴 = closure cause, 🟠 = mandatory, 🟢 = recommended. Any 🔴 or 🟠 fail blocks release.
- Every issue has: **Where** (file:line), **Problem**, **Fix**, **Safety / test**.
- Section 4 has a tick-box fix order. Section 5 lists what needs a person to check by hand.

---

## 1. Blocking issues

### 1.1 LIC-2 🔴 The built code can't be rebuilt from what ships

**Where**
- `src/Components/Backend/Edit.js:7`: `import ... from '../../../../bpl-tools/utils/functions'`
- `src/Components/Backend/Settings/Settings.js:4-5`: imports `'../../../../../bpl-tools/Advanced'`
- `src/Components/Backend/Settings/General/General.js:2`: imports `bpl-tools/Components`
- `src/Components/Backend/Settings/Style/Style.js:3`: imports `bpl-tools/Components`
- `src/Components/Common/Style.js:1-4`: imports `bpl-tools/utils/data`, `bpl-tools/utils/getCSS`, `bpl-tools/Advanced/generateCSS`
- `build/index.js` (787 KB) and `build/view.js` contain that bpl-tools code.
- `readme.txt`: no Source Code section, no repo, no tag, no folder layout, no build steps.

**Problem:** Reviewers can't rebuild `build/` from the shipped files, because bpl-tools isn't shipped or named.

**Fix:** add to `readme.txt`:
```
== Source Code ==
Readable source is in src/ and on GitHub: https://github.com/bPlugins/draggable-card (tag 1.0.1).
It also needs bPlugins' shared library bpl-tools (https://github.com/bPlugins/bpl-tools, tag vX.Y.Z), cloned as a sibling folder: wp-content/plugins/bpl-tools.
Build: npm install && npm run build
```
- Both repos must be public.
- Make sure `src/` ships (add a `.distignore`, or a `"files"` list in `package.json`).

**Safety / test:** readme only, no runtime risk. Clone both repos at the named tags into a clean folder, run `npm install && npm run build`, and diff the result against `build/`.

---

### 1.2 LIC-3 🔴 No release tag for the plugin or bpl-tools

**Where:** `readme.txt` names no repo, tag or commit. Local bpl-tools is at commit `65a6787` with no tag.

**Fix:**
1. Tag `1.0.1` in the `draggable-card` repo.
2. Tag the bpl-tools commit you build with (a **new** tag; never move an existing one).
3. Name both tags in the Source Code section from 1.1.

**Safety / test:** tags only. Open both tag URLs in a logged-out browser and confirm they load.

---

### 1.3 LIC-7 🟠 Licence differs between header, readme and package.json

**Where**
- `draggable-content.php:8`: `License: GPLv3`
- `readme.txt:9`: `License: GPLv3 or later`
- `package.json:6`: `"license": "ISC"`

**Fix:** use one licence everywhere. Recommended:
```
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html
```
(or `GPLv3 or later` in both files). Set `package.json` `"license"` to match (`GPL-2.0-or-later`).

**Safety / test:** metadata only, low risk.

---

### 1.4 TRL-4 🟠 Unused `isPremium` branch in the free build

**Where**
- `build/index.js` (minified): bpl-tools `Advanced` takes `isPremium:r=!1`. The Background panel passes `isVideo:o` (= `isPremium`), so the **Video** background tab is hidden: `tabs:o?O:O.filter((e=>"video"!==e.name))`. The video front-end code still ships in `build/view.js`.
- `src/Components/Backend/Settings/Settings.js:27` renders `Advanced` without `isPremium`.
- Current local bpl-tools `Advanced/index.js:56-68` also hides **Motion, Floating, Position and Transform** behind `isPremium`. Rebuilding now would hide Transform, which the current build shows.

**Problem:** there is no Pro plugin, but the free build carries Pro gating. A reviewer reads this as trialware (also affects TRL-1).

**Fix (owner decides):**
- **Option A (quick):** pass `isPremium={true}` in `Settings.js:27`. All panels show, nothing is locked. Check that the Motion, Floating and Position front-end code is in `view.js`. The word `isPremium` still appears in the build.
- **Option B (cleaner):** in bpl-tools, replace the prop with a feature flag such as `features={{ video: true }}` and tag a new version. This affects every plugin that uses bpl-tools.

**Safety / test:** UI only; saved `advanced` values keep working. Open a post saved with 1.0.1: the block stays valid, Advanced > Transform and Background still show, and existing values still render on the front end.

---

### 1.5 SEC-2 🟠 `$_SERVER` read without unslash/sanitize, and a `time()` version

**Where:** `draggable-content.php:17`
```php
define( 'DRGABL_VERSION', isset( $_SERVER['HTTP_HOST'] ) && 'localhost' === $_SERVER['HTTP_HOST'] ? time() : '1.0.1' );
```
`DRGABL_VERSION`, `DRGABL_DIR_URL` and `DRGABL_DIR_PATH` are not used anywhere.

**Fix:**
```php
define( 'DRGABL_VERSION', '1.0.1' );
```
or delete all three unused constants.

**Safety / test:** unused constants (grepped `src`, `build`, PHP), low risk. Activate with `WP_DEBUG` on: no notices.

---

### 1.6 SEC-3 🟠 Raw HTML from block attributes is injected on the front end

**Where**
- `src/render.php:6` and `build/render.php:6`: `$attributes` is passed unchanged into `data-attributes`.
- `src/Components/Frontend/Draggable.js:72` and `:75` (compiled into `build/view.js`):
  ```js
  <div className="drgable-badge" ref={draggElRef} dangerouslySetInnerHTML={{ __html: badge.content }}/>
  <div className="drgable-main-content" dangerouslySetInnerHTML={{ __html: body.content }} />
  ```
- Same pattern in the editor: `src/Components/Backend/DraggableBackend.js:71` and `:74`.
- `build/view.js:1` (old bpl-tools video background code) builds an unquoted attribute with `innerHTML`:
  ```js
  a.innerHTML=`<source src=${n}></source>`
  ```
  A `video.url` like `x onerror=alert(1)` has no `<`, passes core kses, and runs for every visitor.

**Fix:**
1. In `src/render.php`, before encoding `$attributes`:
   ```php
   if ( isset( $attributes['badge']['content'] ) ) {
       $attributes['badge']['content'] = wp_kses_post( $attributes['badge']['content'] );
   }
   if ( isset( $attributes['body']['content'] ) ) {
       $attributes['body']['content'] = wp_kses_post( $attributes['body']['content'] );
   }
   if ( isset( $attributes['advanced']['background']['normal']['video']['url'] ) ) {
       $attributes['advanced']['background']['normal']['video']['url'] = esc_url_raw( $attributes['advanced']['background']['normal']['video']['url'] );
   }
   ```
2. Rebuild against the current bpl-tools: its `utils/getCSS.js:262-283` builds `<source>` with `createElement` instead of `innerHTML` (decide 1.4 first, because the rebuild brings the `isPremium` change).
3. Optional: run the editor preview through DOMPurify (already in `package.json`).

**Safety / test:** sanitizing happens on output only; saved content is untouched. `wp_kses_post` keeps the default markup (`h1`, `div`, `span`, `button`, `class`).
- Open a block saved with 1.0.1: the default card looks identical.
- Put `<img src=x onerror=alert(1)>` in the body via the Code editor, view as a logged-out visitor: no alert.

---

### 1.7 SEC-4 🟠 CSS values go into `<style>` unvalidated

**Where**
- `build/view.js:1`: `M=(t,e)=>d(e)?\`${t}: ${e};\`:""` (`isValidCSS`) does no sanitizing.
- `background: url(${d?.url})` with an unquoted URL.
- Gradient, shadow, border and the whole `generateCSS` output come straight from attributes.
- Affects every call in `src/Components/Common/Style.js:18-66`.

**Fix:** rebuild against the current bpl-tools, which has `sanitizeCSSValue` and `safeCSSUrl` (`bpl-tools/utils/getCSS.js:10-20`). Before rebuilding, confirm it accepts every format the controls produce: hex, rgb(a), hsl(a), `var(--wp--preset--…)`, named colours, gradients, `px/em/rem/%/vh/vw`.

**Safety / test:** sanitizing at render time; stored values never rewritten. Settle 1.4 first (same rebuild).
- A block saved with 1.0.1 using a gradient badge, an rgba colour and a `%` width looks the same.
- A value of `red;}body{display:none` is dropped.

---

### 1.8 STD-2 🟠 `Requires PHP` missing from the plugin header

**Where:** `draggable-content.php:2-11` has no `Requires PHP`; `readme.txt:8` says `7.2`. The code uses nothing newer than PHP 5.4, so 7.2 is fine.

**Fix:** add to the header:
```php
 * Requires PHP: 7.2
```

**Safety / test:** header only, low risk.

---

### 1.9 STD-3 🟠 `Requires at least` missing, minimum too low, `Tested up to` old

**Where**
- `draggable-content.php`: no `Requires at least`.
- `readme.txt:5`: `Requires at least: 6.3`, but `src/Components/Backend/Settings/Style/Style.js:51-54` calls `select('core/editor').getDeviceType()`, which exists only from WP 6.5. On 6.3/6.4 the Style tab throws a TypeError.
- `readme.txt:6`: `Tested up to: 6.8`; the test site runs 7.2.

**Fix:**
- Header: ` * Requires at least: 6.5`
- Readme: `Requires at least: 6.5` and `Tested up to: 7.2` (after testing on 7.2).

**Safety / test:** metadata only. Open the Style tab on 6.5 and on 7.2.

---

### 1.10 STD-4 🟠 Text domain is `b-blocks`, not the slug `draggable-content`

**Where**
- `draggable-content.php:10`: `Text Domain: b-blocks`
- `src/block.json:14` and `build/block.json`: `"textdomain": "b-blocks"`
- Every `__()` in `src/` uses `'b-blocks'`:
  - `src/Components/Backend/Settings/General/General.js:10, 14, 18, 19`
  - `src/Components/Backend/Settings/Style/Style.js:11, 16, 18, 22, 24, 28, 34, 36, 40, 42`
  - `src/utils/options.js:13, 14, 18-20`
- No domain at all:
  - `General.js:20` `__("Position X:")` and `:22` `__("Position Y:")`
  - `src/utils/options.js:6-9`
  - 84 domain-less strings in `build/index.js` coming from bpl-tools
- `languages/b-blocks.pot`, `b-blocks-en_US.po`, `b-blocks-en_US.mo`, `b-blocks-en_US-dfbff….json`: language files for another domain.
- `package.json` script `i18n-pot` writes `b-blocks.pot`.

**Fix:**
1. Replace `b-blocks` with `draggable-content` in the header, `block.json` and every `__()` call.
2. Add the domain to the `Position X:` / `Position Y:` strings and `options.js:6-9`.
3. Delete `languages/b-blocks*`; point `i18n-pot` at `languages/draggable-content.pot`.
4. bpl-tools strings: fix in bpl-tools itself (new tag); a shared library can't take this plugin's domain. Owner's call.

**Safety / test:** not on WP.org yet, so no translation packs to lose. Do **not** rename the block `b-blocks/draggable` (only the text domain changes), so saved content is unaffected. Rebuild and grep `build/index.js` for `"b-blocks")`: count must be 0.

---

### 1.11 STD-7 🟠 Unprefixed / core-overriding CSS in the editor bundle

**Where:** `build/index.css` (from bpl-tools)
- Generic classes: `.gap0`, `.gap3`, `.mt10`, `.editImageHolder`, `.anchor-list-admin-panel`
- Overrides core editor styles for every block:
  ```css
  .components-button.has-icon .dashicon{margin:0}
  .edit-post-visual-editor .editor-styles-wrapper{max-width:inherit!important}
  .block-editor-block-list__block[data-align=full],.wp-block[data-align=full]{max-width:100%!important}
  ```

**Fix:** rebuild against a bpl-tools version that scopes these rules under `.bPl…` classes or makes them opt-in (as done for b-blocks' icon class). If no such version exists yet, change bpl-tools and tag a new version.

**Safety / test:** editor-only CSS. In the editor, confirm toolbar icons and full-width blocks from other plugins look the same as with this plugin inactive.

---

### 1.12 STD-8 🟠 Own class wrapped in `class_exists`

**Where:** `draggable-content.php:21`
```php
if( !class_exists( 'DRGABLPlugin' ) ){ … }
```

**Fix:** remove the wrapper; keep the prefixed class `DRGABLPlugin`.

**Safety / test:** no Pro plugin, nothing else declares `DRGABLPlugin`. Activate alongside B Blocks: no fatal.

---

### 1.13 STD-9 🟠 `apiVersion` is 2

**Where:** `src/block.json:3` and `build/block.json:3`: `"apiVersion": 2`

**Fix:** set `"apiVersion": 3` and rebuild.

**Safety / test:** dynamic block, so no `save()` validation risk. With apiVersion 3 the editor canvas is an iframe, and `src/Components/Backend/DraggableBackend.js:35-40` uses `window.innerWidth` with `position: fixed`. In the 7.2 editor: drag the card, save, reload; the position is kept and the card can't be dragged outside the canvas.

---

### 1.14 LIB-4 🟠 Unused and dev files in what ships

**Where / what to remove**
- `.DS_Store`, `src/.DS_Store`
- `todo.txt` (scaffold notes)
- `readme.md` (scaffold "Plugin Setup" boilerplate)
- `languages/b-blocks*` (see 1.10)
- `src/Components/hooks/useDragg.js` (never imported)
- `src/utils/functions.js` (empty)
- `src/utils/options.js:5-15` (`sampleOptions`, `layouts`, unused)
- `src/utils/icons.js:3-12` (`verticalLineIcon`, `horizontalLineIcon`, `Check`, unused)
- `package.json:13-29` unused dependencies: `@fancyapps/ui`, `@gsap/react`, `gsap`, `dompurify` (unless used for 1.6), `immer`, `plyr-react`, `react-bootstrap`, `react-hot-toast`, `react-inlinesvg`, `react-responsive-masonry`, `react-router-dom`, `react-video-thumbnail`, `sanitize-html`, `select-pure`, `swiper`, `typed.js`; devDependencies `gulp`, `gulp-freemius-deploy`
- `.gitignore` lists `plugin-slug.zip`
- `package.json` `"name": "plugin-slug"`: because of this, `npm run plugin-zip` looks for `plugin-slug.php` and leaves out `draggable-content.php`.

**Fix:**
1. Delete the files and unused exports above.
2. Trim `package.json`; set `"name": "draggable-content"` and `"license"` to match 1.3.
3. Add `.distignore`:
   ```
   .DS_Store
   .git
   .gitignore
   .eslintrc.js
   node_modules
   todo.txt
   readme.md
   audit.md
   audit-bn.md
   webpack.config.js
   package-lock.json
   ```
   (keep `src/` and `package.json` shipping for LIC-2.)

**Safety / test:** nothing here is loaded at runtime. `npm run build` still passes, the block works, and `npm run plugin-zip` produces a zip that contains `draggable-content.php`.

---

### 1.15 LIC-4 🟢 Repo doesn't build on its own

**Where:** same relative `../../bpl-tools` imports as 1.1.
**Fix:** the readme Source Code note from 1.1 covers it.

### 1.16 PROC-4 🟢 No CI

**Where:** no `.github/workflows/`.
**Fix:** add a workflow running PHPCS (WordPress + PHPCompatibilityWP) and `wordpress/plugin-check-action`.

---

## 2. Issues outside the checklist (fix before submitting)

### 2.1 Default block content is a bPlugins sales ad
**Where:** `src/block.json:57` and `:70` (and `build/block.json`): "90% OFF / BLACK FRIDAY … 20+ Premium plugin · Get Lifetime · Unlimited Site License · Just $ 953 · Buy Full Package".
**Problem:** anyone who adds the block publishes your sale on their site. Reviewers may read it as promotion (G9/G11).
**Fix:** replace with neutral sample text, e.g. badge "New", body "Your heading / Your text here".
**Safety:** blocks saved without edited `badge`/`body` switch to the new default; mention it in the changelog. Not released yet, so almost no sites affected.

### 2.2 Readme overstates how dragging works
**Where:** `readme.txt:18, 22` ("Only the badge element itself is draggable", "complete control over badge placement").
**Problem:** `mousedown` is bound to the whole card (`src/Components/Frontend/Draggable.js:54`, `src/Components/Backend/DraggableBackend.js:54`), and the dragged position isn't saved for visitors.
**Fix:** reword the readme to match the real behaviour (or change the code to match the readme).

### 2.3 Front-end card starts from a hard-coded position
**Where:** `src/Components/Frontend/Draggable.js:6` initialises at `{x:40,y:35}` and corrects it later in an effect, so the card can jump. `offset` is seeded with the position, which is not an offset.
**Fix:** initialise state from the `position` attribute and start `offset` at `{x:0,y:0}`.

### 2.4 Mobile badge padding uses the tablet value
**Where:** `src/Components/Common/Style.js:62` uses `badge?.tablet?.padding` inside the mobile breakpoint.
**Fix:** change to `badge?.mobile?.padding`.

### 2.5 Blank line before `<?php` in render.php
**Where:** `src/render.php:1` / `build/render.php:1`.
**Fix:** remove the leading blank line (harmless now, but can cause stray output).

### 2.6 Unlicensed packages declared in package.json
**Where:** `package.json`: `gsap` / `@gsap/react` (GSAP licence, not GPL) and `@fancyapps/ui` 5 (commercial). Not in `build/` today.
**Fix:** remove them (part of 1.14), then confirm `build/` contains neither (LIC-1).

---

## 3. Rules that passed or don't apply

| Area | Result |
|---|---|
| PRV (tracking) | ✅ No `fetch`, `apiFetch`, `axios` or `wp_remote_*` anywhere. No SweetAlert2. |
| REM (remote files) | ✅ No Google Fonts, no CDN, no remote media, no admin iframes, no updater. |
| SVC-1 / SVC-5 | ✅ No external hosts, so no External Services section needed. Description ~295 words. |
| SEC-6, SEC-10, SEC-13 | ✅ No dynamic method/option names; ABSPATH guard present; no HEREDOC, `unserialize`, redirects or input paths. |
| SEC-1, 5, 7, 8, 9, 11, 12 | — No AJAX/REST handlers, no render by ID, no user flows, no remote fetch, no `$wpdb`, no uploads. |
| ADM | ✅ No admin enqueues, notices, plugin installs or credit links. No menu or review links. |
| STD-1, 5, 6, 10, 11, 12 | ✅ Clean bootstrap, paths via `plugin_dir_*( __FILE__ )`, React external, no `ob_start`, no short tags, no curl. |
| TRL-2, 3, 5, 6 | ✅ No artificial caps, teaser UI, allow-lists or "locked" wording. |
| LIC-5, LIC-6 | ✅ Libraries unaltered, no obfuscation. |
| LIB-2 | ✅ All bundled libraries maintained. |
| RDM-1, 2, 3, 6, 7 | ✅ No upsells; 5 tags; Version = Stable tag = block.json 1.0.1 with changelog; readme parses; no brand in name. |

---

## 4. Fix order (tick as you go)

**Decide first**
- [x] 1.4 TRL-4: choose Option A or B (it changes what the rebuild in 1.6/1.7 brings in)

**Code**
- [x] 1.5 SEC-2: fix/delete `DRGABL_VERSION` and unused constants
- [x] 1.12 STD-8: remove `class_exists` wrapper
- [x] 1.6 SEC-3: `wp_kses_post` / `esc_url_raw` in `render.php`
- [x] 1.10 STD-4: text domain `draggable-content` everywhere, delete `languages/b-blocks*`
- [x] 1.13 STD-9: `apiVersion: 3`
- [x] 2.1 Neutral default content in `block.json`
- [x] 2.3 Draggable initial position / offset
- [x] 2.4 Mobile badge padding
- [x] 2.5 Blank line in `render.php`
- [x] 1.4 Apply the chosen `isPremium` fix
- [ ] 1.7 / 1.6 / 1.11 Rebuild against the current (tagged) bpl-tools with `sanitizeCSSValue`, `safeCSSUrl`, `createElement` video and scoped CSS

**Metadata and readme**
- [x] 1.3 LIC-7: one licence in header, readme, package.json
- [x] 1.8 STD-2: `Requires PHP: 7.2` in header
- [x] 1.9 STD-3: `Requires at least: 6.5` (header + readme), `Tested up to: 7.2`
- [x] 1.1 LIC-2: readme Source Code section
- [x] 2.2 Readme drag wording

**Cleanup and release**
- [x] 1.14 LIB-4: delete dev/unused files, trim `package.json`, add `.distignore`
- [ ] 1.2 LIC-3: tag `1.0.1` in draggable-card and a new bpl-tools tag; make both repos public
- [ ] 1.16 PROC-4: add CI (PHPCS + Plugin Check)
- [ ] Commit the working tree (all 34 tracked files currently differ from HEAD `1380918`)
- [ ] Re-run the checklist review

---

## 5. Needs a person to check

1. **PROC-1:** if a review email arrives, check each item against this file.
2. **PROC-3:** cross-check this audit with another model.
3. **LIC-1:** after removing GSAP and Fancybox from `package.json`, confirm `build/` contains neither.
4. **TRL-1 / TRL-4:** after rebuilding, confirm Advanced > Transform and Background (incl. Video) still show.
5. **TRL-7:** on WP 6.5 and 7.2, open General > Badge and Body; confirm the TinyMCE editors load and save (`TinyEditor` calls `wp.editor.initialize` without this plugin enqueuing the editor). Build a zip and confirm it contains `draggable-content.php`.
6. **SVC-2:** open the gnu.org licence link in a browser (curl got 403). The `wordpress.org/support/plugin/draggable-content/` link 404s until the plugin is approved.
7. **LIB-1:** check that bundled Immer (10.1.1) and ace-builds / react-ace are the latest; add a library list to the readme.
8. **RDM-4:** after approval, commit trunk and create `tags/1.0.1` in SVN.
9. **RDM-5:** review and commit the working tree so git matches the SVN upload.
