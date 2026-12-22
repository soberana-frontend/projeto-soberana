import Image, { type StaticImageData } from 'next/image';

interface PageHeroProps {
	eyebrow: string;
	title: string;
	/** Decorative photo behind the title; without it the hero is plain navy. */
	photo?: StaticImageData;
}

export default function PageHero({ eyebrow, title, photo }: PageHeroProps) {
	return (
		<section className={`inst-hero${photo ? ' has-photo' : ''}`}>
			{photo && <Image className="inst-hero-photo" src={photo} alt="" fill sizes="100vw" loading="eager" />}
			<div className="w">
				<p className="eyebrow">{eyebrow}</p>
				<h1>{title}</h1>
			</div>
		</section>
	);
}
