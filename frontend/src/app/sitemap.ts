import type { MetadataRoute } from 'next';
import { segmentPath } from '@/features/segments/segment-content';
import { getSegments } from '@/lib/content';
import { SITE_URL } from '@/lib/site';

const PAGES = [
	'',
	'/orcamento',
	'/orcamento/limpeza',
	'/institucional',
	'/premios',
	'/parceiros',
	'/trabalhe-conosco',
	'/ouvidoria',
	'/etica',
	'/lgpd',
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	const segments = await getSegments();
	return [...PAGES, ...segments.map((segment) => segmentPath(segment.title))].map((path) => ({ url: `${SITE_URL}${path}` }));
}
