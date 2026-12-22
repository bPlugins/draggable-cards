module.exports = {
	presets: ['@wordpress/babel-preset-default'],
	plugins: [
		// Gives bpl-tools' strings this plugin's text domain. Must come before makepot.
		['../bpl-tools/i18n/babel-plugin-text-domain', { domain: 'draggable-content' }],
		['@wordpress/babel-plugin-makepot', { output: 'languages/draggable-content-js.pot' }]
	]
};
