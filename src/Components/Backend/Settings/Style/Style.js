import { PanelBody, __experimentalUnitControl as UnitControl, __experimentalBorderBoxControl as BorderBoxControl } from "@wordpress/components";
import { __ } from "@wordpress/i18n";
import { Background, BoxControl, Device, ColorControl } from "../../../../../../bpl-tools/Components";
import { Flex } from "@wordpress/components";

import { withSelect } from "../../../../utils/data";
import { cleanCSSValues } from "../../../../utils/functions";

const Style = props => {
    const { attributes, setAttributes, updateObj ,device } = props;
    const { badge, body } = attributes;
    return <>
        <PanelBody className="bPlPanelBody" title={__("Body", "draggable-cards")} initialOpen={true}>
            <UnitControl label={<Flex>{__("Width", "draggable-cards")} <Device /></Flex>} labelPosition="edge" value={body?.[device]?.width} onChange={value =>updateObj('body',value,device,'width')} />
            
            <UnitControl className="mt10" label={<Flex>{__("Height", "draggable-cards")} <Device /></Flex>} labelPosition="edge" value={body?.[device]?.height} onChange={value => updateObj('body',value,device,'height')} />

            <ColorControl label={__("Color", "draggable-cards")} value={body?.color} onChange={value =>updateObj('body',value,'color')}/>

            <Background label={__("Background", "draggable-cards")} value={body.bg} onChange={value => updateObj('body', value, 'bg')} />
            
            <BoxControl label={<Flex>{__("Padding", "draggable-cards")} <Device /></Flex>} values={body?.[device]?.padding} onChange={value => updateObj('body', value, device, 'padding')} />
            
            <BorderBoxControl label={__("Border", "draggable-cards")} value={cleanCSSValues(body.border)} onChange={value => updateObj('body', value, 'border')} />
            
            <BoxControl className="mt10" label={__('Border Radius', 'draggable-cards')} values={body?.radius} onChange={value => updateObj('body',value,'radius')} />

        </PanelBody>

        <PanelBody className="bPlPanelBody" title={__("Badge", "draggable-cards")} initialOpen={false}>
            
            <UnitControl label={<Flex>{__("Width", "draggable-cards")} <Device /></Flex>} labelPosition="edge" value={badge?.[device]?.width} onChange={value => updateObj('badge',value,device,'width')} />
            
            <UnitControl className="mt10" label={<Flex>{__("Height", "draggable-cards")} <Device /></Flex>} labelPosition="edge" value={badge?.[device]?.height} onChange={value => updateObj('badge',value,device,'height')} />
            
            <ColorControl label={__("Color", "draggable-cards")} value={badge?.color} onChange={value => setAttributes({ badge: { ...badge, color: value } })} />

            <Background label={__("Background", "draggable-cards")} value={badge.bg} onChange={value => setAttributes({ badge: { ...badge, bg: value } })} />

            <BoxControl label={<Flex>{__("Padding", "draggable-cards")} <Device /></Flex>} values={badge?.[device]?.padding} onChange={value => updateObj('badge',value,device,'padding')} />
            
            <BorderBoxControl label={__("Border", "draggable-cards")} value={cleanCSSValues(badge.border)} onChange={value => setAttributes({ badge: { ...badge, border: value } })} />
            
            <BoxControl className="mt10" label={__("Border Radius", "draggable-cards")} values={badge?.radius} onChange={value => setAttributes({ badge: { ...badge, radius: value } })} />
            
            {/* <ShadowControl label={__("Shadow", "draggable-cards")} value={badge.shadow} onChange={value => setAttributes({ badge: { ...badge, shadow: value } })} /> */}
        </PanelBody>


    </>
}
export default withSelect((select) => {
    const { getDeviceType } = select('core/editor');

    return {
        device: getDeviceType()?.toLowerCase(),
    };
})(Style);