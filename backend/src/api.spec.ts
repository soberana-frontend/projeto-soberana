import { CanActivate, ExecutionContext, INestApplication, UnauthorizedException, ValidationPipe } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { JwtAuthGuard } from './auth/guards/jwt-auth.guard.js';
import { BudgetController } from './budget/budget.controller.js';
import { BudgetNotifier } from './budget/budget-notifier.js';
import { BudgetService } from './budget/budget.service.js';
import { AllExceptionsFilter } from './common/filters/http-exception.filter.js';
import { JobApplicationsController } from './job-applications/job-applications.controller.js';
import { JobApplicationsService } from './job-applications/job-applications.service.js';
import { PrismaService } from './prisma/prisma.service.js';
import { ServicesController } from './services/services.controller.js';
import { ServicesService } from './services/services.service.js';

/** Lets a request through only when it says it is logged in. */
const fakeAuth: CanActivate = {
	canActivate(context: ExecutionContext) {
		if (context.switchToHttp().getRequest().headers['x-logged-in']) return true;
		throw new UnauthorizedException();
	},
};

const table = () => ({
	create: vi.fn(async ({ data }) => ({ id: 1, ...data })),
	findMany: vi.fn(async () => []),
	findUnique: vi.fn(async () => null),
	delete: vi.fn(async () => ({})),
	update: vi.fn(async () => ({})),
});

const prisma = { budget: table(), jobApplication: table(), service: table() };
const notifier = { notify: vi.fn() };

const budget = { name: 'Ana', email: 'ana@example.com', message: 'Portaria 24h' };
const candidate = { name: 'Rui', email: 'rui@example.com', phone: '(61) 90000-0000', position: 'portaria' };

describe('API', () => {
	let app: INestApplication;
	const http = () => request(app.getHttpServer());

	beforeAll(async () => {
		const module = await Test.createTestingModule({
			controllers: [BudgetController, JobApplicationsController, ServicesController],
			providers: [
				BudgetService,
				JobApplicationsService,
				ServicesService,
				{ provide: PrismaService, useValue: prisma },
				{ provide: BudgetNotifier, useValue: notifier },
			],
		})
			.overrideGuard(JwtAuthGuard)
			.useValue(fakeAuth)
			.compile();
		app = module.createNestApplication();
		app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }));
		app.useGlobalFilters(new AllExceptionsFilter());
		await app.init();
	});

	afterAll(() => app.close());
	beforeEach(() => vi.clearAllMocks());

	describe('spam trap', () => {
		it('answers a robot that filled the hidden field, but saves and sends nothing', async () => {
			await http().post('/budget').send({ ...budget, extraReference: 'http://spam.example' }).expect(201);
			await http().post('/job-applications').send({ ...candidate, extraReference: 'x' }).expect(201);
			expect(prisma.budget.create).not.toHaveBeenCalled();
			expect(prisma.jobApplication.create).not.toHaveBeenCalled();
			expect(notifier.notify).not.toHaveBeenCalled();
		});

		it('saves a real request without storing the hidden field', async () => {
			await http().post('/budget').send({ ...budget, extraReference: '' }).expect(201);
			await http().post('/job-applications').send(candidate).expect(201);
			expect(prisma.budget.create).toHaveBeenCalledWith({ data: { ...budget, status: 'new' } });
			expect(prisma.jobApplication.create).toHaveBeenCalledWith({ data: { ...candidate, status: 'new' } });
		});
	});

	describe.each([
		['budget', prisma.budget],
		['job-applications', prisma.jobApplication],
	])('deleting from /%s', (path, records) => {
		it('removes the record for a logged-in user', async () => {
			await http().delete(`/${path}/5`).set('x-logged-in', '1').expect(204);
			expect(records.delete).toHaveBeenCalledWith({ where: { id: 5 } });
		});

		it('is refused without login', async () => {
			await http().delete(`/${path}/5`).expect(401);
			expect(records.delete).not.toHaveBeenCalled();
		});

		it('says not found when the record does not exist', async () => {
			records.delete.mockRejectedValueOnce(Object.assign(new Error('missing'), { code: 'P2025' }));
			await http().delete(`/${path}/5`).set('x-logged-in', '1').expect(404);
		});
	});

	describe('invalid addresses', () => {
		it.each(['abc', '1.5', '-1', '99999999999'])('rejects the id "%s" as a bad request', async (id) => {
			await http().get(`/services/${id}`).expect(400);
			await http().delete(`/budget/${id}`).set('x-logged-in', '1').expect(400);
			expect(prisma.service.findUnique).not.toHaveBeenCalled();
			expect(prisma.budget.delete).not.toHaveBeenCalled();
		});

		it('ignores a page size that is not a number', async () => {
			await http().get('/services?take=abc&skip=abc').expect(200);
			expect(prisma.service.findMany).toHaveBeenCalledWith(expect.objectContaining({ take: 20, skip: 0 }));
		});
	});
});
