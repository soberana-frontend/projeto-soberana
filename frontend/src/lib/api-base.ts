/** Where the NestJS API runs. Server-only: never exposed to the browser. */
export const BACKEND_ORIGIN = (process.env.BACKEND_URL ?? 'http://localhost:3333').replace(/\/+$/, '');

/**
 * Base URL for API calls.
 * In the browser it is the site's own /api, which next.config.mjs rewrites to the backend,
 * so the session cookie belongs to the site's domain. On the server a relative fetch does
 * not work, so it calls the backend directly.
 */
export function getApiBase(): string {
	return typeof window === 'undefined' ? `${BACKEND_ORIGIN}/api` : '/api';
}
