import { normalizeKey } from '@/lib/slug';

export interface CatalogService {
	/** Stored in the budget request; also names the photo in assets/images/services. */
	key: string;
	label: string;
	/** Shown on the service card when it is hovered or focused. */
	bullets: string[];
	/** Budget page of its own; the others use /orcamento with the service preselected. */
	budgetPath?: string;
}

/** Services the site knows how to illustrate and quote. Titles come from the API; see findService(). */
export const SERVICE_CATALOG: CatalogService[] = [
	{ key: 'vigilancia', label: 'Vigilância patrimonial', bullets: ['Rondas periódicas', 'Equipe identificada e treinada'] },
	{ key: 'portaria', label: 'Portaria e acesso', bullets: ['Controle de visitantes e veículos', 'Triagem e identificação'] },
	{ key: 'monitoramento', label: 'Monitoramento', bullets: ['CFTV e câmeras IP', 'Equipamentos modernos'] },
	{ key: 'escolta', label: 'Escolta', bullets: ['Rotas planejadas e monitoradas', 'Comunicação em tempo real'] },
	{ key: 'eventos', label: 'Eventos', bullets: ['Dimensionamento por público', 'Do planejamento ao encerramento'] },
	{ key: 'seguranca-pessoal', label: 'Segurança pessoal', bullets: ['Profissionais especializados', 'Discrição e prontidão'] },
	{ key: 'limpeza', label: 'Limpeza', bullets: ['Escritórios e áreas comuns', 'Frequência definida com você'], budgetPath: '/orcamento/limpeza' },
];

/** Catalog entry whose first word matches the title, so "Escolta armada" still finds "Escolta". */
export function findService(title: string): CatalogService | undefined {
	const firstWord = normalizeKey(title).split(/\s+/)[0];
	return SERVICE_CATALOG.find((service) => service.key.split('-')[0] === firstWord);
}

/** Budget page for a service, with that service already selected. */
export function budgetHref(title: string): string {
	const service = findService(title);
	if (!service) return '/orcamento';
	return service.budgetPath ?? `/orcamento?servico=${service.key}`;
}

/** Readable name for a stored serviceType value. */
export function serviceLabel(key: string): string {
	return SERVICE_CATALOG.find((service) => service.key === key)?.label ?? key;
}
