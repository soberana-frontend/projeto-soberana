'use client';

import { useEffect } from 'react';

/**
 * Scrolls to the section in the address (/#equipe) once the page is ready. The content is streamed
 * and revealed after the browser's own attempt, which then finds nothing to scroll to.
 */
export default function ScrollToHash() {
	useEffect(() => {
		const id = window.location.hash.slice(1);
		if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
	}, []);

	return null;
}
