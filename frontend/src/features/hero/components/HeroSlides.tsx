'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { HERO_SLIDES } from '../hero-slides';

const INTERVAL_MS = 5000;
const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

function subscribe(onChange: () => void) {
	const query = window.matchMedia(REDUCED_MOTION);
	query.addEventListener('change', onChange);
	return () => query.removeEventListener('change', onChange);
}

/** Background photos of the hero, with the name of the service or client type shown in each one. */
export default function HeroSlides() {
	const reducedMotion = useSyncExternalStore(subscribe, () => window.matchMedia(REDUCED_MOTION).matches, () => false);
	const [active, setActive] = useState(0);
	// Photos already requested: the first one, then always one ahead of the current
	const [ready, setReady] = useState(1);
	const [choice, setChoice] = useState<'play' | 'pause' | null>(null);
	const playing = choice ? choice === 'play' : !reducedMotion;

	useEffect(() => {
		if (!playing) return;
		const timer = setTimeout(() => {
			const next = (active + 1) % HERO_SLIDES.length;
			setActive(next);
			setReady((count) => Math.max(count, Math.min(next + 2, HERO_SLIDES.length)));
		}, INTERVAL_MS);
		return () => clearTimeout(timer);
	}, [active, playing]);

	const slide = HERO_SLIDES[active];

	return (
		<>
			<div className="hero-photos" aria-hidden="true">
				{HERO_SLIDES.slice(0, ready).map((item, index) => (
					<Image
						key={item.title}
						className={index === active ? 'on' : undefined}
						src={item.photo}
						alt=""
						fill
						sizes="(min-width: 1024px) 65vw, 100vw"
						style={{ objectPosition: item.position }}
						loading="eager"
						fetchPriority={index === 0 ? 'high' : 'low'}
						onLoad={index === 0 ? () => setReady((count) => Math.max(count, 2)) : undefined}
					/>
				))}
			</div>
			<div className="hero-now">
				<button
					type="button"
					onClick={() => setChoice(playing ? 'pause' : 'play')}
					aria-label={playing ? 'Pausar a troca de fotos' : 'Continuar a troca de fotos'}
				>
					<svg viewBox="0 0 24 24" aria-hidden="true">
						<path d={playing ? 'M7 5h3.5v14H7zM13.5 5H17v14h-3.5z' : 'M8 5l11 7-11 7z'} />
					</svg>
				</button>
				<Link href={slide.href}>
					<strong>{slide.title}</strong>
					<span>{slide.text}</span>
				</Link>
			</div>
		</>
	);
}
