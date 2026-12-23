import { Controller, Get, Post, Patch, Delete, HttpCode, Param, Body, Query, UseGuards } from '@nestjs/common';
import { Throttle } from '../common/throttle.decorator.js';
import { BudgetService } from './budget.service.js';
import { CreateBudgetDto } from './budget.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { ParseIdPipe } from '../common/parse-id.pipe.js';

@Controller('budget')
export class BudgetController {
	constructor(private readonly budgetService: BudgetService) {}

	@Throttle({ default: { ttl: 60000, limit: 3 } })
	@Post()
	create(@Body() dto: CreateBudgetDto) {
		return this.budgetService.create(dto);
	}

	@UseGuards(JwtAuthGuard)
	@Get()
	findAll(
		@Query('take') take?: string,
		@Query('skip') skip?: string,
	) {
		return this.budgetService.findAll(
			parseInt(take ?? '', 10) || undefined,
			parseInt(skip ?? '', 10) || undefined,
		);
	}

	@UseGuards(JwtAuthGuard)
	@Patch(':id')
	updateStatus(@Param('id', ParseIdPipe) id: number, @Body('status') status: string) {
		return this.budgetService.updateStatus(id, status);
	}

	@UseGuards(JwtAuthGuard)
	@Delete(':id')
	@HttpCode(204)
	async remove(@Param('id', ParseIdPipe) id: number) {
		await this.budgetService.remove(id);
	}
}
