import { useDrag } from '../hooks/useDragg';

const Draggable = ({ attributes, label }) => {
	const { body, badge, container } = attributes;
	const { position, isDragging, dragProps, keyProps } = useDrag({ savedPosition: container.position });

	return <>
		<div {...dragProps} {...keyProps} role="group" aria-label={label} className="drgable-container" style={{ top: position.y + "%", left: position.x + "%", transition: isDragging ? 'none' : 'all 0.3s ease', position: 'fixed' }}>
			
			<div className="drgable-card">

				{/* Badge */}
				<div className="drgable-badge" dangerouslySetInnerHTML={{ __html: badge.content }}/>

				{/* Main Content */}
				<div className="drgable-main-content" dangerouslySetInnerHTML={{ __html: body.content }} />

			</div>
		</div>
	</>
}
export default Draggable;