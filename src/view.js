import { createRoot } from 'react-dom/client';

import './style.scss';
import Draggable from './Components/Frontend/Draggable';
import Style from './Components/Common/Style';

document.addEventListener('DOMContentLoaded', () => {
	const draggableEls = document.querySelectorAll('.wp-block-b-blocks-draggable');
	draggableEls.forEach(draggableEl => {
		let attributes;

		// A card whose data is broken, for example by a plugin that changes the page's HTML, must not stop the other cards.
		try {
			attributes = JSON.parse(draggableEl.dataset.attributes);
		} catch {
			return;
		}

		if (!attributes) return;

		createRoot(draggableEl).render(<>
			<Style attributes={attributes} id={draggableEl.id} />
			<Draggable attributes={attributes} label={draggableEl.dataset.label} />
		</>);

		draggableEl?.removeAttribute('data-attributes');
	});
});