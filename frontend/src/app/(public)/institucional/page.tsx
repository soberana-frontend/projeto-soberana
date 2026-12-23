import type { Metadata } from 'next';
import CtaBanner from '@/components/ui/CtaBanner';
import PageHero from '@/components/ui/PageHero';

export const metadata: Metadata = {
	title: 'Institucional – Soberana Segurança e Vigilância',
	description: 'Conheça a história, missão, visão e valores da Soberana Segurança e Vigilância. Desde 1996 protegendo o DF.',
};

interface ValueItem {
	title: string;
	desc: string;
	/** Path of a 24x24 line icon. */
	icon: string;
}

const VALUES: ValueItem[] = [
	{ title: 'Melhoria contínua', desc: 'Aprimoramento constante dos serviços e processos internos.', icon: 'M20 12a8 8 0 0 1-14 5.3M4 12a8 8 0 0 1 14-5.3M18 3v4h-4M6 21v-4h4' },
	{ title: 'Tecnologia avançada', desc: 'Utilização de recursos tecnológicos de ponta em monitoramento e vigilância.', icon: 'M3 7h11v7H3zM14 9l6-2v7l-6-2M7 14v3M4 20h7M7 17v3' },
	{ title: 'Satisfação do cliente', desc: 'Busca permanente pela excelência no atendimento e na entrega.', icon: 'M12 3.5l2.6 5.3 5.9.9-4.2 4.1 1 5.8-5.3-2.8-5.3 2.8 1-5.8-4.2-4.1 5.9-.9z' },
	{ title: 'Qualificação profissional', desc: 'Investimento contínuo na capacitação e treinamento dos colaboradores.', icon: 'M2 9l10-5 10 5-10 5zM6 11.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5M22 9v6' },
	{ title: 'Parcerias qualificadas', desc: 'Relação próxima com fornecedores certificados e de confiança.', icon: 'M12 3l8 3v5c0 5-3.4 8.4-8 10-4.6-1.6-8-5-8-10V6zM8.5 12l2.5 2.5 4.5-5' },
	{ title: 'Responsabilidade social', desc: 'Ações sociais e preocupação com o meio ambiente como parte do negócio.', icon: 'M12 20.5C7 17 3 13.5 3 9.3 3 6.7 5 5 7.3 5c1.9 0 3.6 1 4.7 2.8C13.1 6 14.8 5 16.7 5 19 5 21 6.7 21 9.3c0 4.2-4 7.7-9 11.2z' },
];

const FACTS = [
	{ value: '1996', label: 'ano de fundação' },
	{ value: '3.200', label: 'profissionais em 30 anos' },
	{ value: '1.500', label: 'postos atendidos em 30 anos' },
];

export default function InstitucionalPage() {
	return (
		<>
			<main>
				<PageHero eyebrow="Institucional" title="Nossa história" />

				{/* Fundação e trajetória — texto + imagem lado a lado */}
				<section>
					<div className="w inst-split">
						<div className="inst-text">
							<h2>Fundação e trajetória</h2>
							<p>
								A Soberana Segurança e Vigilância foi fundada em <strong>30 de janeiro de 1996</strong> pelo empresário
								Irenaldo Pereira Lima. Iniciou suas operações com uma equipe de 30 profissionais, focada inicialmente
								em segurança para eventos. Ao longo de três décadas, <strong>3.200
								profissionais</strong> já trabalharam na empresa, que cresceu de forma consistente e hoje conta com
								sede própria em Águas Claras – DF e uma estrutura ampla
								equipada com sistema moderno de gestão da qualidade.
							</p>
							<p style={{ marginTop: '1rem' }}>
								Irenaldo também presidiu o <strong>Sindesp-DF</strong>, sindicato que representa as empresas de segurança
								privada do Distrito Federal, e foi vice-presidente da <strong>Fenavist</strong>, a federação nacional do
								setor.
							</p>
						</div>
						{/* Trocar por foto real da equipe ou da sede quando houver */}
						<dl className="inst-facts">
							{FACTS.map((fact) => (
								<div key={fact.label}>
									<dt>{fact.label}</dt>
									<dd>{fact.value}</dd>
								</div>
							))}
						</dl>
					</div>
				</section>

				{/* Atuação e diferenciais */}
				<section>
					<div className="w">
						<h2>Atuação e diferenciais</h2>
						<p>
							A Soberana atua nos segmentos de vigilância patrimonial armada e desarmada, escolta armada, segurança
							pessoal privada, monitoramento eletrônico, segurança de eventos e serviços de limpeza, conservação e
							mão de obra terceirizada. Para manter o padrão elevado, investe continuamente em treinamento por meio de
							palestras e cursos de reciclagem, renovação da frota para fiscalização e aquisição de equipamentos
							modernos de monitoramento eletrônico. A empresa segue rigorosamente a legislação vigente, em especial a
							Lei nº 14.967/2024 (Estatuto da Segurança Privada) e o Decreto nº 13.012/2026, garantindo conformidade total nas operações.
						</p>
					</div>
				</section>

				{/* Política de qualidade e valores — cards estilo cred-card */}
				<section>
					<div className="w">
						<h2>Política de qualidade e valores</h2>
						<div className="credentials-grid">
							{VALUES.map((v) => (
								<div key={v.title} className="cred-card">
									<div className="cred-icon" aria-hidden="true">
										<svg viewBox="0 0 24 24">
											<path d={v.icon} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
										</svg>
									</div>
									<h3>{v.title}</h3>
									<p>{v.desc}</p>
								</div>
							))}
						</div>
					</div>
				</section>

				{/* Bloco de resumo */}
				<section>
					<div className="w inst-summary">
						<p>
							Nossos profissionais especializados garantem atividades interligadas que proporcionam segurança,
							prontidão no atendimento e pontualidade, assegurando conforto e tranquilidade aos nossos clientes.
						</p>
					</div>
				</section>
			</main>

			<CtaBanner />
		</>
	);
}