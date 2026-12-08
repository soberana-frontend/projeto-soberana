import { Injectable } from '@nestjs/common';
import { CreateBudgetDto } from './budget.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class BudgetService {
	constructor(private readonly prisma: PrismaService) {}

	create(dto: CreateBudgetDto) {
		return this.prisma.budget.create({
			data: { ...dto, status: 'new' },
		});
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