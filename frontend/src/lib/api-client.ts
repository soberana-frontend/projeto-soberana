import { getApiBase } from './api-base';
import type { CreateBudgetDto, BudgetRequest, CreateJobApplicationDto, JobApplication } from './types';

/** Error from the API, with the HTTP status (0 = could not reach the server). */
export class ApiError extends Error {
	constructor(
		message: string,
		public readonly status: number,
	) {
		super(message);
		this.name = 'ApiError';
	}
}

export async function fetchApi<T>(endpoint: string, options?: RequestInit): Promise<T> {
	let res: Response;
	try {
		res = await fetch(`${getApiBase()}${endpoint}`, {
			headers: { 'Content-Type': 'application/json' },
			...options,
		});
	} catch {
		throw new ApiError('Could not reach the API', 0);
	}

	if (!res.ok) {
		let detail = res.statusText;
		try {
			const body = await res.json();
			detail = Array.isArray(body?.message) ? body.message.join('; ') : (body?.message ?? detail);
		} catch {
			// body is not JSON
		}
		throw new ApiError(detail, res.status);
	}

	return res.json();
}

/** Message shown to the visitor when a form submission fails. */
export function describeSubmitError(error: unknown): string {
	console.error('[form submit]', error);
	if (error instanceof ApiError) {
		if (error.status === 0) {
			return 'Não foi possível conectar ao servidor. Tente novamente em alguns minutos ou entre em contato por telefone.';
		}
		if (error.status === 400) {
			return `Confira os dados preenchidos: ${error.message}`;
		}
		if (error.status === 429) {
			return 'Muitas tentativas seguidas. Aguarde um minuto e tente de novo.';
		}
	}
	return 'Erro ao enviar. Tente novamente ou entre em contato por telefone.';
}

export async function submitBudget(data: CreateBudgetDto): Promise<BudgetRequest> {
	return fetchApi<BudgetRequest>('/budget', {
		method: 'POST',
		body: JSON.stringify(data),
	});
}

export async function submitJobApplication(data: CreateJobApplicationDto): Promise<JobApplication> {
	return fetchApi<JobApplication>('/job-applications', {
		method: 'POST',
		body: JSON.stringify(data),
	});
}
