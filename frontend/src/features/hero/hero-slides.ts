import type { StaticImageData } from 'next/image';
import vigilancia from '@/assets/images/services/vigilancia.jpg';
import portaria from '@/assets/images/services/portaria.jpg';
import monitoramento from '@/assets/images/services/monitoramento.jpg';
import escolta from '@/assets/images/services/escolta.jpg';
import eventos from '@/assets/images/services/eventos.jpg';
import segurancaPessoal from '@/assets/images/services/seguranca-pessoal.jpg';
import limpeza from '@/assets/images/services/limpeza.jpg';
import condominios from '@/assets/images/segments/condominios.jpg';
import empresas from '@/assets/images/segments/empresas-e-industrias.jpg';
import diplomaticas from '@/assets/images/segments/representacoes-diplomaticas.jpg';

export interface HeroSlide {
	photo: StaticImageData;
	/** CSS object-position, so the subject stays in view on narrow screens. */
	position: string;
	title: string;
	text: string;
	href: string;
}

// Stock photos (Unsplash), not Soberana staff or clients. The first one loads with the page.
export const HERO_SLIDES: HeroSlide[] = [
	{ photo: segurancaPessoal, position: '25% 40%', title: 'Segurança pessoal', text: 'Proteção para pessoas e famílias', href: '/orcamento?servico=seguranca-pessoal' },
	{ photo: vigilancia, position: '50% 60%', title: 'Vigilância patrimonial', text: 'Empresas, indústrias e obras', href: '/orcamento?servico=vigilancia' },
	{ photo: portaria, position: '75% 30%', title: 'Portaria e acesso', text: 'Recepção e controle de entrada', href: '/orcamento?servico=portaria' },
	{ photo: monitoramento, position: '60% 40%', title: 'Monitoramento', text: 'Câmeras e acompanhamento remoto', href: '/orcamento?servico=monitoramento' },
	{ photo: escolta, position: '50% 30%', title: 'Escolta', text: 'Deslocamentos e cargas seguras', href: '/orcamento?servico=escolta' },
	{ photo: eventos, position: '80% 50%', title: 'Eventos', text: 'Controle de público e segurança', href: '/orcamento?servico=eventos' },
	{ photo: limpeza, position: '55% 30%', title: 'Limpeza', text: 'Empresas e condomínios', href: '/orcamento/limpeza' },
	{ photo: condominios, position: '60% 50%', title: 'Condomínios', text: 'Portaria, visitantes e monitoramento', href: '/segmentos/condominios' },
	{ photo: empresas, position: '50% 40%', title: 'Empresas e indústrias', text: 'Proteção do patrimônio e rondas', href: '/segmentos/empresas-e-industrias' },
	{ photo: diplomaticas, position: '45% 40%', title: 'Representações diplomáticas', text: 'Embaixadas, residências e eventos oficiais', href: '/segmentos/representacoes-diplomaticas' },
];
