=== Draggable Content ===
Contributors:		bplugins, muradwahid
Donate link:		https://gum.co/wpdonate/
Tags:			block, draggable, content builder, layout manager, movable content
Requires at least: 6.7
Tested up to: 7.2
Stable tag: 1.1.0
Requires PHP: 7.4
License:		GPLv3 or later
License URI:		https://www.gnu.org/licenses/gpl-3.0.html

Embed draggable cards with any content: text, images, videos or links.

== Description ==

**Revolutionize Content Creation with Draggable Content Blocks**

The Draggable Content Block is a specialized WordPress gutenberg block that introduces a single, powerful feature: a card that you and your visitors can drag around the page. The card has a badge and a content area. Drag it in the editor to choose where it starts; visitors can then move it out of their way on your site.


### Key features include:
- Drag the card in the editor to set its starting position, or type the position in the block settings
- Visitors can drag the card with a mouse, or by its badge on touch screens. Their position is not saved, so the card starts from your position on every page load
- With the keyboard, move to the card with Tab and use the arrow keys
- Links and buttons inside the card stay clickable
- Customizable content blocks that can contain text, images, videos or other media
- Block settings to control appearance and behavior
- Compatible with all modern browsers

= How to use Draggable Content =
- First, install the Draggable Content plugin from the WordPress dashboard.
- Add the Draggable Content from the block category called "widgets" in the Gutenberg editor.
- You can change block settings from the right-side settings sidebar.
- Enjoy!

* For installation help click on Installation Tab


### User Feedback

#### - Did you like this plugin? Dislike it? Have a feature request? [Please share your feedback with us](mailto:support@bplugins.com 'Send feedback')


### ⭐ Check out our other WordPress Plugins-

🔥 **[B Blocks](https://bblockswp.com)** – A collection of blocks for the WordPress block editor.

🔥 **[Html5 Audio Player](https://bplugins.com/products/html5-audio-player)** – Best audio player plugin for WordPress.

🔥 **[Html5 Video Player](https://bplugins.com/products/html5-video-player)** – Best video player plugin for WordPress.

🔥 **[PDF Poster](https://bplugins.com/products/pdf-poster)** – A fully-featured PDF Viewer Plugin for WordPress.

🔥 **[Document Embedder](https://bplugins.com/products/document-embedder)** – Best WordPress Document Embedder Plugin.

🔥 **[3D Viewer](https://bplugins.com/products/3d-viewer)** – Display interactive 3D models on the webs.

🔥 **[Advanced Post Block](https://bplugins.com/products/advanced-post-block)** – Best Post Display Plugin for WordPress.


== Installation ==

### From Gutenberg Editor:
1. Go to the WordPress Block/Gutenberg Editor
2. Search For **Draggable Content**
3. Click on the **Draggable Content** to add the block

### Download & Upload:
1. Download the **Draggable Content** plugin (*.zip file*)
2. In your admin area, go to the Plugins menu and click on **Add New**
3. Click on **Upload Plugin** and choose the **`draggable-cards.zip`** file and click on **Install Now**
4. Activate the plugin and Enjoy!

### Manually:
1. Download and upload the **Draggable Content** plugin to the **`/wp-content/plugins/`** directory
2. Activate the plugin through the Plugins menu in WordPress


== Frequently Asked Questions ==

= Does it work with any WordPress theme? =

Yes, it will work with any standard WordPress theme.

= Can I change block settings? =

Yes, you can change block settings from the Gutenberg block editor's right sidebar.

= How many times can I reuse a block? =

You can use unlimited times as you want.

= Where can I get support? =

You can post your questions on the [support forum here](https://wordpress.org/support/plugin/draggable-cards/)


== Screenshots ==

1. Add Draggable Content
2. Gutenberg Settings
3. Preview


== Source Code ==

The JavaScript and CSS in the `build` folder are compiled. Their human-readable source (the `src` folder) and the build tools (`package.json`, `webpack.config.js` and `babel.config.js`) are public on GitHub:

* **Plugin source code:** [github.com/bPlugins/draggable-content](https://github.com/bPlugins/draggable-content), version [1.1.0](https://github.com/bPlugins/draggable-content/tree/1.1.0)
* **Shared components that `src` imports:** [github.com/bPlugins/bpl-tools](https://github.com/bPlugins/bpl-tools), version [3.1.2](https://github.com/bPlugins/bpl-tools/tree/v3.1.2)

Versions 1.0.0 and 1.0.1 were released before this repository was used for releases and have no matching commit in it. Version 1.1.0 and later are tagged there.

To build it yourself, with Node.js 18 or later:

1. Download or clone both repositories above, using the named version of `bpl-tools`, and put the `draggable-content` and `bpl-tools` folders side by side in the same parent folder.
2. In `bpl-tools`, run `npm install`.
3. In `draggable-content`, run `npm install`, then `npm run build`.
4. The compiled files are written to `build`.

= Libraries bundled into the build =

This is compiled into the JavaScript in `build`. Its readable source is in `node_modules` after the steps above.

* **Immer 11.2.16:** Updates nested block settings. MIT. https://github.com/immerjs/immer


== Changelog ==

= 1.1.0 - 22 Dec 26 =
* Fixed the card following the mouse after the button was released in the editor
* Added dragging on touch screens
* Fixed the badge padding on mobile
* Fixed videos, audio and galleries added with Add Media not showing on the site. Other shortcodes inside a card now run too
* Card content and style values are now sanitized before they are shown
* Fixed the Site Editor and the Widgets screen crashing when the card was added
* Fixed an error on the page when a saved setting had the wrong type
* The card now always starts inside the screen, also on phones
* The card can be moved with the arrow keys, and its content is shown when JavaScript is off
* The text domain is now `draggable-cards`
* Replaced the default content with neutral sample text
* Requires WordPress 6.7 and PHP 7.4 or later

= 1.0.1 - 13 Oct 25 =
* Added Advanced options

= 1.0.0 =
* Initial Release
