import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Logger } from '@nestjs/common';
import { BudgetNotifier } from './budget-notifier.js';
import { BudgetService } from './budget.service.js';
import type { PrismaService } from '../prisma/prisma.service.js';

const budget = {
	name: 'João\nSilva',
	email: 'joao@example.com',
	phone: '(61) 0000-0000',
	serviceType: 'limpeza',
	message: 'Tipo de local: Escritório\nDois andares.',
};

describe('BudgetNotifier', () => {
	const fetchMock = vi.fn();

	beforeEach(() => {
		fetchMock.mockReset().mockResolvedValue({ ok: true, status: 200 });
		vi.stubGlobal('fetch', fetchMock);
		vi.stubEnv('RESEND_API_KEY', 'test-key');
		vi.stubEnv('BUDGET_NOTIFY_EMAIL', 'team@example.com');
		vi.spyOn(Logger.prototype, 'error').mockImplementation(() => undefined);
	});

	afterEach(() => {
		vi.unstubAllGlobals();
		vi.unstubAllEnvs();
		vi.restoreAllMocks();
	});

	it('sends the request to the team, with replies going to the client', async () => {
		await new BudgetNotifier().notify(7, budget);
		const [url, init] = fetchMock.mock.calls[0];
		const body = JSON.parse(init.body);
		expect(url).toBe('https://api.resend.com/emails');
		expect(body.to).toBe('team@example.com');
		expect(body.reply_to).toBe('joao@example.com');
		expect(body.subject).toBe('Novo orçamento: Limpeza - João Silva');
		expect(body.text).toContain('Telefone: (61) 0000-0000');
		expect(body.text).toContain('Dois andares.');
		expect(body.text).not.toContain('Empresa:');
	});

	it('does nothing when it is not configured', async () => {
		vi.stubEnv('RESEND_API_KEY', '');
		await new BudgetNotifier().notify(7, budget);
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it.each([
		['refused', () => fetchMock.mockResolvedValue({ ok: false, status: 403 })],
		['unreachable', () => fetchMock.mockRejectedValue(new Error('down'))],
	])('still returns the saved request when the mail service is %s', async (_name, arrange) => {
		arrange();
		const saved = { id: 7, ...budget };
		const prisma = { budget: { create: vi.fn().mockResolvedValue(saved) } } as unknown as PrismaService;
		await expect(new BudgetService(prisma, new BudgetNotifier()).create(budget)).resolves.toBe(saved);
		expect(Logger.prototype.error).toHaveBeenCalledOnce();
	});
});
