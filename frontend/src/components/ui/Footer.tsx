import { connection } from 'next/server';
import Logo from './Logo';
import { SHOW_NEWS } from '@/lib/content-flags';
import { CONTACT_EMAIL } from '@/lib/site';

interface FooterLink {
	href: string;
	label: string;
	external?: boolean;
}

interface SocialLink {
	href: string;
	label: string;
	ariaLabel: string;
}

const QUICK_LINKS: FooterLink[] = [
	{ href: '/#servicos', label: 'Serviços' },
	{ href: '/#segmentos', label: 'Para quem atuamos' },
	...(SHOW_NEWS ? [{ href: '/#noticias', label: 'Notícias' }] : []),
	{ href: '/orcamento', label: 'Solicitar orçamento' },
];

const INSTITUTIONAL_LINKS: FooterLink[] = [
	{ href: '/premios', label: 'Prêmios e parceiros' },
	{ href: '/ouvidoria', label: 'Ouvidoria' },
	{ href: '/etica', label: 'Canal de conduta ética' },
	{ href: '/lgpd', label: 'Proteção de dados (LGPD)' },
	{ href: '/trabalhe-conosco', label: 'Trabalhe conosco' },
];

// Add only profiles confirmed by the company, e.g. { href: 'https://instagram.com/...', label: 'ig', ariaLabel: 'Instagram' }
const SOCIAL_LINKS: SocialLink[] = [];

export default async function Footer() {
	await connection();
	const year = new Date().getFullYear();

	return (
		<footer>
			<div className="w">
				<div className="fg">
					<div>
						<a className="logo" href="/" aria-label="Soberana – início">
							<Logo variant="white" />
						</a>
						{SOCIAL_LINKS.length > 0 && (
							<div className="so">
								{SOCIAL_LINKS.map((link) => (
									<a
										key={link.ariaLabel}
										href={link.href}
										target="_blank"
										rel="noopener noreferrer"
										aria-label={link.ariaLabel}
									>
										{link.label}
									</a>
								))}
							</div>
						)}
					</div>
					<div>
						<h3>Acesso rápido</h3>
						<ul>
							{QUICK_LINKS.map((link) => (
								<li key={link.href}>
									<a href={link.href}>{link.label}</a>
								</li>
							))}
						</ul>
					</div>
					<div>
						<h3>Institucional</h3>
						<ul>
							{INSTITUTIONAL_LINKS.map((link) => (
								<li key={link.label}>
									<a
										href={link.href}
										{...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
									>
										{link.label}
									</a>
								</li>
							))}
						</ul>
					</div>
					<div>
						<h3>Ache-nos</h3>
						<p>
							ADE Conj. 20, Lt. 07<br />
							Águas Claras – DF<br />
							CEP 71989-300<br />
							Tel.: <a href="tel:+556133996013">(61) 3399-6013</a><br />
							<a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
						</p>
					</div>
				</div>
				<div className="fb">
					<span>© {year} Soberana Segurança e Vigilância. CNPJ: 01.066.493/0001-25</span>
				</div>
			</div>
		</footer>
	);
}