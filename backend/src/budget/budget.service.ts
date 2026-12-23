import { Injectable } from '@nestjs/common';
import { CreateBudgetDto } from './budget.dto.js';
import { BudgetNotifier } from './budget-notifier.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class BudgetService {
	constructor(
		private readonly prisma: PrismaService,
		private readonly notifier: BudgetNotifier,
	) {}

	async create(dto: CreateBudgetDto) {
		const budget = await this.prisma.budget.create({
			data: { ...dto, status: 'new' },
		});
		// Awaited because the serverless function may stop as soon as the response is sent
		await this.notifier.notify(budget.id, dto);
		return budget;
	}

	findAll(take = 20, skip = 0) {
		const safeTake = Math.min(Math.max(1, take), 100);
		const safeSkip = Math.max(0, skip);
		return this.prisma.budget.findMany({
			orderBy: { createdAt: 'desc' },
			take: safeTake,
			skip: safeSkip,
		});
	}

	updateStatus(id: number, status: string) {
		return this.prisma.budget.update({
			where: { id },
			data: { status },
		});
	}
}