import { Controller, Get, Post, Put, Delete, Param, Body, Query, UseGuards } from '@nestjs/common';
import { NewsService } from './news.service.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { CreateNewsDto, UpdateNewsDto } from './news.dto.js';
import { ParseIdPipe } from '../common/parse-id.pipe.js';

@Controller('news')
export class NewsController {
	constructor(private readonly newsService: NewsService) {}

	@Get()
	findAll(
		@Query('take') take?: string,
		@Query('skip') skip?: string,
	) {
		return this.newsService.findAll(
			parseInt(take ?? '', 10) || undefined,
			parseInt(skip ?? '', 10) || undefined,
		);
	}

	@Get(':id')
	findOne(@Param('id', ParseIdPipe) id: number) {
		return this.newsService.findOne(id);
	}

	@UseGuards(JwtAuthGuard)
	@Post()
	create(@Body() data: CreateNewsDto) {
		return this.newsService.create(data);
	}

	@UseGuards(JwtAuthGuard)
	@Put(':id')
	update(@Param('id', ParseIdPipe) id: number, @Body() data: UpdateNewsDto) {
		return this.newsService.update(id, data);
	}

	@UseGuards(JwtAuthGuard)
	@Delete(':id')
	remove(@Param('id', ParseIdPipe) id: number) {
		return this.newsService.remove(id);
	}
}