import type { Metadata } from 'next';
import Link from 'next/link';
import BudgetForm, { type ExtraQuestion } from '@/features/budget/components/BudgetForm';

export const metadata: Metadata = {
	title: 'Orçamento de limpeza – Soberana',
	description: 'Solicite um orçamento de limpeza para empresas e condomínios no DF. Informe o local, a área e a frequência.',
	alternates: { canonical: '/orcamento/limpeza' },
};

const CLEANING_QUESTIONS: ExtraQuestion[] = [
	{ id: 'cleaning-place', label: 'Tipo de local', options: ['Escritório', 'Condomínio', 'Comércio', 'Indústria', 'Evento', 'Outro'] },
	{ id: 'cleaning-area', label: 'Área aproximada', options: ['Até 100 m²', '100 a 500 m²', '500 a 2.000 m²', 'Mais de 2.000 m²', 'Não sei informar'] },
	{ id: 'cleaning-frequency', label: 'Frequência', options: ['Diária', 'Algumas vezes por semana', 'Semanal', 'Uma única vez', 'Ainda não sei'] },
];

export default function OrcamentoLimpezaPage() {
	return (
		<main style={{ padding: '4rem 1rem', maxWidth: '800px', margin: '0 auto' }}>
			<div style={{ textAlign: 'center', marginBottom: '3rem' }}>
				<p className="eyebrow" style={{ color: 'var(--sky)' }}>Limpeza</p>
				<h1>Orçamento de limpeza</h1>
				<p style={{ color: 'var(--mut)', fontSize: '1.1rem', marginTop: '1rem' }}>
					Conte como é o local e com que frequência precisa do serviço. A proposta parte dessas informações.
				</p>
			</div>

			<BudgetForm
				defaultService="limpeza"
				extraQuestions={CLEANING_QUESTIONS}
				messagePlaceholder="Endereço, horários em que a limpeza pode ser feita, áreas que precisam de mais cuidado..."
			/>

			<p style={{ textAlign: 'center', marginTop: '2rem' }}>
				<Link href="/orcamento" style={{ color: 'var(--link)', textDecoration: 'underline' }}>
					Preciso de um serviço de segurança
				</Link>
			</p>
		</main>
	);
}
