=== Draggable Content – Floating Card Visitors Can Move ===
Contributors:		bplugins, muradwahid
Donate link:		https://gum.co/wpdonate/
Tags:			draggable, drag and drop, floating, card, gutenberg block
Requires at least: 6.7
Tested up to: 7.2
Stable tag: 1.1.0
Requires PHP: 7.4
License:		GPLv3 or later
License URI:		https://www.gnu.org/licenses/gpl-3.0.html

Add a floating card that visitors can drag around the page. Fill it with text, images, videos, links or shortcodes.

== Description ==

**Draggable Content adds a floating, draggable card to the WordPress block editor.** Use it for an announcement, an offer, opening hours or a short video. The card stays on screen while people scroll, and they can drag it aside when it covers something they want to read.

Each card has two parts: a badge at the top and a content area below it. You drag the card to its starting place in the editor, and visitors can move it from there.

= What you can use a draggable card for =

* **Announcements:** share news, an event or a change in opening hours.
* **Offers:** show a discount with a link or button to the right page.
* **Videos:** keep a short video in view while visitors read.
* **Tips and help:** place a hint or a contact link next to your content.

= Features =

* **Drag and drop placement:** drag the card in the editor, or set its horizontal and vertical position with sliders.
* **Works with mouse, touch and keyboard:** visitors drag the card with a mouse, drag its badge on a touch screen, or move it with the arrow keys.
* **Any content:** add text, images, videos, audio, galleries, links and shortcodes.
* **Clickable links and buttons:** they keep working inside the card.
* **Stays on the screen:** a card placed on a wide screen is moved back into view on a phone.
* **Your own design:** set the colors, background, border and rounded corners of the badge and the content area.
* **Responsive settings:** choose a different width, height and padding for desktop, tablet and mobile.
* **Several cards on one page:** each card has its own content, position and style.
* **Readable without JavaScript:** the content is still shown, but the card can't be moved.

= How to add a draggable card =

1. Open a page or post in the block editor.
2. Click the **+** button, search for **Draggable Content** and add the block.
3. Write your badge and body content in the **General** tab of the block settings.
4. Drag the card to its starting position.
5. Change the look in the **Style** tab, then publish the page.

= Privacy =

The plugin doesn't collect data, set cookies or connect to outside services. Content that you add yourself, such as an embedded video, may load from another website.

= Help and feedback =

Do you have a question or an idea for a new feature? Post it in the [support forum](https://wordpress.org/support/plugin/draggable-cards/).

= Our other plugins on WordPress.org =

* [HTML5 Video Player](https://wordpress.org/plugins/html5-video-player/): embed videos in your posts and pages.
* [PDF Poster](https://wordpress.org/plugins/pdf-poster/): show PDF files inside a page.
* [Document Embedder](https://wordpress.org/plugins/document-emberdder/): show documents on your site.
* [3D Viewer](https://wordpress.org/plugins/3d-viewer/): display interactive 3D models.


== Installation ==

= From your WordPress dashboard =

1. Go to **Plugins > Add New** and search for **Draggable Content**.
2. Click **Install Now**, then **Activate**.
3. Open a page in the block editor and add the **Draggable Content** block.

= Upload the zip file =

1. Download the plugin's zip file from WordPress.org.
2. Go to **Plugins > Add New > Upload Plugin** and choose the zip file.
3. Click **Install Now**, then activate the plugin.

= With FTP =

1. Unzip the file and upload the `draggable-cards` folder to `/wp-content/plugins/`.
2. Activate **Draggable Content** on the **Plugins** screen.


== Frequently Asked Questions ==

= How do I add a draggable card to a WordPress page? =

Edit the page in the block editor, add the **Draggable Content** block and drag the card where you want it to start. Its content and design are in the block settings on the right.

= Can visitors drag the card on a phone or tablet? =

Yes. On touch screens they drag the card by its badge, so they can still scroll the page from the rest of the card.

= Is the visitor's position saved? =

No. The card starts from the position you chose each time the page loads.

= Can I show the card on every page? =

Yes. With a block theme, add the block to a template or template part in the Site Editor, for example the footer. With a classic theme, add it to a widget area that appears on every page.

= Can visitors close the card? =

No. They can move it out of the way, but there is no close button.

= Can I use more than one card on a page? =

Yes. Add the block as many times as you need.

= Can I add videos and shortcodes? =

Yes. Use **Add Media** for videos, audio and galleries, or type a shortcode in the card's content.

= Can the card be moved with the keyboard? =

Yes. Press Tab until the card is selected, then use the arrow keys.

= Does it work with my theme? =

It works with block themes and classic themes. You need WordPress 6.7 or later and the block editor.


== Screenshots ==

1. Add the Draggable Content block and drag the card to its starting position.
2. Set the size, colors, background, padding and border of the card and its badge.
3. Visitors can move the draggable cards on your site.


== Source Code ==

The JavaScript and CSS in the `build` folder are compiled. Their human-readable source (the `src` folder) and the build tools (`package.json`, `webpack.config.js` and `babel.config.js`) are public on GitHub:

* **Plugin source code:** [github.com/bPlugins/draggable-cards](https://github.com/bPlugins/draggable-cards), version [1.1.0](https://github.com/bPlugins/draggable-cards/tree/1.1.0)
* **Shared components that `src` imports:** [github.com/bPlugins/bpl-tools](https://github.com/bPlugins/bpl-tools), version [3.1.2](https://github.com/bPlugins/bpl-tools/tree/v3.1.2)

Versions 1.0.0 and 1.0.1 were released before this repository was used for releases and have no matching commit in it. Version 1.1.0 and later are tagged there.

To build it yourself, with Node.js 22:

1. Download or clone the plugin source code above.
2. In its folder, run `npm ci`. This also installs the shared components and the libraries below, in the exact versions listed in `package-lock.json`.
3. Run `npm run build`.
4. The compiled files are written to `build`.

= Libraries bundled into the build =

This is compiled into the JavaScript in `build`. Its readable source is in `node_modules` after the steps above.

* **Immer 11.2.26:** Updates nested block settings. MIT. https://github.com/immerjs/immer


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
* One card with broken data no longer stops the other cards on the page
* The text domain is now `draggable-cards`
* Replaced the default content with neutral sample text. Cards whose badge or body text was never edited show the new text after the update
* Removed the Custom CSS and Animation options. Custom CSS saved in a card is no longer applied, so move it to your theme's Additional CSS
* Requires WordPress 6.7 and PHP 7.4 or later

= 1.0.1 - 13 Oct 25 =
* Added Advanced options

= 1.0.0 =
* Initial Release
