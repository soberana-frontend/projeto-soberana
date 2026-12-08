import { Module } from '@nestjs/common';
import { ThrottlerModule } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ServicesModule } from './services/services.module.js';
import { SegmentsModule } from './segments/segments.module.js';
import { NewsModule } from './news/news.module.js';
import { BudgetModule } from './budget/budget.module.js';
import { JobApplicationsModule } from './job-applications/job-applications.module.js';
import { AuthModule } from './auth/auth.module.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { ClientIpThrottlerGuard } from './common/guards/client-ip-throttler.guard.js';

@Module({
  imports: [
    ThrottlerModule.forRoot([{
      ttl: 60000,
      limit: 20,
    }]),
    PrismaModule,
    AuthModule,
    ServicesModule,
    SegmentsModule,
    NewsModule,
    BudgetModule,
    JobApplicationsModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_GUARD,
      useClass: ClientIpThrottlerGuard,
    },
  ],
})
export class AppModule {}