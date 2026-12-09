import { cacheLife } from 'next/cache';
import { fetchApi } from './api-client';
import type { ServiceItem, SegmentItem, NewsItem } from './types';

// Site content read from the API on the server. Each function is cached with
// 'use cache' + cacheLife (Cache Components, see
// node_modules/next/dist/docs/01-app/01-getting-started/08-caching.md, "Data-level caching").
// When the API can't be reached the site shows the fallback content below.
// Server-only: client components import from ./api-client instead.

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
	{ id: 4, title: 'Representações diplomáticas', description: 'Controle de acesso com protocolo, vigilância de sedes e residências e apoio a eventos oficiais.' },
];

const FALLBACK_NEWS: NewsItem[] = [
	{ id: 1, title: '[Título da notícia principal]', summary: 'Resumo da notícia em duas linhas.', date: '[dd de mês de aaaa]', featured: true },
	{ id: 2, title: '[Título da notícia]', summary: 'Resumo curto.', date: '[data]', featured: false },
	{ id: 3, title: '[Título da notícia]', summary: 'Resumo curto.', date: '[data]', featured: false },
];

export async function getServices(): Promise<ServiceItem[]> {
	'use cache';
	cacheLife('hours');
	try {
		return await fetchApi<ServiceItem[]>('/services');
	} catch {
		return FALLBACK_SERVICES;
	}
}

export async function getSegments(): Promise<SegmentItem[]> {
	'use cache';
	cacheLife('hours');
	try {
		return await fetchApi<SegmentItem[]>('/segments');
	} catch {
		return FALLBACK_SEGMENTS;
	}
}

export async function getNews(): Promise<NewsItem[]> {
	'use cache';
	cacheLife('hours');
	try {
		return await fetchApi<NewsItem[]>('/news');
	} catch {
		return FALLBACK_NEWS;
	}
}
