import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class SegmentsService {
	constructor(private readonly prisma: PrismaService) {}

	findAll() {
		return this.prisma.segment.findMany();
	}

	findOne(id: number) {
		return this.prisma.segment.findUnique({ where: { id } });
	}

	create(data: any) {
		return this.prisma.segment.create({ data });
	}

	update(id: number, data: any) {
		return this.prisma.segment.update({ where: { id }, data });
	}

	remove(id: number) {
		return this.prisma.segment.delete({ where: { id } });
	}
}