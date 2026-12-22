import { WHATSAPP_URL } from '@/lib/site';

export default function CtaBanner() {
	return (
		<div className="band" id="contato">
			<div className="w">
				<h2>Faça da Soberana a segurança do seu negócio</h2>
				<p>Conte o que você precisa e receba uma proposta sob medida.</p>
				<div className="cta">
					<a className="btn" href="tel:+556133996013">Ligar: (61) 3399-6013</a>
					<a className="btn o" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">Chamar no WhatsApp</a>
				</div>
			</div>
		</div>
	);
}