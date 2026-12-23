import { withSelect as coreWithSelect } from '@wordpress/data';

export * from '@wordpress/data';

// The Widgets screen has no core/editor store, and the settings read the device from it. They get "Desktop" there.
// babel.config.js gives bpl-tools' components this file too.
const editorFallback = { getDeviceType: () => 'Desktop' };

export const withSelect = mapSelect => coreWithSelect((select, ...args) => mapSelect(
	store => select(store) || ('core/editor' === store ? editorFallback : undefined),
	...args
));
