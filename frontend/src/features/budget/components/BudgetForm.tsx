'use client';

import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { submitBudget, describeSubmitError } from '@/lib/api-client';
import type { CreateBudgetDto } from '@/lib/types';
import { WHATSAPP_URL, whatsappUrl, whatsappWebUrl } from '@/lib/site';
import { SERVICE_CATALOG, serviceLabel } from '@/features/services/service-catalog';
import SpamTrap from '@/components/ui/SpamTrap';

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

const INITIAL_FORM: CreateBudgetDto = {
	name: '',
	email: '',
	phone: '',
	company: '',
	serviceType: '',
	message: '',
};

/** Optional select whose answer is added to the message, so the team reads it with the request. */
export interface ExtraQuestion {
	id: string;
	label: string;
	options: string[];
}

interface BudgetFormProps {
	/** Service selected when the page opens. */
	defaultService?: string;
	extraQuestions?: ExtraQuestion[];
	messagePlaceholder?: string;
}

/** The request written as the client would send it on WhatsApp. Empty fields are left out. */
const toWhatsAppMessage = (budget: CreateBudgetDto) =>
	[
		'Olá! Acabei de pedir um orçamento pelo site.',
		'',
		`*Nome:* ${budget.name}`,
		...(budget.company ? [`*Empresa:* ${budget.company}`] : []),
		...(budget.serviceType ? [`*Serviço:* ${serviceLabel(budget.serviceType)}`] : []),
		...(budget.phone ? [`*Telefone:* ${budget.phone}`] : []),
		`*E-mail:* ${budget.email}`,
		'',
		budget.message,
	].join('\n');

const fieldStyle = {
	width: '100%',
	padding: '0.75rem',
	borderRadius: '6px',
	border: '1px solid var(--line)',
	background: 'var(--bg)',
	color: 'var(--tx)',
	fontSize: '1rem',
};

