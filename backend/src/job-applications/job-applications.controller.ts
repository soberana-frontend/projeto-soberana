import { Controller, Get, Post, Patch, Param, Body, Query, UseGuards } from '@nestjs/common';
import { Throttle } from '../common/throttle.decorator.js';
import { JobApplicationsService } from './job-applications.service.js';
import { CreateJobApplicationDto } from './job-applications.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';

@Controller('job-applications')
export class JobApplicationsController {
	constructor(private readonly jobApplicationsService: JobApplicationsService) {}

	@Throttle({ default: { ttl: 60000, limit: 3 } })
	@Post()
	create(@Body() dto: CreateJobApplicationDto) {
		return this.jobApplicationsService.create(dto);
	}

	@UseGuards(JwtAuthGuard)
	@Get()
	findAll(@Query('take') take?: string, @Query('skip') skip?: string) {
		return this.jobApplicationsService.findAll(
			take ? parseInt(take, 10) : undefined,
			skip ? parseInt(skip, 10) : undefined,
		);
	}

	@UseGuards(JwtAuthGuard)
	@Patch(':id')
	updateStatus(@Param('id') id: string, @Body('status') status: string) {
		return this.jobApplicationsService.updateStatus(+id, status);
	}
}
