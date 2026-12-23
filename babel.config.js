const { resolve } = require('path');
const textDomainPlugin = require('bpl-tools/i18n/babel-plugin-text-domain');

// bpl-tools prints CSS for settings that this block doesn't have: video background, mask, transform, position, floating,
// motion effects and scroll animation. Their calls become '' here, so none of that code is in the build.
const unusedCSS = ['getVideoCSS', 'getMaskCSS', 'getTransformCSS', 'positionCSS', 'floatingCSS', 'motionEffectsCSS', 'animationFn'];

const isBplTools = (filename = '') => /[\\/]bpl-tools[\\/]/.test(filename);

const adaptBplTools = ({ types: t }) => ({
	name: 'adapt-bpl-tools',
	visitor: {
		// Gives bpl-tools the withSelect that also works on the Widgets screen
		ImportDeclaration(path, { filename }) {
			if (isBplTools(filename) && '@wordpress/data' === path.node.source.value) {
				path.node.source = t.stringLiteral(resolve(__dirname, 'src/utils/data.js'));
			}
		},
		CallExpression(path, { filename }) {
			if (isBplTools(filename) && unusedCSS.includes(path.node.callee.name)) {
				path.replaceWith(t.stringLiteral(''));
			}
		},
		// Lets the build leave out the SVG sanitizer, which nothing here uses
		NewExpression(path) {
			if ('SVGSanitizer' === path.node.callee.name) {
				path.addComment('leading', '#__PURE__');
			}
		}
	}
});

// Gives bpl-tools' strings this plugin's text domain. Its own plugin skips everything in node_modules, where bpl-tools is
// installed here, so it gets the path without that folder.
const addTextDomain = babel => {
	const { CallExpression } = textDomainPlugin(babel).visitor;

	return {
		name: 'add-text-domain',
		visitor: {
			CallExpression(path, { opts, filename = '' }) {
				CallExpression(path, { opts, filename: filename.replace(/[\\/]node_modules[\\/]bpl-tools[\\/]/, '/bpl-tools/') });
			}
		}
	};
};

module.exports = {
	presets: ['@wordpress/babel-preset-default'],
	plugins: [
		adaptBplTools,
		[addTextDomain, { domain: 'draggable-cards' }]
	]
};
