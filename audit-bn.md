# অডিট: Draggable Content v1.0.1

**চেক করা হয়েছে:** 2026-12-22, bPlugins WP.org Release Checklist (78টি রুল) অনুযায়ী
**রুট:** `wp-content/plugins/draggable-content/` · **ব্লক:** `b-blocks/draggable` (ডায়নামিক: `render.php` + `view.js`)
**অবস্থা:** রিলিজের জন্য প্রস্তুত নয়। 2টি 🔴 ক্লোজার-কারণ ফেইল, 12টি 🟠 বাধ্যতামূলক ফেইল, 2টি 🟢 সুপারিশকৃত ফেইল।

> এটি কাজের নোট। `audit.md` আর `audit-bn.md` দুটোই `.distignore`-এ যোগ করুন, যাতে প্লাগইনের সাথে ship না হয়।

## ফাইলটি কীভাবে পড়বেন

- 🔴 = ক্লোজার-কারণ, 🟠 = বাধ্যতামূলক, 🟢 = সুপারিশকৃত। যেকোনো 🔴 বা 🟠 ফেইল থাকলে রিলিজ আটকে যায়।
- প্রতিটি ইস্যুতে আছে: **কোথায়** (file:line), **সমস্যা**, **সমাধান**, **নিরাপত্তা / টেস্ট**।
- সেকশন 4-এ টিক দেওয়ার মতো ফিক্সের ক্রম আছে। সেকশন 5-এ যা হাতে চেক করতে হবে তার তালিকা।

---

## 1. রিলিজ আটকে দেওয়া ইস্যু

### 1.1 LIC-2 🔴 যা ship হয় তা থেকে বিল্ড করা কোড আবার তৈরি করা যায় না

**কোথায়**
- `src/Components/Backend/Edit.js:7`: `import ... from '../../../../bpl-tools/utils/functions'`
- `src/Components/Backend/Settings/Settings.js:4-5`: `'../../../../../bpl-tools/Advanced'` import করে
- `src/Components/Backend/Settings/General/General.js:2`: `bpl-tools/Components` import করে
- `src/Components/Backend/Settings/Style/Style.js:3`: `bpl-tools/Components` import করে
- `src/Components/Common/Style.js:1-4`: `bpl-tools/utils/data`, `bpl-tools/utils/getCSS`, `bpl-tools/Advanced/generateCSS` import করে
- `build/index.js` (787 KB) আর `build/view.js`-এ ওই bpl-tools কোড আছে।
- `readme.txt`: কোনো Source Code সেকশন নেই; রিপো, ট্যাগ, ফোল্ডার কাঠামো বা বিল্ডের ধাপ কিছুই লেখা নেই।

**সমস্যা:** bpl-tools ship হয় না, তার নামও কোথাও নেই। তাই রিভিউয়াররা ship হওয়া ফাইল থেকে `build/` আবার বানাতে পারেন না।

**সমাধান:** `readme.txt`-এ যোগ করুন:
```
== Source Code ==
Readable source is in src/ and on GitHub: https://github.com/bPlugins/draggable-card (tag 1.0.1).
It also needs bPlugins' shared library bpl-tools (https://github.com/bPlugins/bpl-tools, tag vX.Y.Z), cloned as a sibling folder: wp-content/plugins/bpl-tools.
Build: npm install && npm run build
```
- দুটো রিপোই public হতে হবে।
- `src/` যেন ship হয় তা নিশ্চিত করুন (`.distignore` যোগ করুন, অথবা `package.json`-এ `"files"` তালিকা দিন)।

**নিরাপত্তা / টেস্ট:** শুধু readme বদলায়, রানটাইমে কোনো ঝুঁকি নেই। দুটো রিপো নির্দিষ্ট ট্যাগে একটা খালি ফোল্ডারে clone করে `npm install && npm run build` চালান, তারপর ফলাফল `build/`-এর সাথে diff করুন।

---

### 1.2 LIC-3 🔴 প্লাগইন বা bpl-tools-এর কোনো রিলিজ ট্যাগ নেই

**কোথায়:** `readme.txt`-এ কোনো রিপো, ট্যাগ বা commit-এর নাম নেই। লোকাল bpl-tools commit `65a6787`-এ আছে, কোনো ট্যাগ ছাড়া।

