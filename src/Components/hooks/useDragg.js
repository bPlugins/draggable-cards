import { useEffect, useLayoutEffect, useRef, useState } from 'react';

const defaultPosition = { x: 40, y: 35 };
const keyStep = 2;
const bigKeyStep = 10;
const dragThreshold = 4; // px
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

	// Where the card should be. It can be outside a small screen: only the shown position is moved back in, so the card
	// returns to its place when there is room again.
	const wantedRef = useRef({ x: savedX, y: savedY });

	const keepInView = () => {
		if (dragRef.current) return;

		const next = clamp(wantedRef.current, measure(elRef.current));
		setPosition(current => current.x === next.x && current.y === next.y ? current : next);
	};

	useLayoutEffect(() => {
		wantedRef.current = { x: savedX, y: savedY };
		keepInView();
	}, [savedX, savedY]);

	// The card also gets taller or wider after the page has loaded, for example when an image in it appears.
	useLayoutEffect(() => {
		const el = elRef.current;
		const view = el.ownerDocument.defaultView;
		const observer = new view.ResizeObserver(keepInView);

		observer.observe(el);
		view.addEventListener('resize', keepInView);

		return () => {
			observer.disconnect();
			view.removeEventListener('resize', keepInView);
		};
	}, []);

	// Escape cancels the drag and puts the card back. The card isn't focused while it is dragged with a mouse, so the
	// document listens. Capture comes first, so the editor doesn't also react to the key.
	useEffect(() => {
		if (!isDragging) return;

		const doc = elRef.current.ownerDocument;
		const onEscape = (e) => {
			if ('Escape' !== e.key || !dragRef.current) return;

			e.preventDefault();
			e.stopPropagation();
			dragRef.current = null;
			setIsDragging(false);
			keepInView();
		};

		doc.addEventListener('keydown', onEscape, true);

		return () => doc.removeEventListener('keydown', onEscape, true);
	}, [isDragging]);

	const onPointerDown = (e) => {
		if (e.button !== 0 || !e.isPrimary) return;

		// Keep links, buttons, fields and media players inside the content usable.
		if (e.target.closest('a, button, input, select, textarea, label, video, audio, .mejs-container')) return;

		// On touch screens only the badge drags, so the page can still be scrolled from the content.
		if (e.pointerType === 'touch' && !e.target.closest('.drgable-badge')) return;

		const el = e.currentTarget;
		const limits = measure(el);
		el.setPointerCapture(e.pointerId);
		dragRef.current = {
			pointerId: e.pointerId,
			startX: e.clientX,
			startY: e.clientY,
			start: clamp(wantedRef.current, limits),
			last: null,
			...limits
		};
	};

	const onPointerMove = (e) => {
		const drag = dragRef.current;
		if (!drag || drag.pointerId !== e.pointerId) return;

		// A click with a slightly moving hand isn't a drag.
		if (!drag.last) {
			if (Math.hypot(e.clientX - drag.startX, e.clientY - drag.startY) < dragThreshold) return;
			setIsDragging(true);
		}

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
		if (!drag.last) return;

		wantedRef.current = drag.last;
		keepInView();
		onDragEnd?.(drag.last);
	};

	// Stops text selection and the browser's own image dragging.
	const onMouseDown = (e) => {
		if (dragRef.current) e.preventDefault();
	};

	// Arrow keys move the card while it has the focus itself, not something inside it. With Shift it takes bigger steps.
	const onKeyDown = (e) => {
		const move = keyMoves[e.key];
		if (!move || e.target !== e.currentTarget || e.altKey || e.ctrlKey || e.metaKey) return;

		e.preventDefault();
		const limits = measure(e.currentTarget);
		const step = e.shiftKey ? bigKeyStep : keyStep;
		const { x, y } = clamp(wantedRef.current, limits);

		wantedRef.current = clamp({ x: x + move[0] * step, y: y + move[1] * step }, limits);
		keepInView();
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
