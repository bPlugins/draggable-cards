<?php
/**
 * Plugin Name: Draggable Content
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

class DRGABLPlugin{
	function __construct(){
		add_action( 'init', [ $this, 'onInit' ] );
		add_action( 'enqueue_block_editor_assets', [ $this, 'enqueueClassicEditor' ] );
	}

	function onInit(){
		register_block_type( __DIR__ . '/build' );

		// Core registers block.json scripts without a path, so the plugin's own language files need this.
		wp_set_script_translations( 'b-blocks-draggable-editor-script', 'draggable-cards', plugin_dir_path( __FILE__ ) . 'languages' );
	}

	// The badge and body are edited in the classic editor. The post editor loads it, the Site Editor doesn't.
	function enqueueClassicEditor(){
		wp_enqueue_editor();
	}

}
new DRGABLPlugin();