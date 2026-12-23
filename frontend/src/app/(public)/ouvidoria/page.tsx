import type { Metadata } from 'next';
import ContactChannelPage from '@/components/ui/ContactChannelPage';

export const metadata: Metadata = {
	title: 'Ouvidoria – Soberana Segurança e Vigilância',
	description: 'Envie sua reclamação, sugestão ou elogio sobre os serviços da Soberana Segurança e Vigilância.',
};

export default function OuvidoriaPage() {
	return (
		<ContactChannelPage
			eyebrow="Atendimento"
			title="Ouvidoria"
			intro="Este é o espaço para falar sobre o nosso atendimento. Clientes, moradores, visitantes e colaboradores podem usar."
			topics={[
				'Reclamações sobre um serviço ou atendimento',
				'Sugestões para melhorar o nosso trabalho',
				'Elogios a uma equipe ou a um profissional',
				'Um pedido anterior que não foi resolvido',
			]}
			details={['O que aconteceu', 'O local, a data e o horário', 'Como podemos falar com você']}
			subject="Ouvidoria"
		/>
	);
}
