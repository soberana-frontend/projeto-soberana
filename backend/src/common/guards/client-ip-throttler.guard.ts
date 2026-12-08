import { Injectable } from '@nestjs/common';
import { ThrottlerGuard } from '@nestjs/throttler';
import { resolveClientIp, type RequestLike } from '../client-ip.js';

/** Rate limits per visitor instead of per proxy address (see ../client-ip.ts). */
@Injectable()
export class ClientIpThrottlerGuard extends ThrottlerGuard {
	protected override async getTracker(req: Record<string, any>): Promise<string> {
		return resolveClientIp(req as RequestLike);
	}
}
