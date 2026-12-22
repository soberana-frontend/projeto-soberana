import { SetMetadata } from '@nestjs/common';

export interface ThrottleLimit {
  ttl: number;
  limit: number;
}

export type ThrottleOptions = Record<string, ThrottleLimit>;

export const THROTTLE_KEY = 'throttle';

export const Throttle = (options: ThrottleOptions) =>
  SetMetadata(THROTTLE_KEY, options);
