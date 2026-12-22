<?php
if ( ! defined( 'ABSPATH' ) ) exit; // Exit if accessed directly

$block_id = wp_unique_id( 'bPluginsDraggable-' );

// view.js prints these two as HTML, so only markup allowed in posts may reach it. The saved block isn't changed.
// Shortcodes run after the cleaning: "Add Media" inserts videos and audio as shortcodes, and wp_kses_post() would remove
// the <source> tags of their players. WordPress keeps [embed] ("Insert from URL") in its own object.
foreach ( [ 'badge', 'body' ] as $part ) {
	if ( isset( $attributes[ $part ]['content'] ) ) {
		$attributes[ $part ]['content'] = do_shortcode( $GLOBALS['wp_embed']->run_shortcode( wp_kses_post( $attributes[ $part ]['content'] ) ) );
	}
}

foreach ( [ 'normal', 'hover' ] as $state ) {
	if ( isset( $attributes['advanced']['background'][ $state ]['video']['url'] ) ) {
		$attributes['advanced']['background'][ $state ]['video']['url'] = esc_url_raw( $attributes['advanced']['background'][ $state ]['video']['url'] );
	}
}

// HEX flags: esc_attr() leaves existing entities alone, so without them the browser would turn "&lt;img onerror&gt;"
// typed as text into a real tag, and "&quot;" would break the JSON.
$data = wp_json_encode( $attributes, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT );

// WordPress runs shortcodes once more on the whole page. As an entity, "[" is left alone there and the browser decodes it.
$data = str_replace( '[', '&#091;', $data );
?>
<div <?php echo wp_kses_post( get_block_wrapper_attributes() ); ?> id='<?php echo esc_attr( $block_id ); ?>' data-attributes='<?php echo esc_attr( $data ); ?>'></div>
