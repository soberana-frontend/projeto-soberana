import { cacheLife } from 'next/cache';
import { findService } from '@/features/services/service-catalog';
import { fetchApi } from './api-client';
import type { ServiceItem, SegmentItem, NewsItem } from './types';

// Site content read from the API on the server. Each function is cached with
// 'use cache' + cacheLife (Cache Components, see
// node_modules/next/dist/docs/01-app/01-getting-started/08-caching.md, "Data-level caching").
// When the API can't be reached the site shows the fallback content below.
// Server-only: client components import from ./api-client instead.

// Shown even when it is not registered in the admin panel. Once it is, the panel's version is used.
const CLEANING_SERVICE: ServiceItem = {
	id: 0,
	title: 'Limpeza',
	description: 'Empresas e condomínios',
	icon: 'building',
};

const FALLBACK_SERVICES: ServiceItem[] = [
	{
		id: 1,
		title: 'Vigilância patrimonial',
		description: 'Empresas, indústrias e obras',
		icon: 'shield-building',
	},
	{
		id: 2,
		title: 'Portaria e acesso',
		description: 'Recepção e controle de entrada',
		icon: 'badge-check',
	},
	{
		id: 3,
		title: 'Monitoramento',
		description: 'Câmeras e acompanhamento remoto',
		icon: 'monitor-cctv',
	},
	{
		id: 4,
		title: 'Escolta',
		description: 'Deslocamentos e cargas seguras',
		icon: 'truck-shield',
	},
	{
		id: 5,
		title: 'Eventos',
		description: 'Controle de público e segurança',
		icon: 'crowd-shield',
	},
	{
		id: 6,
		title: 'Segurança pessoal',
		description: 'Proteção para pessoas e famílias',
		icon: 'user-shield',
	},
	CLEANING_SERVICE,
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
		const services = await fetchApi<ServiceItem[]>('/services');
		const hasCleaning = services.some((service) => findService(service.title)?.key === 'limpeza');
		return hasCleaning ? services : [...services, CLEANING_SERVICE];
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
