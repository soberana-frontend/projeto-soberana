import Link from 'next/link';
import { getSegments } from '@/lib/content';
import type { SegmentItem } from '@/lib/types';
import { buildSegmentContent, segmentPath } from '../segment-content';
import { segmentIcon } from './SegmentIcons';

export default async function Segments() {
	const segments: SegmentItem[] = await getSegments();

	return (
		<section id="segmentos">
			<div className="w">
				<p className="eyebrow">Para quem atuamos</p>
				<h2>Cada ambiente, com seus próprios riscos</h2>
				<p className="sub2">O plano de cada operação parte do local, da rotina e de quem circula por ali.</p>
				<div className="seg">
					{segments.map((seg) => {
						const content = buildSegmentContent(seg.title, seg.description);
						const href = segmentPath(seg.title);

						return (
							<article key={seg.id}>
								<span className="seg-icon">{segmentIcon(seg.title)}</span>
								<h3>{seg.title}</h3>
								<p>{seg.description}</p>
								{content.subsegments.length > 0 && (
									<ul className="seg-tags" aria-label={`Exemplos em ${seg.title.toLowerCase()}`}>
										{content.subsegments.slice(0, 3).map((sub) => (
											<li key={sub}>{sub}</li>
										))}
									</ul>
								)}
								<Link className="seg-link" href={href} aria-label={`Ver a página de ${seg.title.toLowerCase()}`}>
									Ver o segmento<span aria-hidden="true"> →</span>
								</Link>
							</article>
						);
					})}
				</div>
			</div>
		</section>
	);
}
