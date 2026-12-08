import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import PageHero from '@/components/ui/PageHero';

export const metadata: Metadata = {
	title: 'Proteção de dados (LGPD) – Soberana Segurança e Vigilância',
	description: 'Como a Soberana Segurança e Vigilância trata e protege os dados pessoais enviados pelo site, de acordo com a LGPD.',
};

const CONTACT_EMAIL = 'contato@soberanaseguranca.com.br';

interface Section {
	title: string;
	body: ReactNode;
}

const SECTIONS: Section[] = [
	{
		title: 'Quais dados coletamos',
		body: (
			<ul style={{ paddingLeft: '1.25rem', display: 'grid', gap: '0.5rem' }}>
				<li>
					<strong>Solicitação de orçamento:</strong> nome, e-mail, telefone, empresa, tipo de serviço e a mensagem
					que você escrever.
				</li>
				<li>
					<strong>Trabalhe conosco:</strong> nome, e-mail, telefone, área de interesse, currículo e a mensagem que
					você escrever.
				</li>
			</ul>
		),
	},
	{
		title: 'Para que usamos',
		body: (
			<p>
				Usamos esses dados só para responder ao seu pedido: preparar e enviar o orçamento, entrar em contato sobre
				o serviço ou avaliar a sua candidatura.
			</p>
		),
	},
	{
		title: 'Com quem compartilhamos',
		body: (
			<p>
				Não vendemos nem alugamos seus dados. Eles só são compartilhados quando for necessário para atender ao seu
				pedido ou quando a lei exigir.
			</p>
		),
	},
	{
		title: 'Por quanto tempo guardamos',
		body: (
			<p>
				Guardamos os dados apenas pelo tempo necessário para atender ao seu pedido ou para cumprir obrigações
				legais. Depois disso, eles são excluídos.
			</p>
		),
	},
	{
		title: 'Como protegemos',
		body: (
			<p>
				Os dados são enviados por conexão segura e ficam com acesso restrito às pessoas da equipe que precisam
				deles para atender você.
			</p>
		),
	},
	{
		title: 'Cookies',
		body: (
			<p>
				Usamos cookies necessários para o site funcionar, como lembrar o tema escolhido e a sua resposta ao aviso de
				cookies. Cookies de estatística, como os do Google Analytics, só são ativados se você clicar em
				&quot;Aceitar&quot; no aviso. Se escolher &quot;Somente necessários&quot;, eles não são usados. Para mudar a
				sua escolha, apague os dados deste site no seu navegador.
			</p>
		),
	},
	{
		title: 'Seus direitos',
		body: (
			<p>
				Você pode pedir a qualquer momento para ver, corrigir ou excluir seus dados, ou retirar o seu
				consentimento. Basta escrever para{' '}
				<a href={`mailto:${CONTACT_EMAIL}`} style={{ color: 'var(--link)', textDecoration: 'underline' }}>
					{CONTACT_EMAIL}
				</a>
				.
			</p>
		),
	},
];

export default function LgpdPage() {
	return (
		<main>
			<PageHero eyebrow="Privacidade" title="Proteção de dados (LGPD)" />
			<div className="w" style={{ maxWidth: '760px', padding: '3rem 0 4rem', lineHeight: 1.7 }}>
				<p style={{ fontSize: '1.1rem' }}>
					Os dados pessoais que você envia pelo site da Soberana Segurança e Vigilância são tratados e protegidos
					de acordo com a Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018).
				</p>

				{SECTIONS.map((s) => (
					<section key={s.title} style={{ padding: 0, marginTop: '2rem' }}>
						<h2 style={{ fontSize: 'clamp(1.2rem, 1.1rem + 0.5vw, 1.45rem)', marginBottom: '0.5rem' }}>{s.title}</h2>
						{s.body}
					</section>
				))}
			</div>
		</main>
	);
}
