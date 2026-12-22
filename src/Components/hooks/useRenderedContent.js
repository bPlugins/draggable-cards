import apiFetch from '@wordpress/api-fetch';
import { useEffect, useState } from 'react';

const hasShortcode = (content = '') => /\[[a-z]/i.test(content);

// "Add Media" saves videos, audio and galleries as shortcodes, which only PHP can run. When the card has one, this gets
// the finished content from render.php through WordPress's own block renderer, so the editor shows what the site shows.
export const useRenderedContent = (badge = '', body = '') => {
	const [rendered, setRendered] = useState(null);

	useEffect(() => {
		if (!hasShortcode(badge) && !hasShortcode(body)) {
			setRendered(null);
			return;
		}

		let isCurrent = true;

		// Waits for a pause in typing
		const timer = setTimeout(() => {
			apiFetch({
				path: '/wp/v2/block-renderer/b-blocks/draggable?context=edit',
				method: 'POST',
				data: { attributes: { badge: { content: badge }, body: { content: body } } }
			}).then(({ rendered: html }) => {
				const el = new DOMParser().parseFromString(html, 'text/html').querySelector('[data-attributes]');
				const attributes = JSON.parse(el.dataset.attributes);

				if (isCurrent) setRendered({ badge: attributes.badge.content, body: attributes.body.content });
			}).catch(() => {
				// The shortcode text stays visible
				if (isCurrent) setRendered(null);
			});
		}, 400);

		return () => {
			isCurrent = false;
			clearTimeout(timer);
		};
	}, [badge, body]);

	return rendered || { badge, body };
};
