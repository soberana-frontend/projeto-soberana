import { Module } from '@nestjs/common';
import { BudgetController } from './budget.controller.js';
import { BudgetService } from './budget.service.js';
import { BudgetNotifier } from './budget-notifier.js';

@Module({
 controllers: [BudgetController],
 providers: [BudgetService, BudgetNotifier],
})
export class BudgetModule {}