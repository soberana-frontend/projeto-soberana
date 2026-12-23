import { Injectable, Logger } from '@nestjs/common';
import type { CreateBudgetDto } from './budget.dto.js';

const SERVICE_LABELS: Record<string, string> = {
	vigilancia: 'Vigilância patrimonial',
	portaria: 'Portaria e acesso',
	monitoramento: 'Monitoramento',
	escolta: 'Escolta',
	eventos: 'Eventos',
	'seguranca-pessoal': 'Segurança pessoal',
	limpeza: 'Limpeza',
};

// Works before the company has its own domain, but only delivers to the Resend account's own address.
const DEFAULT_FROM = 'Site Soberana <onboarding@resend.dev>';
const TIMEOUT_MS = 5000;

/** E-mails the team when a budget request arrives. Without RESEND_API_KEY and BUDGET_NOTIFY_EMAIL it does nothing. */
@Injectable()
export class BudgetNotifier {
	private readonly logger = new Logger(BudgetNotifier.name);

	/** Never throws: the request is already saved, so a mail failure must not reach the client. */
	async notify(id: number, budget: CreateBudgetDto): Promise<void> {
		const apiKey = process.env.RESEND_API_KEY;
		const to = process.env.BUDGET_NOTIFY_EMAIL;
		if (!apiKey || !to) return;

		const service = budget.serviceType ? (SERVICE_LABELS[budget.serviceType] ?? budget.serviceType) : 'Não informado';
		const text = [
			`Novo pedido de orçamento pelo site (nº ${id})`,
			'',
			`Nome: ${budget.name}`,
			...(budget.company ? [`Empresa: ${budget.company}`] : []),
			`Serviço: ${service}`,
			...(budget.phone ? [`Telefone: ${budget.phone}`] : []),
			`E-mail: ${budget.email}`,
			'',
			budget.message,
			'',
			'Para responder ao cliente, basta responder este e-mail.',
		].join('\n');

		try {
			const response = await fetch('https://api.resend.com/emails', {
				method: 'POST',
				headers: {
					Authorization: `Bearer ${apiKey}`,
					'Content-Type': 'application/json',
					'Idempotency-Key': `budget-${id}`,
				},
				body: JSON.stringify({
					from: process.env.BUDGET_NOTIFY_FROM || DEFAULT_FROM,
					to,
					reply_to: budget.email,
					subject: `Novo orçamento: ${service} - ${budget.name}`.replace(/\s+/g, ' '),
					text,
				}),
				signal: AbortSignal.timeout(TIMEOUT_MS),
			});
			// Log only the status: the body and the request hold personal data
			if (!response.ok) this.logger.error(`Budget ${id}: e-mail refused with status ${response.status}`);
		} catch (error) {
			this.logger.error(`Budget ${id}: e-mail not sent (${error instanceof Error ? error.name : 'unknown error'})`);
		}
	}
}
