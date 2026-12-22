const CHECKLIST: string[] = [
	'Formação e reciclagem homologadas pela Polícia Federal',
	'Uniforme e identificação visíveis em todos os postos',
	'Contato por rádio com a central durante todo o turno',
	'Supervisão em campo e registro de cada ocorrência',
];

export default function Team() {
	return (
		<section id="equipe">
			<div className="w split">
				<div style={{ flex: 1 }}>
					<p className="eyebrow">Nossa equipe</p>
					<h2>Vigilantes formados, supervisionados e identificados</h2>
					<ul className="ck">
						{CHECKLIST.map((item) => (
							<li key={item}>{item}</li>
						))}
					</ul>
					<a className="btn" href="#contato">Falar com a equipe</a>
				</div>
			</div>
		</section>
	);
}