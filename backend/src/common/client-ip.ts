import { timingSafeEqual } from 'node:crypto';

export type RequestLike = {
	headers: Record<string, string | string[] | undefined>;
	ip?: string;
};

function single(value: string | string[] | undefined): string | undefined {
	return Array.isArray(value) ? value[0] : value;
}

function sameSecret(received: string, expected: string): boolean {
	const a = Buffer.from(received);
	const b = Buffer.from(expected);
	return a.length === b.length && timingSafeEqual(a, b);
}

/**
 * The visitor's IP address, used as the rate-limit key.
 *
 * Requests reach the API through the site's /api rewrite, so the connection comes
 * from Vercel, not from the visitor. frontend/src/proxy.ts sends the visitor's IP in
 * `x-client-ip` together with `x-proxy-secret`. The IP is trusted only when that
 * secret matches PROXY_SECRET; anything else (including x-forwarded-for sent by the
 * caller) is ignored, so callers can't pick their own rate-limit key.
 */
export function resolveClientIp(req: RequestLike, proxySecret: string | undefined = process.env.PROXY_SECRET): string {
	const clientIp = single(req.headers['x-client-ip'])?.trim();
	const received = single(req.headers['x-proxy-secret']);
	if (proxySecret && received && clientIp && sameSecret(received, proxySecret)) {
		return clientIp;
	}
	return req.ip || 'unknown';
}