**সমাধান:**
1. `draggable-card` রিপোতে `1.0.1` ট্যাগ দিন।
2. যে bpl-tools commit দিয়ে বিল্ড করছেন সেটায় ট্যাগ দিন (**নতুন** ট্যাগ; পুরোনো ট্যাগ কখনো সরাবেন না)।
3. 1.1-এর Source Code সেকশনে দুটো ট্যাগের নাম লিখুন।

**নিরাপত্তা / টেস্ট:** শুধু ট্যাগ। লগ-আউট অবস্থায় ব্রাউজারে দুটো ট্যাগের URL খুলে দেখুন লোড হয় কিনা।

---

### 1.3 LIC-7 🟠 হেডার, readme আর package.json-এ লাইসেন্স আলাদা

**কোথায়**
- `draggable-content.php:8`: `License: GPLv3`
- `readme.txt:9`: `License: GPLv3 or later`
- `package.json:6`: `"license": "ISC"`

**সমাধান:** সব জায়গায় একটাই লাইসেন্স ব্যবহার করুন। সুপারিশ:
```
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html
```
(অথবা দুই ফাইলেই `GPLv3 or later`)। `package.json`-এর `"license"` মিলিয়ে দিন (`GPL-2.0-or-later`)।

**নিরাপত্তা / টেস্ট:** শুধু মেটাডেটা, ঝুঁকি কম।

---

### 1.4 TRL-4 🟠 ফ্রি বিল্ডে অব্যবহৃত `isPremium` শাখা

**কোথায়**
- `build/index.js` (minified): bpl-tools-এর `Advanced` কম্পোনেন্ট `isPremium:r=!1` prop নেয়। Background প্যানেল `isVideo:o` (= `isPremium`) পাঠায়, ফলে **Video** ব্যাকগ্রাউন্ড ট্যাব লুকানো থাকে: `tabs:o?O:O.filter((e=>"video"!==e.name))`। অথচ ভিডিওর ফ্রন্ট-এন্ড কোড `build/view.js`-এ ship হচ্ছে।
- `src/Components/Backend/Settings/Settings.js:27` `Advanced`-কে `isPremium` ছাড়াই রেন্ডার করে।
- বর্তমান লোকাল bpl-tools-এর `Advanced/index.js:56-68` **Motion, Floating, Position আর Transform**-ও `isPremium`-এর পেছনে লুকায়। এখন রিবিল্ড করলে Transform লুকিয়ে যাবে, যা বর্তমান বিল্ডে দেখা যায়।

**সমস্যা:** কোনো Pro প্লাগইন নেই, তবু ফ্রি বিল্ডে Pro gating আছে। রিভিউয়ার এটাকে trialware হিসেবে দেখবেন (TRL-1-কেও প্রভাবিত করে)।

**সমাধান (সিদ্ধান্ত মালিকের):**
- **অপশন A (দ্রুত):** `Settings.js:27`-এ `isPremium={true}` পাঠান। সব প্যানেল দেখাবে, কিছুই লক থাকবে না। Motion, Floating, Position-এর ফ্রন্ট-এন্ড কোড `view.js`-এ আছে কিনা চেক করুন। `isPremium` শব্দটা অবশ্য বিল্ডে থেকে যাবে।
- **অপশন B (পরিষ্কার):** bpl-tools-এ prop-টাকে `features={{ video: true }}`-এর মতো feature flag দিয়ে বদলান এবং নতুন ভার্সন ট্যাগ দিন। এতে bpl-tools ব্যবহারকারী সব প্লাগইন প্রভাবিত হবে।

**নিরাপত্তা / টেস্ট:** শুধু UI বদলায়; সেভ করা `advanced` মান কাজ করতে থাকবে। 1.0.1 দিয়ে সেভ করা একটা পোস্ট খুলুন: ব্লক valid থাকবে, Advanced > Transform আর Background দেখাবে, আর আগের মানগুলো ফ্রন্ট-এন্ডে আগের মতোই রেন্ডার হবে।

---

### 1.5 SEC-2 🟠 `$_SERVER` unslash/sanitize ছাড়া পড়া হয়, আর `time()` ভার্সন

