<?php
if ( ! defined( 'ABSPATH' ) ) exit; // Exit if accessed directly

$block_id = wp_unique_id( 'bPluginsDraggable-' );

// view.js prints these two as HTML, so only markup allowed in posts may reach it. The saved block isn't changed.
// Shortcodes run after the cleaning: "Add Media" inserts videos and audio as shortcodes, and wp_kses_post() would remove
// the <source> tags of their players. WordPress keeps [embed] ("Insert from URL") in its own object.
foreach ( [ 'badge', 'body' ] as $part ) {
	$content = $attributes[ $part ]['content'] ?? '';
	$content = is_string( $content ) ? wp_kses_post( $content ) : '';

	$attributes[ $part ]['content'] = do_shortcode( $GLOBALS['wp_embed']->run_shortcode( $content ) );
}

// HEX flags: esc_attr() leaves existing entities alone, so without them the browser would turn "&lt;img onerror&gt;"
// typed as text into a real tag, and "&quot;" would break the JSON.
$data = wp_json_encode( $attributes, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT );

// WordPress runs shortcodes once more on the whole page. As an entity, "[" is left alone there and the browser decodes it.
$data = str_replace( '[', '&#091;', $data );

// Without JavaScript the card can't be dragged, but its content is still shown at the saved position.
$position = $attributes['container']['position'] ?? [];
$left     = isset( $position['x'] ) && is_numeric( $position['x'] ) ? (float) $position['x'] : 40;
$top      = isset( $position['y'] ) && is_numeric( $position['y'] ) ? (float) $position['y'] : 35;
?>
<div <?php echo wp_kses_post( get_block_wrapper_attributes() ); ?> id='<?php echo esc_attr( $block_id ); ?>' data-label='<?php esc_attr_e( 'Movable card. Use the arrow keys to move it.', 'draggable-cards' ); ?>' data-attributes='<?php echo esc_attr( $data ); ?>'>
	<noscript>
		<div class='drgable-container' style='<?php echo esc_attr( sprintf( 'position:fixed;top:%1$F%%;left:%2$F%%', $top, $left ) ); ?>'>
			<div class='drgable-card'>
				<?php // Cleaned with wp_kses_post() above. The players and embeds that shortcodes add would not survive it here. ?>
				<div class='drgable-badge'><?php echo $attributes['badge']['content']; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></div>
				<div class='drgable-main-content'><?php echo $attributes['body']['content']; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></div>
			</div>
		</div>
	</noscript>
</div>
