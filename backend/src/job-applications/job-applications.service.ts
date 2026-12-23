import { Injectable } from '@nestjs/common';
import { CreateJobApplicationDto } from './job-applications.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class JobApplicationsService {
	constructor(private readonly prisma: PrismaService) {}

	async create({ extraReference, ...data }: CreateJobApplicationDto) {
		// Only a robot fills the hidden field: answer as usual, keep nothing
		if (extraReference) {
			return { id: 0, ...data, status: 'new', createdAt: new Date() };
		}
		return this.prisma.jobApplication.create({
			data: { ...data, status: 'new' },
		});
	}

	findAll(take = 20, skip = 0) {
		const safeTake = Math.min(Math.max(1, take), 100);
		const safeSkip = Math.max(0, skip);
		return this.prisma.jobApplication.findMany({
			orderBy: { createdAt: 'desc' },
			take: safeTake,
			skip: safeSkip,
		});
	}

	updateStatus(id: number, status: string) {
		return this.prisma.jobApplication.update({
			where: { id },
			data: { status },
		});
	}

	remove(id: number) {
		return this.prisma.jobApplication.delete({ where: { id } });
	}
}