**কোথায়:** `draggable-content.php:17`
```php
define( 'DRGABL_VERSION', isset( $_SERVER['HTTP_HOST'] ) && 'localhost' === $_SERVER['HTTP_HOST'] ? time() : '1.0.1' );
```
`DRGABL_VERSION`, `DRGABL_DIR_URL` আর `DRGABL_DIR_PATH` কোথাও ব্যবহার হয় না।

**সমাধান:**
```php
define( 'DRGABL_VERSION', '1.0.1' );
```
অথবা তিনটি অব্যবহৃত constant-ই মুছে দিন।

**নিরাপত্তা / টেস্ট:** constant-গুলো অব্যবহৃত (`src`, `build`, PHP-তে grep করা হয়েছে), ঝুঁকি কম। `WP_DEBUG` চালু রেখে activate করুন: কোনো notice আসবে না।

---

### 1.6 SEC-3 🟠 ব্লক অ্যাট্রিবিউটের raw HTML ফ্রন্ট-এন্ডে বসানো হয়

**কোথায়**
- `src/render.php:6` আর `build/render.php:6`: `$attributes` কোনো পরিবর্তন ছাড়াই `data-attributes`-এ যায়।
- `src/Components/Frontend/Draggable.js:72` আর `:75` (`build/view.js`-এ কম্পাইল হয়):
  ```js
  <div className="drgable-badge" ref={draggElRef} dangerouslySetInnerHTML={{ __html: badge.content }}/>
  <div className="drgable-main-content" dangerouslySetInnerHTML={{ __html: body.content }} />
  ```
- এডিটরেও একই প্যাটার্ন: `src/Components/Backend/DraggableBackend.js:71` আর `:74`।
- `build/view.js:1` (পুরোনো bpl-tools ভিডিও ব্যাকগ্রাউন্ড কোড) `innerHTML` দিয়ে quote-ছাড়া অ্যাট্রিবিউট বানায়:
  ```js
  a.innerHTML=`<source src=${n}></source>`
  ```
  `x onerror=alert(1)`-এর মতো `video.url` মানে কোনো `<` নেই, তাই core kses পার হয়ে যায় এবং প্রতিটি ভিজিটরের ব্রাউজারে চলে।

**সমাধান:**
1. `src/render.php`-এ `$attributes` encode করার আগে:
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
2. বর্তমান bpl-tools দিয়ে রিবিল্ড করুন: এর `utils/getCSS.js:262-283` `innerHTML`-এর বদলে `createElement` দিয়ে `<source>` বানায় (আগে 1.4-এর সিদ্ধান্ত নিন, কারণ রিবিল্ডে `isPremium` পরিবর্তনও চলে আসবে)।
3. ঐচ্ছিক: এডিটর প্রিভিউ DOMPurify দিয়ে চালান (এটা আগে থেকেই `package.json`-এ আছে)।

**নিরাপত্তা / টেস্ট:** sanitize শুধু আউটপুটে হয়; সেভ করা কনটেন্ট অপরিবর্তিত থাকে। `wp_kses_post` ডিফল্ট মার্কআপ (`h1`, `div`, `span`, `button`, `class`) রাখে।
- 1.0.1 দিয়ে সেভ করা একটা ব্লক খুলুন: ডিফল্ট কার্ড হুবহু একই দেখাবে।
- Code editor দিয়ে body-তে `<img src=x onerror=alert(1)>` বসান, লগ-আউট ভিজিটর হিসেবে দেখুন: কোনো alert আসবে না।

---

### 1.7 SEC-4 🟠 CSS মান যাচাই ছাড়াই `<style>`-এ যায়

**কোথায়**
- `build/view.js:1`: `M=(t,e)=>d(e)?\`${t}: ${e};\`:""` (`isValidCSS`) কোনো sanitize করে না।
- `background: url(${d?.url})`, quote ছাড়া URL।
- Gradient, shadow, border আর পুরো `generateCSS` আউটপুট সরাসরি অ্যাট্রিবিউট থেকে আসে।
- `src/Components/Common/Style.js:18-66`-এর প্রতিটি কল এতে প্রভাবিত।

