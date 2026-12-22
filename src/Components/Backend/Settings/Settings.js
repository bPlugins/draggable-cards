import { InspectorControls } from '@wordpress/block-editor';
import { TabPanel } from '@wordpress/components';

import Advanced from '../../../../../bpl-tools/Advanced/Free';
import { tabController } from '../../../../../bpl-tools/utils/functions';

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

const Settings = (props) => {
	const { attributes, setAttributes } = props;
	const { advanced } = attributes;

	return <>
		<InspectorControls>
			<TabPanel className='bPlTabPanel' activeClass='activeTab' tabs={generalStyleTabs} onSelect={tabController}>{tab => <>
				{'general' === tab.name && <>
					<General {...props} />
				</>}

				{'style' === tab.name && <>
					<Style {...props} />
				</>}

				{'advanced' === tab.name && <>
					<Advanced enabled={advancedSections} advanced={advanced} onChange={value => setAttributes({ advanced: value })} />
				</>}

			</>}</TabPanel>
		</InspectorControls>
	</>;
};
export default Settings;