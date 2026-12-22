const defaultConfig = require('@wordpress/scripts/config/webpack.config');
const ESLintPlugin = require('eslint-webpack-plugin');
const postcss = require('postcss');
const { resolve } = require('path');
const { NormalModuleReplacementPlugin } = require('webpack');

// bpl-tools' stylesheet has a few rules without a prefix, which would restyle core and other plugins' blocks in the
// editor. bpl-tools itself is left as it is: this keeps those rules inside this block's settings and popovers.
// :where() adds no specificity, so the settings look the same as before.
const settingsHosts = ':where(.bPlTabPanel,.bPlDropdownPopover,.bPlCustomPopoverChildren,.my-popover-content-classname)';
const isCanvasOverride = selector => /^(\.edit-post-visual-editor|\.block-editor-block-list__block\[|\.wp-block\[)/.test(selector);
const isUnprefixed = selector => /^\.((gap|mt|mb|ml|mr)\d+$|panel-custom-color-control-container|components-button\.has-icon \.dashicon)/.test(selector);

const scopeEditorCSS = css => {
	const root = postcss.parse(css);

	root.walkRules(rule => {
		const selectors = rule.selectors
			.filter(selector => !isCanvasOverride(selector))
			.map(selector => isUnprefixed(selector) ? `${settingsHosts} ${selector}` : selector);

		if (selectors.length) {
			rule.selectors = selectors;
		} else {
			rule.remove();
		}
	});

	return root.toString();
};

class ScopeEditorCSSPlugin {
	apply(compiler) {
		const { Compilation, sources } = compiler.webpack;

		compiler.hooks.thisCompilation.tap('ScopeEditorCSSPlugin', compilation => {
			compilation.hooks.processAssets.tap({ name: 'ScopeEditorCSSPlugin', stage: Compilation.PROCESS_ASSETS_STAGE_ADDITIONS }, assets => {
				if (assets['index.css']) {
					compilation.updateAsset('index.css', source => new sources.RawSource(scopeEditorCSS(source.source().toString())));
				}
			});
		});
	}
}

const plugins = defaultConfig.plugins.filter(p => {
	if (Object.values(p).length === 2 && Object.values(p)?.[1]['filename'] && Object.values(p)?.[1]['filename'] === '[name]-rtl.css') {
		return false;
	}
	return true;
});

module.exports = {
	...defaultConfig,
	plugins: [
		...plugins,
		new ESLintPlugin(),
		new ScopeEditorCSSPlugin(),
		new NormalModuleReplacementPlugin(/^\.\/CustomCSS$/, resolve(__dirname, 'src/utils/NoCustomCSS.js'))
	],
	optimization: {}
};