**সমাধান:** বর্তমান bpl-tools দিয়ে রিবিল্ড করুন। এতে `sanitizeCSSValue` আর `safeCSSUrl` আছে (`bpl-tools/utils/getCSS.js:10-20`)। রিবিল্ডের আগে নিশ্চিত হোন যে কন্ট্রোলগুলো যেসব ফরম্যাট দেয় সবই এটা গ্রহণ করে: hex, rgb(a), hsl(a), `var(--wp--preset--…)`, named colour, gradient, `px/em/rem/%/vh/vw`।

**নিরাপত্তা / টেস্ট:** sanitize রেন্ডারের সময় হয়; সেভ করা মান কখনো বদলায় না। আগে 1.4 মীমাংসা করুন (একই রিবিল্ড)।
- 1.0.1 দিয়ে সেভ করা gradient badge, rgba রং আর `%` width-ওয়ালা ব্লক আগের মতোই দেখাবে।
- `red;}body{display:none` মান বাদ পড়বে।

---

### 1.8 STD-2 🟠 প্লাগইন হেডারে `Requires PHP` নেই

**কোথায়:** `draggable-content.php:2-11`-এ `Requires PHP` নেই; `readme.txt:8`-এ `7.2` লেখা। কোডে PHP 5.4-এর চেয়ে নতুন কিছু নেই, তাই 7.2 ঠিক আছে।

**সমাধান:** হেডারে যোগ করুন:
```php
 * Requires PHP: 7.2
```

**নিরাপত্তা / টেস্ট:** শুধু হেডার, ঝুঁকি কম।

---

### 1.9 STD-3 🟠 `Requires at least` নেই, ন্যূনতম ভার্সন কম, `Tested up to` পুরোনো

**কোথায়**
- `draggable-content.php`: `Requires at least` নেই।
- `readme.txt:5`: `Requires at least: 6.3`, অথচ `src/Components/Backend/Settings/Style/Style.js:51-54` `select('core/editor').getDeviceType()` কল করে, যা শুধু WP 6.5 থেকে আছে। 6.3/6.4-এ Style ট্যাব TypeError দেয়।
- `readme.txt:6`: `Tested up to: 6.8`; টেস্ট সাইট চলছে 7.2-এ।

**সমাধান:**
- হেডার: ` * Requires at least: 6.5`
- Readme: `Requires at least: 6.5` আর `Tested up to: 7.2` (7.2-এ টেস্ট করার পর)।

**নিরাপত্তা / টেস্ট:** শুধু মেটাডেটা। 6.5 আর 7.2-এ Style ট্যাব খুলে দেখুন।

---

### 1.10 STD-4 🟠 Text domain `b-blocks`, slug `draggable-content` নয়

**কোথায়**
- `draggable-content.php:10`: `Text Domain: b-blocks`
- `src/block.json:14` আর `build/block.json`: `"textdomain": "b-blocks"`
- `src/`-এর প্রতিটি `__()` `'b-blocks'` ব্যবহার করে:
  - `src/Components/Backend/Settings/General/General.js:10, 14, 18, 19`
  - `src/Components/Backend/Settings/Style/Style.js:11, 16, 18, 22, 24, 28, 34, 36, 40, 42`
  - `src/utils/options.js:13, 14, 18-20`
- কোনো domain-ই নেই:
  - `General.js:20` `__("Position X:")` আর `:22` `__("Position Y:")`
  - `src/utils/options.js:6-9`
  - `build/index.js`-এ bpl-tools থেকে আসা 84টি domain-ছাড়া string
- `languages/b-blocks.pot`, `b-blocks-en_US.po`, `b-blocks-en_US.mo`, `b-blocks-en_US-dfbff….json`: অন্য domain-এর ভাষা ফাইল।
- `package.json`-এর `i18n-pot` স্ক্রিপ্ট `b-blocks.pot` লেখে।

**সমাধান:**
1. হেডার, `block.json` আর প্রতিটি `__()` কলে `b-blocks`-এর জায়গায় `draggable-content` দিন।
2. `Position X:` / `Position Y:` আর `options.js:6-9`-এর string-এ domain যোগ করুন।
3. `languages/b-blocks*` মুছুন; `i18n-pot`-কে `languages/draggable-content.pot`-এ নির্দেশ করুন।
4. bpl-tools-এর string: bpl-tools-এই ঠিক করতে হবে (নতুন ট্যাগ); শেয়ার্ড লাইব্রেরি এই প্লাগইনের domain নিতে পারে না। সিদ্ধান্ত মালিকের।

