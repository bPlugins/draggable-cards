<?php
if ( ! defined( 'ABSPATH' ) ) exit; // Exit if accessed directly

$drgabl_block_id = wp_unique_id( 'bPluginsDraggable-' );

// view.js prints these two as HTML, so only markup allowed in posts may reach it. The saved block isn't changed.
// Shortcodes run after the cleaning: "Add Media" inserts videos and audio as shortcodes, and wp_kses_post() would remove
// the <source> tags of their players. WordPress keeps [embed] ("Insert from URL") in its own object.
$drgabl_attributes = $attributes;
foreach ( [ 'badge', 'body' ] as $drgabl_part ) {
	$drgabl_content = $drgabl_attributes[ $drgabl_part ]['content'] ?? '';
	$drgabl_content = is_string( $drgabl_content ) ? wp_kses_post( $drgabl_content ) : '';

	$drgabl_attributes[ $drgabl_part ]['content'] = do_shortcode( $GLOBALS['wp_embed']->run_shortcode( $drgabl_content ) );
}

// HEX flags: esc_attr() leaves existing entities alone, so without them the browser would turn "&lt;img onerror&gt;"
// typed as text into a real tag, and "&quot;" would break the JSON.
$drgabl_data = wp_json_encode( $drgabl_attributes, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT );

// WordPress runs shortcodes once more on the whole page. As an entity, "[" is left alone there and the browser decodes it.
$drgabl_data  = str_replace( '[', '&#091;', $drgabl_data );
$drgabl_badge = str_replace( '[', '&#091;', $drgabl_attributes['badge']['content'] );
$drgabl_body  = str_replace( '[', '&#091;', $drgabl_attributes['body']['content'] );

// Without JavaScript the card can't be dragged, but its content is still shown at the saved position.
$drgabl_position = $drgabl_attributes['container']['position'] ?? [];
$drgabl_left     = isset( $drgabl_position['x'] ) && is_numeric( $drgabl_position['x'] ) ? (float) $drgabl_position['x'] : 40;
$drgabl_top      = isset( $drgabl_position['y'] ) && is_numeric( $drgabl_position['y'] ) ? (float) $drgabl_position['y'] : 35;
?>
<div <?php echo wp_kses_post( get_block_wrapper_attributes() ); ?> id='<?php echo esc_attr( $drgabl_block_id ); ?>' data-label='<?php esc_attr_e( 'Movable card. Use the arrow keys to move it.', 'draggable-cards' ); ?>' data-attributes='<?php echo esc_attr( $drgabl_data ); ?>'>
	<noscript>
		<div class='drgable-container' style='<?php echo esc_attr( sprintf( 'position:fixed;top:%1$F%%;left:%2$F%%', $drgabl_top, $drgabl_left ) ); ?>'>
			<div class='drgable-card'>
				<?php // Cleaned with wp_kses_post() above. The players and embeds that shortcodes add would not survive it here. ?>
				<div class='drgable-badge'><?php echo $drgabl_badge; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></div>
				<div class='drgable-main-content'><?php echo $drgabl_body; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></div>
			</div>
		</div>
	</noscript>
</div>
