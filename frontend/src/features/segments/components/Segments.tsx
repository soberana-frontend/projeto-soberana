import Image from 'next/image';
import Link from 'next/link';
import { getSegments } from '@/lib/content';
import { slugify } from '@/lib/slug';
import type { SegmentItem } from '@/lib/types';
import { buildSegmentContent, segmentPath } from '../segment-content';
import { SEGMENT_PHOTOS } from '../segment-photos';
import SegmentSlider from './SegmentSlider';

export default async function Segments() {
	const segments: SegmentItem[] = await getSegments();

	return (
		<section id="segmentos">
			<div className="w">
				<p className="eyebrow">Para quem atuamos</p>
				<h2>Cada ambiente, com seus próprios riscos</h2>
				<p className="sub2">O plano de cada operação parte do local, da rotina e de quem circula por ali.</p>
				<SegmentSlider count={segments.length}>
					{segments.map((seg) => {
						const slug = slugify(seg.title);
						const photo = SEGMENT_PHOTOS[slug];
						const { subsegments } = buildSegmentContent(seg.title, seg.description);

						return (
							<li key={seg.id} className={`seg-card seg-${slug}`}>
								<div className="seg-photo">
									<span className="seg-img" aria-hidden="true">
										{photo && (
											<Image src={photo} alt="" fill sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw" />
										)}
									</span>
									<h3>
										<Link href={segmentPath(seg.title)}>{seg.title}</Link>
									</h3>
								</div>
								<div className="seg-body">
									<p>{seg.description}</p>
									{subsegments.length > 0 && (
										<ul className="seg-list" aria-label={`Exemplos em ${seg.title.toLowerCase()}`}>
											{subsegments.slice(0, 3).map((sub) => (
												<li key={sub}>{sub}</li>
											))}
										</ul>
									)}
									<span className="seg-cta" aria-hidden="true">
										Ver o que o plano cobre
									</span>
								</div>
							</li>
						);
					})}
				</SegmentSlider>
			</div>
		</section>
	);
}
