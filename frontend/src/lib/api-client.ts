import type { ServiceItem, SegmentItem, NewsItem, CreateBudgetDto, BudgetRequest, CreateJobApplicationDto, JobApplication } from './types';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3333/api';

const FALLBACK_SERVICES: ServiceItem[] = [
	{
		id: 1,
		title: 'Vigilância patrimonial',
		description: 'Empresas, indústrias e obras',
		icon: 'shield-building',
		badge: 'Armada e desarmada',
		bullets: ['Rondas periódicas 24h', 'Equipe identificada e treinada', 'Relatórios de supervisão'],
	},
	{
		id: 2,
		title: 'Portaria e acesso',
		description: 'Recepção e controle de entrada',
		icon: 'badge-check',
		bullets: ['Controle de visitantes e veículos', 'Registro digital de acesso', 'Triagem e identificação'],
	},
	{
		id: 3,
		title: 'Monitoramento',
		description: 'Câmeras e acompanhamento remoto',
		icon: 'monitor-cctv',
		bullets: ['CFTV e câmeras IP', 'Central de monitoramento 24h', 'Equipamentos modernos'],
	},
	{
		id: 4,
		title: 'Escolta',
		description: 'Deslocamentos e cargas seguras',
		icon: 'truck-shield',
		badge: 'Armada',
		bullets: ['Rotas planejadas e monitoradas', 'Frota própria renovada', 'Comunicação em tempo real'],
	},
	{
		id: 5,
		title: 'Eventos',
		description: 'Controle de público e segurança',
		icon: 'crowd-shield',
		bullets: ['Dimensionamento por público', 'Do planejamento ao encerramento', 'Conformidade com legislação'],
	},
	{
		id: 6,
		title: 'Segurança pessoal',
		description: 'Proteção para pessoas e famílias',
		icon: 'user-shield',
		badge: 'Privada',
		bullets: ['Profissionais especializados', 'Discrição e prontidão', 'Atendimento personalizado'],
	},
];

const FALLBACK_SEGMENTS: SegmentItem[] = [
	{ id: 1, title: 'Empresas e indústrias', description: 'Proteção do patrimônio, controle de acesso e rondas para operações de qualquer porte.' },
	{ id: 2, title: 'Condomínios', description: 'Portaria, controle de visitantes e monitoramento para moradores e administração.' },
	{ id: 3, title: 'Eventos', description: 'Equipe dimensionada para o público e para o local, do planejamento ao encerramento.' },
];

const FALLBACK_NEWS: NewsItem[] = [
	{ id: 1, title: '[Título da notícia principal]', summary: 'Resumo da notícia em duas linhas.', date: '[dd de mês de aaaa]', featured: true },
	{ id: 2, title: '[Título da notícia]', summary: 'Resumo curto.', date: '[data]', featured: false },
	{ id: 3, title: '[Título da notícia]', summary: 'Resumo curto.', date: '[data]', featured: false },
];

/** Error from the API, with the HTTP status (0 = could not reach the server). */
export class ApiError extends Error {
	constructor(
		message: string,
		public readonly status: number,
	) {
		super(message);
		this.name = 'ApiError';
	}
}

async function fetchApi<T>(endpoint: string, options?: RequestInit): Promise<T> {
	let res: Response;
	try {
		res = await fetch(`${API_BASE}${endpoint}`, {
			headers: { 'Content-Type': 'application/json' },
			...options,
		});
	} catch {
		throw new ApiError(`Could not reach the API at ${API_BASE}`, 0);
	}

	if (!res.ok) {
		let detail = res.statusText;
		try {
			const body = await res.json();
			detail = Array.isArray(body?.message) ? body.message.join('; ') : (body?.message ?? detail);
		} catch {
			// body is not JSON
		}
		throw new ApiError(detail, res.status);
	}

	return res.json();
}

/** Message shown to the visitor when a form submission fails. */
export function describeSubmitError(error: unknown): string {
	console.error('[form submit]', error);
	if (error instanceof ApiError) {
		if (error.status === 0) {
			return 'Não foi possível conectar ao servidor. Tente novamente em alguns minutos ou entre em contato por telefone.';
		}
		if (error.status === 400) {
			return `Confira os dados preenchidos: ${error.message}`;
		}
		if (error.status === 429) {
			return 'Muitas tentativas seguidas. Aguarde um minuto e tente de novo.';
		}
	}
	return 'Erro ao enviar. Tente novamente ou entre em contato por telefone.';
}

export async function getServices(): Promise<ServiceItem[]> {
	try {
		return await fetchApi<ServiceItem[]>('/services', { next: { revalidate: 3600 } });
	} catch {
		return FALLBACK_SERVICES;
	}
}

export async function getSegments(): Promise<SegmentItem[]> {
	try {
		return await fetchApi<SegmentItem[]>('/segments', { next: { revalidate: 3600 } });
	} catch {
		return FALLBACK_SEGMENTS;
	}
}

export async function getNews(): Promise<NewsItem[]> {
	try {
		return await fetchApi<NewsItem[]>('/news', { next: { revalidate: 1800 } });
	} catch {
		return FALLBACK_NEWS;
	}
}

export async function submitBudget(data: CreateBudgetDto): Promise<BudgetRequest> {
	return fetchApi<BudgetRequest>('/budget', {
		method: 'POST',
		body: JSON.stringify(data),
	});
}

export async function submitJobApplication(data: CreateJobApplicationDto): Promise<JobApplication> {
	return fetchApi<JobApplication>('/job-applications', {
		method: 'POST',
		body: JSON.stringify(data),
	});
}
