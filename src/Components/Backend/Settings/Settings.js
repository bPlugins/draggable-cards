import { InspectorControls } from '@wordpress/block-editor';
import { TabPanel } from '@wordpress/components';

import Advanced from '../../../../../bpl-tools/Advanced/Free';

import { cleanCSSValues } from '../../../utils/functions';
import { generalStyleTabs } from '../../../utils/options';
import General from './General/General';
import Style from './Style/Style';

// No animation (its library isn't bundled) and no custom CSS (it could restyle the whole page)
const advancedSections = {
	dimension: ['padding', 'margin', 'width'],
	background: ['normal', 'hover', 'overlay'],
	borderShadow: ['normal', 'hover', 'border', 'shadow'],
	visibility: ['zIndex', 'overflow'],
	responsive: true
};

// Opening a panel closes the others. Only real clicks count, so the clicks made here don't start it again.
const closeOtherPanels = (e) => {
	const toggle = e.target.closest('.bPlPanelBody > h2 > button');
	if (!toggle || !e.isTrusted) return;

	// Overlay is a panel inside Background, which has to stay open
	const panel = toggle.closest('.bPlPanelBody');
	if (panel.parentElement.closest('.bPlPanelBody')) return;

	e.currentTarget.querySelectorAll('.bPlPanelBody > h2 > button[aria-expanded="true"]').forEach(other => {
		if (other !== toggle) other.click();
	});
};

const Settings = (props) => {
	const { attributes, setAttributes } = props;
	const { advanced } = attributes;

	return <>
		<InspectorControls>
			<div onClick={closeOtherPanels}><TabPanel className='bPlTabPanel' activeClass='activeTab' tabs={generalStyleTabs}>{tab => <>
				{'general' === tab.name && <>
					<General {...props} />
				</>}

				{'style' === tab.name && <>
					<Style {...props} />
				</>}

				{'advanced' === tab.name && <>
					{/* The controls print these values as CSS, so they get a cleaned copy. Custom CSS from 1.0.x is kept as saved. */}
					<Advanced enabled={advancedSections} advanced={cleanCSSValues(advanced)} onChange={value => setAttributes({ advanced: { ...value, css: advanced.css } })} />
				</>}

			</>}</TabPanel></div>
		</InspectorControls>
	</>;
};
export default Settings;