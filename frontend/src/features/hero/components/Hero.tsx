import { WHATSAPP_URL } from '@/lib/site';

export default function Hero() {
	return (
		<section className="hero">
			{/* Demo video. The brand gradient on .hero shows while it loads. */}
			<video className="hero-video" autoPlay loop muted playsInline>
				<source src="/hero-video.mp4" type="video/mp4" />
			</video>
			<div className="w">
				<div>
					<p className="eyebrow">Segurança privada no Distrito Federal</p>
					<h1>Proteção de alto padrão, do condomínio à missão diplomática</h1>
					<p className="lead">Vigilância patrimonial, portaria e monitoramento 24 horas, com equipes treinadas e mais de 30 anos de experiência. Discrição em cada operação.</p>
					<div className="cta">
						<a className="btn" href="/orcamento">Solicitar orçamento</a>
						<a className="btn o" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">Chamar no WhatsApp</a>
					</div>
				</div>
			</div>
		</section>
	);
}
