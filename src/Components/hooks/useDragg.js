import { useLayoutEffect, useRef, useState } from 'react';

const defaultPosition = { x: 40, y: 35 };
const keyStep = 2;
const keyMoves = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };

const toNumber = (value, fallback) => 'number' === typeof value && Number.isFinite(value) ? value : fallback;

// The editor canvas is an iframe, so measure the document the element is in.
const measure = (el) => {
	const { clientWidth, clientHeight } = el.ownerDocument.documentElement;

	return {
		viewWidth: clientWidth,
		viewHeight: clientHeight,
		maxX: Math.max(0, 100 - (el.offsetWidth / clientWidth) * 100),
		maxY: Math.max(0, 100 - (el.offsetHeight / clientHeight) * 100)
	};
};

const clamp = ({ x, y }, { maxX, maxY }) => ({
	x: Math.min(Math.max(0, x), maxX),
	y: Math.min(Math.max(0, y), maxY)
});

// Drags a position: fixed element. The position is a percentage of the viewport.
// Pointer capture sends every move/up event to the element itself, so the drag also ends
// inside the editor iframe and when the pointer is released outside the window.
export const useDrag = ({ savedPosition, onDragEnd }) => {
	const savedX = toNumber(savedPosition?.x, defaultPosition.x);
	const savedY = toNumber(savedPosition?.y, defaultPosition.y);

	const [position, setPosition] = useState({ x: savedX, y: savedY });
	const [isDragging, setIsDragging] = useState(false);
	const elRef = useRef(null);
	const dragRef = useRef(null);

	// A position saved on a wide screen can be outside a phone's screen, so the card is moved back in. Only the display
	// changes, never the saved position.
	useLayoutEffect(() => {
		const el = elRef.current;
		const view = el.ownerDocument.defaultView;
		const keepInView = () => setPosition(current => clamp(current, measure(el)));

		setPosition(clamp({ x: savedX, y: savedY }, measure(el)));
		view.addEventListener('resize', keepInView);

		return () => view.removeEventListener('resize', keepInView);
	}, [savedX, savedY]);

	const onPointerDown = (e) => {
		if (e.button !== 0 || !e.isPrimary) return;

		// Keep links, buttons, fields and media players inside the content usable.
		if (e.target.closest('a, button, input, select, textarea, label, video, audio, .mejs-container')) return;

		// On touch screens only the badge drags, so the page can still be scrolled from the content.
		if (e.pointerType === 'touch' && !e.target.closest('.drgable-badge')) return;

		const el = e.currentTarget;
		el.setPointerCapture(e.pointerId);
		dragRef.current = {
			pointerId: e.pointerId,
			startX: e.clientX,
			startY: e.clientY,
			start: position,
			last: null,
			...measure(el)
		};
		setIsDragging(true);
	};

	const onPointerMove = (e) => {
		const drag = dragRef.current;
		if (!drag || drag.pointerId !== e.pointerId) return;
		if (!drag.last && e.clientX === drag.startX && e.clientY === drag.startY) return;

		const x = drag.start.x + ((e.clientX - drag.startX) / drag.viewWidth) * 100;
		const y = drag.start.y + ((e.clientY - drag.startY) / drag.viewHeight) * 100;

		drag.last = clamp({ x, y }, drag);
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

	// Arrow keys move the card while it has the focus itself, not something inside it.
	const onKeyDown = (e) => {
		const move = keyMoves[e.key];
		if (!move || e.target !== e.currentTarget || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;

		e.preventDefault();
		const limits = measure(e.currentTarget);
		setPosition(current => clamp({ x: current.x + move[0] * keyStep, y: current.y + move[1] * keyStep }, limits));
	};

	return {
		position,
		isDragging,
		keyProps: { tabIndex: 0, onKeyDown },
		dragProps: {
			ref: elRef,
			onPointerDown,
			onPointerMove,
			onPointerUp: endDrag,
			onPointerCancel: endDrag,
			onLostPointerCapture: endDrag,
			onMouseDown
		}
	};
};
