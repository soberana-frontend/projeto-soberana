interface StatItem {
	value: string;
	label: string;
}

const STATS: StatItem[] = [
	{ value: '+30 anos', label: 'de atuação no mercado' },
	{ value: '3.200', label: 'profissionais em 30 anos' },
	{ value: '1.500', label: 'postos atendidos em 30 anos' },
	{ value: '24 horas', label: 'de atendimento e suporte à operação' },
];

export default function Stats() {
	return (
		<div className="stats">
			<div className="w">
				{STATS.map((stat) => (
					<div key={stat.label} className="stat-card">
						<strong>{stat.value}</strong>
						<span>{stat.label}</span>
					</div>
				))}
			</div>
		</div>
	);
}