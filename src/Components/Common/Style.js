import { mobileBreakpoint, tabBreakpoint } from "../../../../bpl-tools/utils/data";
import { getBackgroundCSS, getBorderBoxCSS, getBoxCSS, getMultiShadowCSS, isValidCSS } from "../../../../bpl-tools/utils/getCSS"

import generateCSS from "../../../../bpl-tools/Advanced/generateCSS";

import { cleanCSSValues } from "../../utils/functions";



const Style = ({ attributes, id, isBackend=false }) => {
	const { body, badge, advanced } = cleanCSSValues(attributes);
	const mainSl = `#${id}`;
	const container = `${mainSl} .drgable-container`;
	const cardSl = `${container} .drgable-card`;
	const bodySl = `${cardSl} .drgable-main-content`;
	const badgeSl = `${container} .drgable-badge`;

	return <style dangerouslySetInnerHTML={{
		__html: `
		${bodySl}{
			${isValidCSS("width",body?.desktop?.width)}
			${isValidCSS("height", body?.desktop?.height)}
			box-shadow:${getMultiShadowCSS(body.shadow)};
			${getBackgroundCSS(body.bg)}
			${isValidCSS("padding", getBoxCSS(body?.desktop?.padding))}
			${isValidCSS('color', body?.color)}
			${getBorderBoxCSS(body.border)}
			${isValidCSS("border-radius", getBoxCSS(body?.radius))}
		
		}

		${badgeSl}{
			${isValidCSS("width",badge?.desktop?.width)}
			${isValidCSS("height", badge?.desktop?.height)}
			${isValidCSS("border-radius", getBoxCSS(badge?.radius))}
			${getBorderBoxCSS(badge.border)}
			${isValidCSS('color', badge?.color)}
			${getBackgroundCSS(badge.bg)}
			${isValidCSS("padding", getBoxCSS(badge?.desktop?.padding))}
		}

		${tabBreakpoint}{
			${bodySl}{
				${isValidCSS("width", body?.tablet?.width)}
				${isValidCSS("height", body?.tablet?.height)}
				${isValidCSS("padding", getBoxCSS(body?.tablet?.padding))}
			}
			${badgeSl}{
				${isValidCSS("width", badge?.tablet?.width)}
				${isValidCSS("height", badge?.tablet?.height)}
				${isValidCSS("padding", getBoxCSS(badge?.tablet?.padding))}
			}
		}

		${mobileBreakpoint}{
			${bodySl}{
				${isValidCSS("width", body?.mobile?.width)}
				${isValidCSS("height", body?.mobile?.height)}
				${isValidCSS("padding", getBoxCSS(body?.mobile?.padding))}
			}
			${badgeSl}{
				${isValidCSS("width", badge?.mobile?.width)}
				${isValidCSS("height", badge?.mobile?.height)}
				${isValidCSS("padding", getBoxCSS(badge?.mobile?.padding))}
			}
		}

		${generateCSS(id, { ...advanced, css: '' }, isBackend)}

	`}} />;
}
export default Style;