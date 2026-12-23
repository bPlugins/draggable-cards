import { PanelBody } from "@wordpress/components";
import { Label } from "../../../../../../bpl-tools/Components";
import { __ } from "@wordpress/i18n";
import { RangeControl } from "@wordpress/components";

import ContentEditor from "./ContentEditor";

const General = (props) => {
	const { attributes, setAttributes } = props;
	const { body, badge, container } = attributes;
	return <>
		<PanelBody className="bPlPanelBody" title={__("Badge", "draggable-cards")} initialOpen={true}>
			<ContentEditor label={__("Badge content", "draggable-cards")} value={badge.content} onChange={value => setAttributes({ badge: { ...badge, content: value } })} />
		</PanelBody>

		<PanelBody className="bPlPanelBody" title={__("Body", "draggable-cards")} initialOpen={false}>
			<ContentEditor label={__("Body content", "draggable-cards")} value={body.content} onChange={value => setAttributes({ body: { ...body, content: value } })} />
		</PanelBody>
		
		<PanelBody className="bPlPanelBody" title={__("Position", "draggable-cards")} initialOpen={false}>
			<Label className="mt10">{__("Initial Position", "draggable-cards")}</Label>
			<RangeControl className="mt3" label={__("Position X:", "draggable-cards")} value={container.position?.x} __nextHasNoMarginBottom __next40pxDefaultSize min={0} max={100} onChange={value => setAttributes({ container: { ...container, position: { ...container.position, x: value } } })} />

			<RangeControl label={__("Position Y:", "draggable-cards")} value={container.position?.y} __nextHasNoMarginBottom __next40pxDefaultSize min={0} max={100} onChange={value => setAttributes({ container: { ...container, position: { ...container.position, y: value } } })} />
		</PanelBody>
	</>
}
export default General;