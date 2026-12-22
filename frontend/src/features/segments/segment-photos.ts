import type { StaticImageData } from 'next/image';
import empresas from '@/assets/images/segments/empresas-e-industrias.jpg';
import condominios from '@/assets/images/segments/condominios.jpg';
import eventos from '@/assets/images/segments/eventos.jpg';
import diplomaticas from '@/assets/images/segments/representacoes-diplomaticas.jpg';

// Stock photos from Unsplash (free license), keyed by the segment's slug. Sources are listed in
// docs/superpowers/specs/2026-12-22-segment-cards-design.md. Never show a client's site or flag.
export const SEGMENT_PHOTOS: Record<string, StaticImageData> = {
	'empresas-e-industrias': empresas,
	condominios,
	eventos,
	'representacoes-diplomaticas': diplomaticas,
};
