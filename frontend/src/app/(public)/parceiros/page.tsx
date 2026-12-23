import type { Metadata } from 'next';
import PageHero from '@/components/ui/PageHero';
import { CONTACT_EMAIL } from '@/lib/site';

export const metadata: Metadata = {
	title: 'Parceiros – Soberana Segurança e Vigilância',
	description: 'Conheça as entidades e organizações parceiras da Soberana Segurança e Vigilância.',
};

interface PartnerItem {
	name: string;
	fullName: string;
	desc: string;
}

const PARTNERS: PartnerItem[] = [
	{
		name: 'Fenavist',
		fullName: 'Federação Nacional das Empresas de Segurança Privada',
		desc: 'Representa as empresas de segurança privada em todo o país.',
	},
	{
		name: 'Sindesp-DF',
		fullName:
			'Sindicato das Empresas de Segurança Privada, Sistemas de Segurança Eletrônica, Cursos de Formação e Transporte de Valores no DF',
		desc: 'Representa as empresas do setor no Distrito Federal e negocia a convenção coletiva dos vigilantes.',
	},
	{
		name: 'Sindesv-DF',
		fullName: 'Sindicato dos Empregados de Empresas de Segurança e Vigilância do DF',
		desc: 'Representa os vigilantes do Distrito Federal na negociação de salários e condições de trabalho.',
	},
	{
		name: 'Sindiserviços-DF',
		fullName:
			'Sindicato dos Empregados em Empresas de Asseio, Conservação, Trabalho Temporário, Prestação de Serviços e Serviços Terceirizáveis no DF',
		desc: 'Representa os trabalhadores de limpeza, conservação e serviços terceirizados.',
	},
];

export default function ParceirosPage() {
	return (
		<>
			<PageHero eyebrow="Rede de apoio" title="Nossos parceiros" />
			<main className="page-narrow page-narrow-cards">
				<p className="page-intro">
					Entidades que representam empresas e trabalhadores da segurança privada e dos serviços terceirizados, com
					as quais a Soberana mantém relação.
				</p>

				<section className="page-block">
					<ul className="info-grid info-grid-2">
						{PARTNERS.map((partner) => (
							<li key={partner.name} className="info-card">
								<h2>{partner.name}</h2>
								<p className="info-sub">{partner.fullName}</p>
								<p>{partner.desc}</p>
							</li>
						))}
					</ul>
				</section>

				<section className="page-block info-card info-card-center">
					<h2>Quer ser nosso parceiro?</h2>
					<p>Escreva para nós e conte como podemos trabalhar juntos.</p>
					<a className="btn" href={`mailto:${CONTACT_EMAIL}?subject=Parceria`}>Falar com a equipe</a>
				</section>
			</main>
		</>
	);
}
