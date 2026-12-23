import { Controller, Get, Post, Put, Delete, Param, Body, UseGuards } from '@nestjs/common';
import { SegmentsService } from './segments.service.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { CreateSegmentDto, UpdateSegmentDto } from './segments.dto.js';
import { ParseIdPipe } from '../common/parse-id.pipe.js';

@Controller('segments')
export class SegmentsController {
	constructor(private readonly segmentsService: SegmentsService) {}

	@Get()
	findAll() {
		return this.segmentsService.findAll();
	}

	@Get(':id')
	findOne(@Param('id', ParseIdPipe) id: number) {
		return this.segmentsService.findOne(id);
	}

	@UseGuards(JwtAuthGuard)
	@Post()
	create(@Body() data: CreateSegmentDto) {
		return this.segmentsService.create(data);
	}

	@UseGuards(JwtAuthGuard)
	@Put(':id')
	update(@Param('id', ParseIdPipe) id: number, @Body() data: UpdateSegmentDto) {
		return this.segmentsService.update(id, data);
	}

	@UseGuards(JwtAuthGuard)
	@Delete(':id')
	remove(@Param('id', ParseIdPipe) id: number) {
		return this.segmentsService.remove(id);
	}
}