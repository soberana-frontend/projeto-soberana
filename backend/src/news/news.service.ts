import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class NewsService {
	constructor(private readonly prisma: PrismaService) {}

	findAll(take = 20, skip = 0) {
		const safeTake = Math.min(Math.max(1, take), 50);
		const safeSkip = Math.max(0, skip);
		return this.prisma.news.findMany({
			orderBy: { id: 'desc' },
			take: safeTake,
			skip: safeSkip,
		});
	}

	findOne(id: number) {
		return this.prisma.news.findUnique({ where: { id } });
	}

	create(data: any) {
		return this.prisma.news.create({ data });
	}

	update(id: number, data: any) {
		return this.prisma.news.update({ where: { id }, data });
	}

	remove(id: number) {
		return this.prisma.news.delete({ where: { id } });
	}
}