**নিরাপত্তা / টেস্ট:** এখনো WP.org-এ নেই, তাই কোনো translation pack হারানোর ভয় নেই। ব্লকের নাম `b-blocks/draggable` **বদলাবেন না** (শুধু text domain বদলাবে), তাই সেভ করা কনটেন্টে প্রভাব নেই। রিবিল্ড করে `build/index.js`-এ `"b-blocks")` grep করুন: সংখ্যা 0 হতে হবে।

---

### 1.11 STD-7 🟠 এডিটর বান্ডলে prefix-ছাড়া / core-কে ওভাররাইড করা CSS

**কোথায়:** `build/index.css` (bpl-tools থেকে)
- সাধারণ নামের class: `.gap0`, `.gap3`, `.mt10`, `.editImageHolder`, `.anchor-list-admin-panel`
- প্রতিটি ব্লকের জন্য core এডিটরের স্টাইল ওভাররাইড করে:
  ```css
  .components-button.has-icon .dashicon{margin:0}
  .edit-post-visual-editor .editor-styles-wrapper{max-width:inherit!important}
  .block-editor-block-list__block[data-align=full],.wp-block[data-align=full]{max-width:100%!important}
  ```

**সমাধান:** এমন bpl-tools ভার্সন দিয়ে রিবিল্ড করুন যেটা এই রুলগুলোকে `.bPl…` class-এর ভেতরে রাখে বা opt-in করে (b-blocks-এর icon class-এ যেমন করা হয়েছে)। এমন ভার্সন না থাকলে bpl-tools বদলে নতুন ভার্সন ট্যাগ দিন।

**নিরাপত্তা / টেস্ট:** শুধু এডিটরের CSS। এডিটরে দেখুন, এই প্লাগইন inactive থাকলে অন্য প্লাগইনের toolbar icon আর full-width ব্লক যেমন দেখায়, active থাকলেও তেমনই দেখায়।

---

### 1.12 STD-8 🟠 নিজের class `class_exists`-এর ভেতরে মোড়ানো

**কোথায়:** `draggable-content.php:21`
```php
if( !class_exists( 'DRGABLPlugin' ) ){ … }
```

**সমাধান:** wrapper সরিয়ে দিন; prefix-যুক্ত class `DRGABLPlugin` রাখুন।

**নিরাপত্তা / টেস্ট:** কোনো Pro প্লাগইন নেই, অন্য কেউ `DRGABLPlugin` ঘোষণা করে না। B Blocks-এর সাথে একসাথে activate করুন: কোনো fatal আসবে না।

---

### 1.13 STD-9 🟠 `apiVersion` 2

**কোথায়:** `src/block.json:3` আর `build/block.json:3`: `"apiVersion": 2`

**সমাধান:** `"apiVersion": 3` করে রিবিল্ড করুন।

**নিরাপত্তা / টেস্ট:** ডায়নামিক ব্লক, তাই `save()` validation-এর ঝুঁকি নেই। apiVersion 3-এ এডিটর ক্যানভাস iframe হয়ে যায়, আর `src/Components/Backend/DraggableBackend.js:35-40` `position: fixed`-এর সাথে `window.innerWidth` ব্যবহার করে। 7.2 এডিটরে: কার্ড টেনে সরান, সেভ করুন, রিলোড করুন; পজিশন ঠিক থাকবে এবং কার্ড ক্যানভাসের বাইরে টানা যাবে না।

---

### 1.14 LIB-4 🟠 ship হওয়া ফাইলে অব্যবহৃত ও ডেভেলপমেন্ট ফাইল

