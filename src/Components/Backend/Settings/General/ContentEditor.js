import { TextareaControl } from '@wordpress/components';

import { TinyEditor } from '../../../../../../bpl-tools/Components';

// The classic editor isn't there when a user turned off "visual editor" in their profile, or on a screen that doesn't
// load it. The content can still be edited as HTML then.
const ContentEditor = ({ label, value = '', onChange }) => window.tinymce && window.wp?.editor?.initialize ?
	<TinyEditor value={value} onChange={onChange} /> :
	<TextareaControl label={label} value={value} onChange={onChange} rows={8} __nextHasNoMarginBottom />;
export default ContentEditor;
