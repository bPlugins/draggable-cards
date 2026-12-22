import { PanelBody } from "@wordpress/components";
import { Label, TinyEditor } from "../../../../../../bpl-tools/Components";
import { __ } from "@wordpress/i18n";
import { RangeControl } from "@wordpress/components";

const General = (props) => {
	const { attributes, setAttributes } = props;
	const { body, badge, container } = attributes;
	return <>
		<PanelBody className="bPlPanelBody" title={__("Badge", "draggable-content")} initialOpen={true}>
			<TinyEditor value={badge.content} onChange={value => setAttributes({ badge: { ...badge, content: value } })} />
		</PanelBody>

		<PanelBody className="bPlPanelBody" title={__("Body", "draggable-content")} initialOpen={false}>
			<TinyEditor value={body.content} onChange={value => setAttributes({ body: { ...body, content: value } })} />
		</PanelBody>
		
		<PanelBody className="bPlPanelBody" title={__("Position", "draggable-content")} initialOpen={false}>
			<Label className="mt10">{__("Initial Position", "draggable-content")}</Label>
			<RangeControl className="mt3" label={__("Position X:", "draggable-content")} value={container.position.x} min={0} max={100} onChange={value => setAttributes({ container: { ...container, position: { ...container.position, x: value } } })} />

			<RangeControl label={__("Position Y:", "draggable-content")} value={container.position.y} min={0} max={100} onChange={value => setAttributes({ container: { ...container, position: { ...container.position, y: value } } })} />
		</PanelBody>
	</>
}
export default General;