**কোথায় / যা মুছতে হবে**
- `.DS_Store`, `src/.DS_Store`
- `todo.txt` (scaffold-এর নোট)
- `readme.md` (scaffold-এর "Plugin Setup" boilerplate)
- `languages/b-blocks*` (1.10 দেখুন)
- `src/Components/hooks/useDragg.js` (কোথাও import হয় না)
- `src/utils/functions.js` (খালি)
- `src/utils/options.js:5-15` (`sampleOptions`, `layouts`, অব্যবহৃত)
- `src/utils/icons.js:3-12` (`verticalLineIcon`, `horizontalLineIcon`, `Check`, অব্যবহৃত)
- `package.json:13-29`-এ অব্যবহৃত dependency: `@fancyapps/ui`, `@gsap/react`, `gsap`, `dompurify` (1.6-এ ব্যবহার না করলে), `immer`, `plyr-react`, `react-bootstrap`, `react-hot-toast`, `react-inlinesvg`, `react-responsive-masonry`, `react-router-dom`, `react-video-thumbnail`, `sanitize-html`, `select-pure`, `swiper`, `typed.js`; devDependency `gulp`, `gulp-freemius-deploy`
- `.gitignore`-এ `plugin-slug.zip` লেখা
- `package.json`-এ `"name": "plugin-slug"`: এর কারণে `npm run plugin-zip` `plugin-slug.php` খোঁজে এবং `draggable-content.php` বাদ দেয়।

**সমাধান:**
1. উপরের ফাইল আর অব্যবহৃত export মুছুন।
2. `package.json` ছেঁটে ফেলুন; `"name": "draggable-content"` দিন এবং `"license"` 1.3-এর সাথে মিলিয়ে দিন।
3. `.distignore` যোগ করুন:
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
   (LIC-2-এর জন্য `src/` আর `package.json` ship হতে দিন।)

**নিরাপত্তা / টেস্ট:** এগুলোর কোনোটাই রানটাইমে লোড হয় না। `npm run build` সফল হবে, ব্লক কাজ করবে, আর `npm run plugin-zip` এমন zip বানাবে যাতে `draggable-content.php` থাকে।

---

### 1.15 LIC-4 🟢 রিপো একা বিল্ড হয় না

**কোথায়:** 1.1-এর মতো একই relative `../../bpl-tools` import।
**সমাধান:** 1.1-এর readme Source Code নোটেই এটা মিটে যায়।

### 1.16 PROC-4 🟢 কোনো CI নেই

**কোথায়:** `.github/workflows/` নেই।
**সমাধান:** PHPCS (WordPress + PHPCompatibilityWP) আর `wordpress/plugin-check-action` চালানোর একটা workflow যোগ করুন।

---

## 2. চেকলিস্টের বাইরের ইস্যু (সাবমিট করার আগে ঠিক করুন)

### 2.1 ব্লকের ডিফল্ট কনটেন্ট bPlugins-এর সেলের বিজ্ঞাপন
**কোথায়:** `src/block.json:57` আর `:70` (এবং `build/block.json`): "90% OFF / BLACK FRIDAY … 20+ Premium plugin · Get Lifetime · Unlimited Site License · Just $ 953 · Buy Full Package"।
**সমস্যা:** যে কেউ ব্লক যোগ করলেই তার সাইটে আপনার সেলের বিজ্ঞাপন প্রকাশ হয়। রিভিউয়াররা এটাকে প্রমোশন (G9/G11) হিসেবে দেখতে পারেন।
**সমাধান:** নিরপেক্ষ নমুনা লেখা দিন, যেমন badge "New", body "Your heading / Your text here"।
**নিরাপত্তা:** যেসব ব্লকে `badge`/`body` এডিট করা হয়নি সেগুলো নতুন ডিফল্টে চলে যাবে; changelog-এ উল্লেখ করুন। এখনো রিলিজ হয়নি, তাই প্রায় কোনো সাইটে প্রভাব পড়বে না।

### 2.2 Readme-তে ড্র্যাগ করার বর্ণনা বাড়িয়ে বলা
**কোথায়:** `readme.txt:18, 22` ("Only the badge element itself is draggable", "complete control over badge placement")।
**সমস্যা:** `mousedown` পুরো কার্ডে বাঁধা (`src/Components/Frontend/Draggable.js:54`, `src/Components/Backend/DraggableBackend.js:54`), আর ভিজিটরের জন্য টেনে আনা পজিশন সেভ হয় না।
**সমাধান:** আসল আচরণ অনুযায়ী readme নতুন করে লিখুন (অথবা readme অনুযায়ী কোড বদলান)।

### 2.3 ফ্রন্ট-এন্ড কার্ড হার্ড-কোড করা পজিশন থেকে শুরু হয়
**কোথায়:** `src/Components/Frontend/Draggable.js:6` `{x:40,y:35}` দিয়ে শুরু করে, পরে একটা effect-এ ঠিক করে, তাই কার্ড লাফ দিতে পারে। `offset`-এ পজিশনের মান বসানো হয়, যা আসলে offset নয়।
**সমাধান:** state শুরু করুন `position` অ্যাট্রিবিউট থেকে, আর `offset` শুরু করুন `{x:0,y:0}` দিয়ে।

