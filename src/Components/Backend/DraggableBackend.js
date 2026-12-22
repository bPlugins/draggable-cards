import { safeHTML } from '@wordpress/dom';

import { useDrag } from '../hooks/useDragg';
import { useRenderedContent } from '../hooks/useRenderedContent';

const DraggableBackend = ({ attributes, setAttributes }) => {
    const { body, badge, container } = attributes;
    const content = useRenderedContent(badge.content, body.content);
    const { position, isDragging, dragProps } = useDrag({
        savedPosition: container.position,
        // Save once when the drag ends, so one drag is one undo step.
        onDragEnd: (newPosition) => setAttributes({ container: { ...container, position: newPosition } })
    });

    return <>
        <div {...dragProps} className="drgable-container" style={{ top: position.y + "%", left: position.x + "%", transition: isDragging ? 'none' : 'all 0.3s ease', position: 'fixed' }}>

            <div className="drgable-card">

                {/* Badge */}
                <div className="drgable-badge" dangerouslySetInnerHTML={{ __html: safeHTML(content.badge) }} />

                {/* Main Content */}
                <div className="drgable-main-content" dangerouslySetInnerHTML={{ __html: safeHTML(content.body) }} />

            </div>
        </div>
    </>
}
export default DraggableBackend;