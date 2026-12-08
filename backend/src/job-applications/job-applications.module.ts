import { Module } from '@nestjs/common';
import { JobApplicationsController } from './job-applications.controller.js';
import { JobApplicationsService } from './job-applications.service.js';

@Module({
	controllers: [JobApplicationsController],
	providers: [JobApplicationsService],
})
export class JobApplicationsModule {}
