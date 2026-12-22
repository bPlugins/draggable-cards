import { useEffect, useRef, useState } from 'react';

const defaultPosition = { x: 40, y: 35 };

// Drags a position: fixed element. The position is a percentage of the viewport.
// Pointer capture sends every move/up event to the element itself, so the drag also ends
// inside the editor iframe and when the pointer is released outside the window.
export const useDrag = ({ savedPosition = defaultPosition, onDragEnd }) => {
	const [position, setPosition] = useState(savedPosition);
	const [isDragging, setIsDragging] = useState(false);
	const dragRef = useRef(null);

	useEffect(() => {
		setPosition(savedPosition);
	}, [savedPosition.x, savedPosition.y]);

	const onPointerDown = (e) => {
		if (e.button !== 0 || !e.isPrimary) return;

		// Keep links, buttons, fields and media players inside the content usable.
		if (e.target.closest('a, button, input, select, textarea, label, video, audio, .mejs-container')) return;

		// On touch screens only the badge drags, so the page can still be scrolled from the content.
		if (e.pointerType === 'touch' && !e.target.closest('.drgable-badge')) return;

		const el = e.currentTarget;
		// The editor canvas is an iframe, so measure the document the element is in.
		const { clientWidth, clientHeight } = el.ownerDocument.documentElement;

		el.setPointerCapture(e.pointerId);
		dragRef.current = {
			pointerId: e.pointerId,
			startX: e.clientX,
			startY: e.clientY,
			start: position,
			last: null,
			viewWidth: clientWidth,
			viewHeight: clientHeight,
			maxX: Math.max(0, 100 - (el.offsetWidth / clientWidth) * 100),
			maxY: Math.max(0, 100 - (el.offsetHeight / clientHeight) * 100)
		};
		setIsDragging(true);
	};

	const onPointerMove = (e) => {
		const drag = dragRef.current;
		if (!drag || drag.pointerId !== e.pointerId) return;
		if (!drag.last && e.clientX === drag.startX && e.clientY === drag.startY) return;

		const x = drag.start.x + ((e.clientX - drag.startX) / drag.viewWidth) * 100;
		const y = drag.start.y + ((e.clientY - drag.startY) / drag.viewHeight) * 100;

		drag.last = {
			x: Math.min(Math.max(0, x), drag.maxX),
			y: Math.min(Math.max(0, y), drag.maxY)
		};
		setPosition(drag.last);
	};

	// Runs on release, on cancel and when the capture is lost. Only the first one counts.
	const endDrag = (e) => {
		const drag = dragRef.current;
		if (!drag || drag.pointerId !== e.pointerId) return;

		dragRef.current = null;
		setIsDragging(false);
		if (drag.last) onDragEnd?.(drag.last);
	};

	// Stops text selection and the browser's own image dragging.
	const onMouseDown = (e) => {
		if (dragRef.current) e.preventDefault();
	};

	return {
		position,
		isDragging,
		dragProps: {
			onPointerDown,
			onPointerMove,
			onPointerUp: endDrag,
			onPointerCancel: endDrag,
			onLostPointerCapture: endDrag,
			onMouseDown
		}
	};
};
