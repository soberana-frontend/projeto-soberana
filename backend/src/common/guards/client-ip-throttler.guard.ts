import {
  CanActivate,
  ExecutionContext,
  HttpException,
  HttpStatus,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { resolveClientIp, type RequestLike } from '../client-ip.js';
import { THROTTLE_KEY, type ThrottleOptions } from '../throttle.decorator.js';

/**
 * Rate limits per visitor instead of per proxy address (see ../client-ip.ts).
 *
 * Local replacement for @nestjs/throttler, which is still CommonJS in 6.8.0
 * (the latest published version) and does require() of the ESM-only
 * @nestjs/common 12, which the Vercel runtime rejects with ERR_REQUIRE_ESM.
 * Limits are kept in memory, so they apply per function instance.
 */
@Injectable()
export class ClientIpThrottlerGuard implements CanActivate {
  private readonly hits = new Map<string, { count: number; resetAt: number }>();

  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const options = this.reflector.getAllAndOverride<ThrottleOptions>(
      THROTTLE_KEY,
      [context.getHandler(), context.getClass()],
    );
    const { ttl, limit } = options?.default ?? { ttl: 60000, limit: 20 };
    const req = context.switchToHttp().getRequest<Record<string, any>>();
    const tracker = resolveClientIp(req as RequestLike);
    const key = `${tracker}:${context.getClass().name}:${context.getHandler().name}`;
    const now = Date.now();
    const entry = this.hits.get(key);
    if (!entry || entry.resetAt <= now) {
      this.hits.set(key, { count: 1, resetAt: now + ttl });
      return true;
    }
    if (entry.count >= limit) {
      throw new HttpException(
        'Too Many Requests',
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }
    entry.count += 1;
    return true;
  }
}
