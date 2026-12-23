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

// Rules of bpl-tools parts that this block doesn't use: their classes are nowhere in the editor script. Classes that
// WordPress prints itself are never in it, so they don't count. The block icon color would restyle other blocks' icons.
const isCoreClass = name => /^(components|block-editor|dashicons?|css|is|has|wp|edit-post)(-|$)/.test(name);
const isUnused = (selector, script) => /svg\.bPlBlockIcon/.test(selector) ||
	[...selector.matchAll(/\.(-?[a-z_][\w-]*)/gi)].some(([, name]) => !isCoreClass(name) && !new RegExp(`(^|[^\\w-])${name}(?![\\w-])`).test(script));

const scopeEditorCSS = (css, script) => {
	const root = postcss.parse(css);

	root.walkRules(rule => {
		const selectors = rule.selectors
			.filter(selector => !isCanvasOverride(selector) && !isUnused(selector, script))
			.map(selector => isUnprefixed(selector) ? `${settingsHosts} ${selector}` : selector);

		if (selectors.length) {
			rule.selectors = selectors;
		} else {
			rule.remove();
		}
	});

	root.walkAtRules('media', rule => {
		if (!rule.nodes.length) rule.remove();
	});

	return root.toString();
};

class ScopeEditorCSSPlugin {
	apply(compiler) {
		const { Compilation, sources } = compiler.webpack;

		compiler.hooks.thisCompilation.tap('ScopeEditorCSSPlugin', compilation => {
			compilation.hooks.processAssets.tap({ name: 'ScopeEditorCSSPlugin', stage: Compilation.PROCESS_ASSETS_STAGE_ADDITIONS }, assets => {
				if (assets['index.css'] && assets['index.js']) {
					const script = assets['index.js'].source().toString();
					compilation.updateAsset('index.css', source => new sources.RawSource(scopeEditorCSS(source.source().toString(), script)));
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

// bpl-tools is installed from its source, so Babel has to compile it. Other packages, its own included, stay excluded.
const exceptBplTools = /[\\/]node_modules[\\/](?!bpl-tools[\\/](?!node_modules[\\/]))/;
const rules = defaultConfig.module.rules.map(rule => String(rule.exclude) === String(/node_modules/) ? { ...rule, exclude: exceptBplTools } : rule);

module.exports = {
	...defaultConfig,
	module: { ...defaultConfig.module, rules },
	plugins: [
		...plugins,
		new ESLintPlugin(),
		new ScopeEditorCSSPlugin(),
		new NormalModuleReplacementPlugin(/^\.\/CustomCSS$/, resolve(__dirname, 'src/utils/NoCustomCSS.js'))
	],
	optimization: {
		// Keeps the translators' comments, which `npm run i18n` reads from the build
		minimizer: defaultConfig.optimization.minimizer
	}
};