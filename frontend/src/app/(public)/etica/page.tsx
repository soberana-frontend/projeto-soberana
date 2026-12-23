import type { Metadata } from 'next';
import ContactChannelPage from '@/components/ui/ContactChannelPage';

export const metadata: Metadata = {
	title: 'Canal de conduta ética – Soberana Segurança e Vigilância',
	description: 'Relate uma conduta irregular ligada à Soberana Segurança e Vigilância.',
};

export default function EticaPage() {
	return (
		<ContactChannelPage
			eyebrow="Conduta"
			title="Canal de conduta ética"
			intro="Use este canal para relatar uma conduta irregular ligada à Soberana, seja de colaboradores, fornecedores ou parceiros."
			topics={[
				'Assédio moral ou sexual',
				'Discriminação ou desrespeito',
				'Abuso de autoridade ou uso indevido da força',
				'Corrupção, fraude ou furto',
				'Descumprimento da lei ou das normas de segurança privada',
			]}
			details={[
				'O que aconteceu e quem estava envolvido, se você souber',
				'O local, a data e o horário',
				'Se há testemunhas, fotos ou documentos',
			]}
			subject="Canal de conduta ética"
		/>
	);
}
