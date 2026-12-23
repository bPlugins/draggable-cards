import { sanitizeCSSValue } from '../../../bpl-tools/utils/common';

// Cleans every text value of the Advanced settings before it is printed in a <style> tag, so a saved value can't close
// its rule and restyle the page. Objects, numbers and switches are kept; URLs are cleaned where they are printed. Empty
// (null) values are left out, so the defaults apply.
// A value with nothing to clean is returned itself, not as a copy: bpl-tools' Gradient saves again whenever it gets a new
// object, so copies would loop.
export const cleanCSSValues = (value, key = '') => {
	if (Array.isArray(value)) {
		const items = value.map(item => cleanCSSValues(item));

		return items.every((item, i) => item === value[i]) ? value : items;
	}

	if (value && 'object' === typeof value) {
		const entries = Object.entries(value);
		const cleaned = entries.filter(([, v]) => null !== v).map(([k, v]) => [k, cleanCSSValues(v, k)]);

		return cleaned.length === entries.length && cleaned.every(([k, v]) => v === value[k]) ? value : Object.fromEntries(cleaned);
	}

	return 'string' === typeof value && 'url' !== key ? sanitizeCSSValue(value) : value;
};
