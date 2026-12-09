import { normalizeKey, slugify } from '@/lib/slug';

export interface SegmentBlock {
	title: string;
	items: string[];
}

export interface SegmentContent {
	/** Título da página; o título da API vira o rótulo curto no topo. */
	headline: string;
	intro: string;
	subsegments: string[];
	blocks: SegmentBlock[];
	/** Ressalva honesta sobre escopo, exibida ao fim do conteúdo. */
	note?: string;
}

/**
 * Conteúdo editorial por segmento, casado pelo título vindo da API.
 *
 * Só entra aqui o que é método de trabalho — o que a operação faz e quais
 * riscos ela endereça. Nenhum número de desempenho, prazo ou efetivo:
 * esses variam por contrato e quem responde por eles é a operação, não a
 * página.
 */
const BY_TITLE: Record<string, SegmentContent> = {
	'empresas e industrias': {
		headline: 'Segurança patrimonial para empresas e indústrias',
		intro:
			'Patrimônio, insumos e pessoas circulando em turnos diferentes pedem um plano desenhado por turno — não o mesmo posto fixo para o dia inteiro.',
		subsegments: [
			'Indústrias',
			'Centros de distribuição e logística',
			'Varejo e atacado',
			'Escritórios corporativos',
			'Obras e canteiros',
		],
		blocks: [
			{
				title: 'O que a operação cobre',
				items: [
					'Postos de vigilância armada e desarmada',
					'Controle de acesso de pessoas e veículos',
					'Rondas internas e perimetrais',
					'Escolta de valores e cargas',
					'Monitoramento eletrônico e CFTV',
				],
			},
			{
				title: 'Riscos que o plano endereça',
				items: [
					'Invasão de perímetro fora do horário de operação',
					'Furto de carga, insumo e ferramenta',
					'Acesso indevido a áreas restritas',
					'Parada de operação por incidente',
					'Ocorrência sem registro, sem respaldo para seguro e auditoria',
				],
			},
			{
				title: 'Como começa',
				items: [
					'Levantamento no local, com a operação em funcionamento',
					'Desenho do plano por turno e por área',
					'Definição da equipe e do equipamento',
					'Implantação assistida e supervisão contínua',
				],
			},
		],
		note: 'Cada empresa recebe um plano próprio. A lista acima é o repertório de recursos, não um pacote fechado.',
	},

	condominios: {
		headline: 'Portaria e segurança para condomínios',
		intro:
			'Condomínio não contrata vigilância: contrata tranquilidade para quem mora e respaldo para quem administra. É na portaria que isso se resolve ou se perde.',
		subsegments: [
			'Condomínios residenciais verticais',
			'Condomínios horizontais',
			'Condomínios comerciais',
			'Centros de escritórios',
		],
		blocks: [
			{
				title: 'O que a operação cobre',
				items: [
					'Portaria 24 horas',
					'Controle de visitantes, prestadores e mudanças',
					'Rondas em áreas comuns e garagens',
					'Recepção e orientação a moradores',
					'Registro de ocorrências e repasse à administração',
				],
			},
			{
				title: 'Riscos que o plano endereça',
				items: [
					'Entrada de não autorizado pela portaria ou pela garagem',
					'Furto em áreas comuns, garagem e bicicletário',
					'Conflito entre morador, visitante e prestador',
					'Ocorrência sem registro, sem prova depois',
					'Perda de cobertura na troca de turno',
				],
			},
			{
				title: 'Como começa',
				items: [
					'Leitura da convenção e das regras internas',
					'Levantamento do fluxo de entrada e saída',
					'Definição do posto e do trajeto de ronda',
					'Alinhamento com síndico e administradora',
				],
			},
		],
		note: 'O plano respeita a convenção do condomínio. O que a portaria pode ou não fazer é acordado antes da implantação.',
	},

	eventos: {
		headline: 'Segurança para eventos',
		intro:
			'Em evento, o efetivo certo muda a cada hora: a entrada concentra, o intervalo esvazia, a saída pressiona. O plano acompanha esse movimento.',
		subsegments: [
			'Eventos corporativos',
			'Shows e festivais',
			'Eventos esportivos',
			'Feiras e congressos',
			'Eventos sociais',
		],
		blocks: [
			{
				title: 'O que a operação cobre',
				items: [
					'Dimensionamento do efetivo pelo público esperado',
					'Controle de acesso e credenciamento',
					'Revista e triagem na entrada',
					'Apoio à brigada e à emergência médica',
					'Orientação de fluxo e desmobilização',
				],
			},
			{
				title: 'Riscos que o plano endereça',
				items: [
					'Superlotação e gargalo na entrada',
					'Acesso de público não credenciado',
					'Emergência médica em meio à multidão',
					'Conflito e perturbação do evento',
					'Responsabilidade civil do organizador',
				],
			},
			{
				title: 'Como começa',
				items: [
					'Briefing com a produção e o projeto do evento',
					'Leitura da planta e dos pontos de entrada',
					'Dimensionamento por horário e por portão',
					'Briefing da equipe no dia e supervisão em campo',
				],
			},
		],
		note: 'O efetivo é dimensionado a cada evento. Não fechamos número antes do briefing com a produção.',
	},

	'representacoes diplomaticas': {
		headline: 'Segurança para representações diplomáticas',
		intro:
			'Em uma representação diplomática, segurança e discrição são a mesma coisa. A equipe trabalha dentro do protocolo da casa, sem chamar atenção e sem deixar brecha.',
		subsegments: [
			'Embaixadas e consulados',
			'Residências oficiais',
			'Organismos internacionais',
			'Recepções e eventos oficiais',
		],
		blocks: [
			{
				title: 'O que a operação cobre',
				items: [
					'Controle de acesso de visitantes, prestadores e veículos conforme o protocolo da representação',
					'Vigilância da sede e da residência oficial',
					'Apoio à segurança de recepções, datas nacionais e eventos oficiais',
					'Rondas perimetrais e monitoramento',
					'Registro de ocorrências reportado ao responsável indicado pela representação',
				],
			},
			{
				title: 'Riscos que o plano endereça',
				items: [
					'Acesso não autorizado à sede ou à residência',
					'Exposição de agendas, rotinas e visitantes',
					'Aglomeração e manifestação em frente à sede',
					'Falha de credenciamento em evento oficial',
					'Ocorrência sem registro formal',
				],
			},
			{
				title: 'Como começa',
				items: [
					'Reunião com o responsável pela segurança da representação',
					'Leitura do protocolo e das regras da casa',
					'Levantamento de acessos, perímetro e rotina',
					'Implantação assistida e supervisão contínua',
				],
			},
		],
		note: 'Por confidencialidade, a Soberana não divulga as representações atendidas.',
	},
};

/**
 * Conteúdo da página de um segmento. Título sem página escrita cai num
 * conteúdo mínimo, para que um segmento novo criado no banco nunca gere
 * um link quebrado na home.
 */
export function buildSegmentContent(title: string, description: string): SegmentContent {
	const known = BY_TITLE[normalizeKey(title)];
	if (known) return known;

	return {
		headline: title,
		intro: description,
		subsegments: [],
		blocks: [
			{
				title: 'Como começa',
				items: [
					'Levantamento no local',
					'Desenho do plano por turno e por área',
					'Definição da equipe e do equipamento',
					'Implantação assistida e supervisão contínua',
				],
			},
		],
		note: 'Este segmento ainda não tem página detalhada. Fale com a equipe para conhecer o plano indicado para a sua operação.',
	};
}

/** Caminho da página de um segmento, a partir do título da API. */
export function segmentPath(title: string): string {
	return `/segmentos/${slugify(title)}`;
}
