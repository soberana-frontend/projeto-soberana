import { Controller, Get, Post, Put, Delete, Param, Body, Query, UseGuards } from '@nestjs/common';
import { ServicesService } from './services.service.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { CreateServiceDto, UpdateServiceDto } from './services.dto.js';
import { ParseIdPipe } from '../common/parse-id.pipe.js';

@Controller('services')
export class ServicesController {
	constructor(private readonly servicesService: ServicesService) {}

	@Get()
	findAll(
		@Query('take') take?: string,
		@Query('skip') skip?: string,
	) {
		return this.servicesService.findAll(
			parseInt(take ?? '', 10) || undefined,
			parseInt(skip ?? '', 10) || undefined,
		);
	}

	@Get(':id')
	findOne(@Param('id', ParseIdPipe) id: number) {
		return this.servicesService.findOne(id);
	}

	@UseGuards(JwtAuthGuard)
	@Post()
	create(@Body() data: CreateServiceDto) {
		return this.servicesService.create(data);
	}

	@UseGuards(JwtAuthGuard)
	@Put(':id')
	update(@Param('id', ParseIdPipe) id: number, @Body() data: UpdateServiceDto) {
		return this.servicesService.update(id, data);
	}

	@UseGuards(JwtAuthGuard)
	@Delete(':id')
	remove(@Param('id', ParseIdPipe) id: number) {
		return this.servicesService.remove(id);
	}
}