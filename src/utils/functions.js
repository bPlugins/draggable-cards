import { sanitizeCSSValue } from '../../../bpl-tools/utils/common';

// Cleans every text value of the Advanced settings before it is printed in a <style> tag, so a saved value can't close
// its rule and restyle the page. Objects, numbers and switches are kept; URLs are cleaned where they are printed.
export const cleanCSSValues = (value, key = '') => {
	if (Array.isArray(value)) return value.map(item => cleanCSSValues(item));

	if (value && 'object' === typeof value) {
		return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, cleanCSSValues(v, k)]));
	}

	return 'string' === typeof value && 'url' !== key ? sanitizeCSSValue(value) : value;
};
