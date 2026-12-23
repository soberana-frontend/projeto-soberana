const CHECKLIST: string[] = [
	'Formação e reciclagem homologadas pela Polícia Federal',
	'Uniforme e identificação visíveis em todos os postos',
	'Contato por rádio com a central durante todo o turno',
	'Supervisão em campo e registro de cada ocorrência',
];

// Fills the side of the section until there is a real photo of the team
const STEPS = [
	{ title: 'Avaliação do local', text: 'Levantamos os riscos antes de definir a equipe e os postos.' },
	{ title: 'Equipe no posto', text: 'Vigilantes uniformizados, identificados e com rádio.' },
	{ title: 'Acompanhamento', text: 'Supervisão em campo e registro de cada ocorrência.' },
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
				<ol className="team-steps">
					{STEPS.map((step) => (
						<li key={step.title}>
							<strong>{step.title}</strong>
							<span>{step.text}</span>
						</li>
					))}
				</ol>
			</div>
		</section>
	);
}