### 2.4 মোবাইলে badge-এর padding ট্যাবলেটের মান নেয়
**কোথায়:** `src/Components/Common/Style.js:62` মোবাইল breakpoint-এর ভেতরে `badge?.tablet?.padding` ব্যবহার করে।
**সমাধান:** `badge?.mobile?.padding` করুন।

### 2.5 render.php-তে `<?php`-এর আগে ফাঁকা লাইন
**কোথায়:** `src/render.php:1` / `build/render.php:1`।
**সমাধান:** শুরুর ফাঁকা লাইনটা মুছুন (এখন ক্ষতিকর নয়, তবে অপ্রত্যাশিত আউটপুট দিতে পারে)।

### 2.6 package.json-এ লাইসেন্স-অসঙ্গত প্যাকেজ
**কোথায়:** `package.json`: `gsap` / `@gsap/react` (GSAP লাইসেন্স, GPL নয়) আর `@fancyapps/ui` 5 (বাণিজ্যিক)। এখন `build/`-এ নেই।
**সমাধান:** এগুলো সরান (1.14-এর অংশ), তারপর নিশ্চিত হোন যে `build/`-এ কোনোটাই নেই (LIC-1)।

---

## 3. যেসব রুল পাস করেছে বা প্রযোজ্য নয়

| এলাকা | ফলাফল |
|---|---|
| PRV (ট্র্যাকিং) | ✅ কোথাও `fetch`, `apiFetch`, `axios` বা `wp_remote_*` নেই। SweetAlert2 নেই। |
| REM (রিমোট ফাইল) | ✅ Google Fonts, CDN, রিমোট মিডিয়া, অ্যাডমিন iframe, আপডেটার কিছুই নেই। |
| SVC-1 / SVC-5 | ✅ কোনো এক্সটার্নাল হোস্ট নেই, তাই External Services সেকশন লাগবে না। Description প্রায় 295 শব্দ। |
| SEC-6, SEC-10, SEC-13 | ✅ ডায়নামিক method/option নাম নেই; ABSPATH guard আছে; HEREDOC, `unserialize`, redirect বা ইনপুট থেকে path নেই। |
| SEC-1, 5, 7, 8, 9, 11, 12 | — AJAX/REST handler নেই, ID দিয়ে রেন্ডার নেই, ইউজার ফ্লো নেই, রিমোট fetch নেই, `$wpdb` নেই, আপলোড নেই। |
| ADM | ✅ অ্যাডমিন enqueue, notice, প্লাগইন ইনস্টল বা ক্রেডিট লিংক নেই। মেনু বা রিভিউ লিংক নেই। |
| STD-1, 5, 6, 10, 11, 12 | ✅ পরিষ্কার bootstrap, `plugin_dir_*( __FILE__ )` দিয়ে path, React external, `ob_start` নেই, short tag নেই, curl নেই। |
| TRL-2, 3, 5, 6 | ✅ কৃত্রিম সীমা, teaser UI, allow-list বা "locked" শব্দ নেই। |
| LIC-5, LIC-6 | ✅ লাইব্রেরি অপরিবর্তিত, obfuscation নেই। |
| LIB-2 | ✅ বান্ডল করা সব লাইব্রেরি রক্ষণাবেক্ষণে আছে। |
| RDM-1, 2, 3, 6, 7 | ✅ কোনো upsell নেই; 5টি ট্যাগ; Version = Stable tag = block.json 1.0.1, changelog-সহ; readme ঠিকভাবে parse হয়; নামে কোনো ব্র্যান্ড নেই। |

---

## 4. ফিক্সের ক্রম (করতে করতে টিক দিন)

**আগে সিদ্ধান্ত নিন**
- [x] 1.4 TRL-4: অপশন A না B বেছে নিন (1.6/1.7-এর রিবিল্ডে কী আসবে তা এর ওপর নির্ভর করে)

