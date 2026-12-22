import type { ReactNode } from 'react';
import { normalizeKey } from '@/lib/slug';

const SVG = {
	viewBox: '0 0 24 24',
	fill: 'none',
	stroke: 'currentColor',
	strokeWidth: 1.7,
	strokeLinecap: 'round' as const,
	strokeLinejoin: 'round' as const,
	'aria-hidden': true,
	focusable: false,
};

function Empresas() {
	return (
		<svg {...SVG}>
			<path d="M3 21h18" />
			<path d="M6 21V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v16" />
			<path d="M14 21V10h3a1 1 0 0 1 1 1v10" />
			<path d="M9 8h2M9 12h2M9 16h2M16.5 14h.01M16.5 17.5h.01" />
		</svg>
	);
}

function Condominios() {
	return (
		<svg {...SVG}>
			<path d="M3 21h18" />
			<path d="M5 21V7l6-2v16" />
			<path d="M11 21V9l8 2v10" />
			<path d="M8 9.5v.01M8 13v.01M8 16.5v.01M14.5 13.5v.01M14.5 17v.01" />
		</svg>
	);
}

function Eventos() {
	return (
		<svg {...SVG}>
			<rect x="3" y="5" width="18" height="16" rx="2" />
			<path d="M3 10h18" />
			<path d="M8 3v4M16 3v4" />
			<path d="M8 14h.01M12 14h.01M16 14h.01M8 17.5h.01M12 17.5h.01" />
		</svg>
	);
}

function Diplomatico() {
	return (
		<svg {...SVG}>
			<path d="M12 2.5v3.2" />
			<path d="M12 2.5h4l-1 1.2 1 1.3h-4" />
			<path d="M3.5 10L12 6l8.5 4z" />
			<path d="M6 10.5v7M10 10.5v7M14 10.5v7M18 10.5v7" />
			<path d="M3 20.5h18" />
		</svg>
	);
}

function Escudo() {
	return (
		<svg {...SVG}>
			<path d="M12 3l7 3v5.5c0 4.4-3 8.3-7 9.5-4-1.2-7-5.1-7-9.5V6l7-3z" />
			<path d="M9.2 11.8l2 2 3.6-3.8" />
		</svg>
	);
}

const POR_TITULO: Record<string, ReactNode> = {
	'empresas e industrias': <Empresas />,
	condominios: <Condominios />,
	eventos: <Eventos />,
	'representacoes diplomaticas': <Diplomatico />,
};

/**
 * Ícone do segmento, escolhido pelo título vindo da API.
 * Título desconhecido cai no escudo, então um segmento novo
 * nunca quebra a seção.
 */
export function segmentIcon(title: string): ReactNode {
	return POR_TITULO[normalizeKey(title)] ?? <Escudo />;
}
