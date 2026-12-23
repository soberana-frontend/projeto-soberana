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

	async create({ extraReference, ...data }: CreateBudgetDto) {
		// Only a robot fills the hidden field: answer as usual, keep nothing
		if (extraReference) {
			return { id: 0, ...data, status: 'new', createdAt: new Date() };
		}
		const budget = await this.prisma.budget.create({
			data: { ...data, status: 'new' },
		});
		// Awaited because the serverless function may stop as soon as the response is sent
		await this.notifier.notify(budget.id, data);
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

	remove(id: number) {
		return this.prisma.budget.delete({ where: { id } });
	}
}
