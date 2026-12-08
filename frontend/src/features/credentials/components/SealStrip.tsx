interface Seal {
	title: string;
	detail: string;
	/** Official logo: light-theme and dark-theme versions in /public/selos */
	logo?: { light: string; dark: string; alt: string };
}

// Only credentials the site already states (see /premios and the credential cards)
const SEALS: Seal[] = [
	{ title: 'Polícia Federal', detail: 'Empresa autorizada' },
	{ title: 'ISO 9001', detail: 'Gestão da qualidade' },
	{
		title: 'FENAVIST',
		detail: 'Certificada em 2006 e 2011',
		// Source: fenavist.org.br (official site), downloaded 2026-12-08
		logo: { light: '/selos/fenavist-claro.png', dark: '/selos/fenavist-escuro.png', alt: 'Fenavist' },
	},
	{ title: 'Maiores Empresas do DF', detail: 'Ranking 2011 e 2012' },
	{ title: 'Organismos internacionais', detail: 'Experiência em operações' },
];

export default function SealStrip() {
	return (
		<section className="seals" aria-label="Selos e certificações">
			<div className="w">
				<ul className="seals-list">
					{SEALS.map((seal) => (
						<li key={seal.title} className="seal">
							{seal.logo ? (
								<span className="seal-logo">
									<img className="seal-logo-light" src={seal.logo.light} alt={seal.logo.alt} width={80} height={32} />
									<img className="seal-logo-dark" src={seal.logo.dark} alt="" aria-hidden="true" width={87} height={32} />
								</span>
							) : (
								<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
									<path
										d="M12 2l7 3v6c0 5-3.5 9-7 11-3.5-2-7-6-7-11V5l7-3z"
										fill="none"
										stroke="currentColor"
										strokeWidth="1.8"
										strokeLinejoin="round"
									/>
									<path d="M8.5 12l2.5 2.5 4.5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
								</svg>
							)}
							<span>
								<strong>{seal.title}</strong>
								<small>{seal.detail}</small>
							</span>
						</li>
					))}
				</ul>
				<a className="seals-more" href="/premios">
					Ver prêmios e certificações →
				</a>
			</div>
		</section>
	);
}