export default function BudgetForm({
	defaultService = '',
	extraQuestions = [],
	messagePlaceholder = 'Descreva sua necessidade, local, número de postos, horário de operação...',
}: BudgetFormProps) {
	const [formData, setFormData] = useState<CreateBudgetDto>({ ...INITIAL_FORM, serviceType: defaultService });
	const [answers, setAnswers] = useState<Record<string, string>>({});
	const [status, setStatus] = useState<SubmitStatus>('idle');
	const [errorMessage, setErrorMessage] = useState('');
	const [whatsappLink, setWhatsappLink] = useState(WHATSAPP_URL);
	const [trap, setTrap] = useState('');

	// Preselect the service when coming from a service card (/orcamento?servico=...)
	useEffect(() => {
		const servico = new URLSearchParams(window.location.search).get('servico');
		if (servico && SERVICE_CATALOG.some((service) => service.key === servico)) {
			setFormData((prev) => ({ ...prev, serviceType: servico }));
		}
	}, []);

	const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
		const { name, value } = e.target;
		setFormData((prev) => ({ ...prev, [name]: value }));
	};

	const handleSubmit = async (e: FormEvent) => {
		e.preventDefault();
		setStatus('submitting');
		setErrorMessage('');

		try {
			const details = extraQuestions
				.filter((question) => answers[question.id])
				.map((question) => `${question.label}: ${answers[question.id]}`);
			const budget = { ...formData, message: [...details, formData.message].join('\n') };
			await submitBudget(trap ? { ...budget, extraReference: trap } : budget);
			const message = toWhatsAppMessage(budget);
			const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
			const link = isTouchDevice ? whatsappUrl(message) : whatsappWebUrl(message);
			setWhatsappLink(link);
			// The browser may block this; the button on the next screen opens the same link
			const chat = window.open(link, '_blank');
			if (chat) chat.opener = null;
			setStatus('success');
			setFormData({ ...INITIAL_FORM, serviceType: defaultService });
			setAnswers({});
		} catch (error) {
			setStatus('error');
			setErrorMessage(describeSubmitError(error));
		}
	};

	if (status === 'success') {
		return (
			<div className="form-dark" style={{ background: 'var(--surf)', padding: '3rem', borderRadius: '12px', textAlign: 'center' }}>
				<h2 style={{ color: 'var(--gold)', marginBottom: '1rem' }}>Solicitação enviada!</h2>
				<p style={{ color: 'var(--tx)', fontSize: '1.1rem', marginBottom: '2rem' }}>
					Recebemos sua solicitação. Para agilizar o atendimento, abrimos o WhatsApp com a mensagem pronta: é só
					tocar em enviar. Se ele não abriu, use o botão abaixo.
				</p>
				<a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn" style={{ display: 'inline-block' }}>
					Abrir o WhatsApp
				</a>
				<p style={{ marginTop: '1.5rem' }}>
					<a href="/" style={{ color: 'var(--tx)', textDecoration: 'underline' }}>
						Voltar ao início
					</a>
				</p>
			</div>
		);
	}

	return (
		<form className="form-dark" onSubmit={handleSubmit} style={{ background: 'var(--surf)', padding: '2rem', borderRadius: '12px' }}>
			<SpamTrap value={trap} onChange={setTrap} />
			<div style={{ display: 'grid', gap: '1.5rem' }}>
				<div>
					<label htmlFor="name" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--tx)', fontWeight: '500' }}>
						Nome completo *
					</label>
					<input
						type="text"
						id="name"
						name="name"
						value={formData.name}
						onChange={handleChange}
						required
						style={{
							width: '100%',
							padding: '0.75rem',
							borderRadius: '6px',
							border: '1px solid var(--line)',
							background: 'var(--bg)',
							color: 'var(--tx)',
							fontSize: '1rem',
						}}
					/>
				</div>

				<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
					<div>
						<label htmlFor="email" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--tx)', fontWeight: '500' }}>
							E-mail *
						</label>
						<input
							type="email"
							id="email"
							name="email"
							value={formData.email}
							onChange={handleChange}
							required
							style={{
								width: '100%',
								padding: '0.75rem',
								borderRadius: '6px',
								border: '1px solid var(--line)',
								background: 'var(--bg)',
								color: 'var(--tx)',
								fontSize: '1rem',
							}}
						/>
					</div>

					<div>
						<label htmlFor="phone" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--tx)', fontWeight: '500' }}>
							Telefone
						</label>
						<input
							type="tel"
							id="phone"
							name="phone"
							value={formData.phone}
							onChange={handleChange}
							placeholder="(61) 99999-9999"
							style={{
								width: '100%',
								padding: '0.75rem',
								borderRadius: '6px',
								border: '1px solid var(--line)',
								background: 'var(--bg)',
								color: 'var(--tx)',
								fontSize: '1rem',
							}}
						/>
					</div>
				</div>

				<div>
					<label htmlFor="company" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--tx)', fontWeight: '500' }}>
						Empresa
					</label>
					<input
						type="text"
						id="company"
						name="company"
						value={formData.company}
						onChange={handleChange}
						style={{
							width: '100%',
							padding: '0.75rem',
							borderRadius: '6px',
							border: '1px solid var(--line)',
							background: 'var(--bg)',
							color: 'var(--tx)',
							fontSize: '1rem',
						}}
					/>
				</div>

				<div>
					<label htmlFor="serviceType" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--tx)', fontWeight: '500' }}>
						Tipo de serviço
					</label>
					<select
						id="serviceType"
						name="serviceType"
						value={formData.serviceType}
						onChange={handleChange}
						style={{
							width: '100%',
							padding: '0.75rem',
							borderRadius: '6px',
							border: '1px solid var(--line)',
							background: 'var(--bg)',
							color: 'var(--tx)',
							fontSize: '1rem',
						}}
					>
						<option value="">Selecione um serviço</option>
						{SERVICE_CATALOG.map((service) => (
							<option key={service.key} value={service.key}>
								{service.label}
							</option>
						))}
					</select>
				</div>

				{extraQuestions.length > 0 && (
					<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
						{extraQuestions.map((question) => (
							<div key={question.id}>
								<label htmlFor={question.id} style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--tx)', fontWeight: '500' }}>
									{question.label}
								</label>
								<select
									id={question.id}
									value={answers[question.id] ?? ''}
									onChange={(e) => setAnswers((prev) => ({ ...prev, [question.id]: e.target.value }))}
									style={fieldStyle}
								>
									<option value="">Selecione</option>
									{question.options.map((option) => (
										<option key={option} value={option}>
											{option}
										</option>
									))}
								</select>
							</div>
						))}
					</div>
				)}

				<div>
					<label htmlFor="message" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--tx)', fontWeight: '500' }}>
						Mensagem *
					</label>
					<textarea
						id="message"
						name="message"
						value={formData.message}
						onChange={handleChange}
						required
						rows={5}
						maxLength={1800}
						placeholder={messagePlaceholder}
						style={{
							width: '100%',
							padding: '0.75rem',
							borderRadius: '6px',
							border: '1px solid var(--line)',
							background: 'var(--bg)',
							color: 'var(--tx)',
							fontSize: '1rem',
							resize: 'vertical',
							fontFamily: 'inherit',
						}}
					/>
				</div>

				{status === 'error' && (
					<div style={{ padding: '1rem', background: '#5c1a1a', borderRadius: '6px', color: '#ffcccc' }}>
						{errorMessage}
					</div>
				)}

				<button
					type="submit"
					disabled={status === 'submitting'}
					className="btn"
					style={{
						width: '100%',
						padding: '1rem',
						fontSize: '1.1rem',
						fontWeight: '600',
						cursor: status === 'submitting' ? 'not-allowed' : 'pointer',
						opacity: status === 'submitting' ? 0.7 : 1,
					}}
				>
					{status === 'submitting' ? 'Enviando...' : 'Solicitar orçamento'}
				</button>
				<p style={{ fontSize: '0.85rem', textAlign: 'center', marginTop: '0.75rem', color: 'var(--mut)' }}>
					Seus dados são protegidos de acordo com a LGPD.{' '}
					<a href="/lgpd" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--acc)', textDecoration: 'underline' }}>
						Saiba como
					</a>
				</p>
			</div>

			<div style={{ marginTop: '2rem', textAlign: 'center', color: 'var(--mut)' }}>
				<p>Ou entre em contato diretamente:</p>
				<p style={{ marginTop: '0.5rem' }}>
					<a href="tel:+556133996013" style={{ color: 'var(--acc)' }}>(61) 3399-6013</a>
					{' · '}
					<a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--acc)' }}>WhatsApp</a>
				</p>
			</div>
		</form>
	);
}