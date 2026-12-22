'use client';

import { useState, type ReactNode, type UIEvent } from 'react';

interface SegmentSliderProps {
	count: number;
	children: ReactNode;
}

/** Segment list. On phones it scrolls sideways and the dots show the position; elsewhere it is a grid (see .seg). */
export default function SegmentSlider({ count, children }: SegmentSliderProps) {
	const [active, setActive] = useState(0);

	const handleScroll = (e: UIEvent<HTMLUListElement>) => {
		const { scrollLeft, scrollWidth, clientWidth } = e.currentTarget;
		const distance = scrollWidth - clientWidth;
		if (distance > 0) setActive(Math.round((scrollLeft / distance) * (count - 1)));
	};

	return (
		<>
			<ul className="seg" onScroll={handleScroll}>
				{children}
			</ul>
			<div className="seg-dots" aria-hidden="true">
				{Array.from({ length: count }, (_, index) => (
					<span key={index} className={index === active ? 'on' : undefined} />
				))}
			</div>
		</>
	);
}
