import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import CtaBanner from '@/components/ui/CtaBanner';
import PageHero from '@/components/ui/PageHero';
import { segmentIcon } from '@/features/segments/components/SegmentIcons';
import { buildSegmentContent, segmentPath, type SegmentContent } from '@/features/segments/segment-content';
import { SEGMENT_PHOTOS } from '@/features/segments/segment-photos';
import { getSegments } from '@/lib/content';
import { slugify } from '@/lib/slug';
import type { SegmentItem } from '@/lib/types';

interface SegmentPageData {
	segment: SegmentItem;
	content: SegmentContent;
	others: SegmentItem[];
}

async function loadSegment(slug: string): Promise<SegmentPageData | null> {
	const segments = await getSegments();
	const segment = segments.find((item) => slugify(item.title) === slug);
	if (!segment) return null;

	return {
		segment,
		content: buildSegmentContent(segment.title, segment.description),
		others: segments.filter((item) => item.id !== segment.id),
	};
}

export async function generateStaticParams() {
	const segments = await getSegments();
	return segments.map((segment) => ({ slug: slugify(segment.title) }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
	const { slug } = await params;
	const data = await loadSegment(slug);
	if (!data) return { title: 'Segmento não encontrado – Soberana Segurança e Vigilância' };

	return {
		title: `${data.content.headline} – Soberana Segurança e Vigilância`,
		description: data.content.intro,
		alternates: { canonical: segmentPath(data.segment.title) },
	};
}

export default async function SegmentoPage({ params }: { params: Promise<{ slug: string }> }) {
	const { slug } = await params;
	const data = await loadSegment(slug);
	if (!data) notFound();

	const { segment, content, others } = data;

	return (
		<>
			<PageHero eyebrow="Segmentos atendidos" title={content.headline} photo={SEGMENT_PHOTOS[slug]} />

			<main className="seg-page">
				<section>
					<div className="w seg-intro">
						<span className="seg-icon" aria-hidden="true">
							{segmentIcon(segment.title)}
						</span>
						<p>{content.intro}</p>
						{content.subsegments.length > 0 && (
							<ul className="seg-sub-list" aria-label="Onde este plano se aplica">
								{content.subsegments.map((sub) => (
									<li key={sub}>{sub}</li>
								))}
							</ul>
						)}
					</div>
				</section>

				{content.blocks.map((block) => (
					<section key={block.title}>
						<div className="w">
							<h2>{block.title}</h2>
							<ul className="seg-block-list">
								{block.items.map((item) => (
									<li key={item}>{item}</li>
								))}
							</ul>
						</div>
					</section>
				))}

				{content.note && (
					<section>
						<div className="w">
							<p className="seg-note">{content.note}</p>
						</div>
					</section>
				)}

				{others.length > 0 && (
					<section>
						<div className="w">
							<h2>Outros segmentos</h2>
							<ul className="seg-others">
								{others.map((other) => (
									<li key={other.id}>
										<Link href={segmentPath(other.title)}>
											<span className="seg-others-icon" aria-hidden="true">
												{segmentIcon(other.title)}
											</span>
											<span>
												<strong>{other.title}</strong>
												<small>{other.description}</small>
											</span>
										</Link>
									</li>
								))}
							</ul>
							<Link className="seg-back" href="/#segmentos">
								<span aria-hidden="true">←</span> Voltar para todos os segmentos
							</Link>
						</div>
					</section>
				)}
			</main>

			<CtaBanner />
		</>
	);
}