**কোড**
- [x] 1.5 SEC-2: `DRGABL_VERSION` ঠিক করুন / অব্যবহৃত constant মুছুন
- [x] 1.12 STD-8: `class_exists` wrapper সরান
- [x] 1.6 SEC-3: `render.php`-এ `wp_kses_post` / `esc_url_raw`
- [x] 1.10 STD-4: সব জায়গায় text domain `draggable-content`, `languages/b-blocks*` মুছুন
- [x] 1.13 STD-9: `apiVersion: 3`
- [x] 2.1 `block.json`-এ নিরপেক্ষ ডিফল্ট কনটেন্ট
- [x] 2.3 Draggable-এর শুরুর পজিশন / offset
- [x] 2.4 মোবাইল badge padding
- [x] 2.5 `render.php`-এর ফাঁকা লাইন
- [x] 1.4 বেছে নেওয়া `isPremium` ফিক্স প্রয়োগ করুন
- [ ] 1.7 / 1.6 / 1.11 বর্তমান (ট্যাগ করা) bpl-tools দিয়ে রিবিল্ড, যাতে `sanitizeCSSValue`, `safeCSSUrl`, `createElement` ভিডিও আর scoped CSS আছে

**মেটাডেটা আর readme**
- [x] 1.3 LIC-7: হেডার, readme, package.json-এ একটাই লাইসেন্স
- [x] 1.8 STD-2: হেডারে `Requires PHP: 7.2`
- [x] 1.9 STD-3: `Requires at least: 6.5` (হেডার + readme), `Tested up to: 7.2`
- [x] 1.1 LIC-2: readme-তে Source Code সেকশন
- [x] 2.2 readme-তে ড্র্যাগের বর্ণনা

**পরিষ্কার আর রিলিজ**
- [x] 1.14 LIB-4: dev/অব্যবহৃত ফাইল মুছুন, `package.json` ছাঁটুন, `.distignore` যোগ করুন
- [ ] 1.2 LIC-3: draggable-card-এ `1.0.1` ট্যাগ আর bpl-tools-এ নতুন ট্যাগ; দুটো রিপোই public করুন
- [ ] 1.16 PROC-4: CI যোগ করুন (PHPCS + Plugin Check)
- [ ] working tree commit করুন (ট্র্যাক করা 34টি ফাইলই এখন HEAD `1380918` থেকে আলাদা)
- [ ] চেকলিস্ট রিভিউ আবার চালান

---

## 5. যা একজন মানুষকে হাতে চেক করতে হবে

1. **PROC-1:** রিভিউ ইমেইল এলে প্রতিটি আইটেম এই ফাইলের সাথে মিলিয়ে দেখুন।
2. **PROC-3:** অন্য কোনো মডেল দিয়ে এই অডিট ক্রস-চেক করুন।
3. **LIC-1:** `package.json` থেকে GSAP আর Fancybox সরানোর পর নিশ্চিত হোন `build/`-এ কোনোটাই নেই।
4. **TRL-1 / TRL-4:** রিবিল্ডের পর Advanced > Transform আর Background (Video-সহ) এখনো দেখাচ্ছে কিনা দেখুন।
5. **TRL-7:** WP 6.5 আর 7.2-এ General > Badge আর Body খুলে দেখুন TinyMCE এডিটর লোড ও সেভ হয় কিনা (`TinyEditor` `wp.editor.initialize` কল করে, অথচ এই প্লাগইন এডিটর enqueue করে না)। একটা zip বানিয়ে দেখুন তাতে `draggable-content.php` আছে কিনা।
6. **SVC-2:** gnu.org লাইসেন্স লিংক ব্রাউজারে খুলে দেখুন (curl 403 পেয়েছে)। প্লাগইন অনুমোদন না পাওয়া পর্যন্ত `wordpress.org/support/plugin/draggable-content/` লিংক 404 দেবে।
7. **LIB-1:** বান্ডল করা Immer (10.1.1) আর ace-builds / react-ace সর্বশেষ ভার্সন কিনা দেখুন; readme-তে লাইব্রেরির তালিকা যোগ করুন।
8. **RDM-4:** অনুমোদনের পর SVN-এ trunk commit করুন আর `tags/1.0.1` তৈরি করুন।
9. **RDM-5:** working tree রিভিউ করে commit করুন, যাতে git আর SVN আপলোড একই থাকে।
