import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class ServicesService {
	constructor(private readonly prisma: PrismaService) {}

	findAll(take = 20, skip = 0) {
		const safeTake = Math.min(Math.max(1, take), 50);
		const safeSkip = Math.max(0, skip);
		return this.prisma.service.findMany({
			orderBy: { id: 'asc' },
			take: safeTake,
			skip: safeSkip,
		});
	}

	findOne(id: number) {
		return this.prisma.service.findUnique({ where: { id } });
	}

	create(data: any) {
		return this.prisma.service.create({ data });
	}

	update(id: number, data: any) {
		return this.prisma.service.update({ where: { id }, data });
	}

	remove(id: number) {
		return this.prisma.service.delete({ where: { id } });
	}
}