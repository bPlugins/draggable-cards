<?php
/**
 * Plugin Name: Draggable Content – Floating Card Visitors Can Move
 * Description: A block for displaying a draggable content.
 * Version: 1.1.0
 * Requires at least: 6.7
 * Requires PHP: 7.4
 * Author: bPlugins
 * Author URI: https://profiles.wordpress.org/bplugins/
 * License: GPLv3 or later
 * License URI: https://www.gnu.org/licenses/gpl-3.0.html
 * Text Domain: draggable-cards
 */

// ABS PATH
if ( !defined( 'ABSPATH' ) ) { exit; }

class DRGABL{
	function __construct(){
		add_action( 'init', [ $this, 'onInit' ] );
		add_action( 'enqueue_block_editor_assets', [ $this, 'enqueueClassicEditor' ] );
	}

	function onInit(){
		register_block_type( __DIR__ . '/build' );

		// Core registers block.json scripts without a path, so the plugin's own language files need this.
		wp_set_script_translations( 'b-blocks-draggable-editor-script', 'draggable-cards', plugin_dir_path( __FILE__ ) . 'languages' );
	}

	// The badge and body are edited in the classic editor. WordPress loads it in the post editor, but not on these screens.
	function enqueueClassicEditor(){
		if ( in_array( $GLOBALS['pagenow'] ?? '', [ 'site-editor.php', 'widgets.php' ], true ) ) {
			wp_enqueue_editor();
		}
	}

}
new DRGABL();