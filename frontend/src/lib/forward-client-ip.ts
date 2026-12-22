/**
 * Request headers for an /api call on its way to the backend.
 *
 * Behind the rewrite the backend only sees Vercel's address, so the visitor's IP
 * goes along in `x-client-ip`, vouched for by `x-proxy-secret` (PROXY_SECRET, shared
 * with the backend). Vercel sets x-real-ip / x-forwarded-for at the site's edge, so
 * the visitor can't fake them here; any x-client-ip or x-proxy-secret the visitor
 * sends is dropped.
 */
export function forwardedApiHeaders(incoming: Headers, proxySecret: string | undefined): Headers {
	const headers = new Headers(incoming);
	headers.delete('x-client-ip');
	headers.delete('x-proxy-secret');

	const clientIp = incoming.get('x-real-ip')?.trim() || incoming.get('x-forwarded-for')?.split(',')[0]?.trim();
	if (proxySecret && clientIp) {
		headers.set('x-client-ip', clientIp);
		headers.set('x-proxy-secret', proxySecret);
	}
	return headers;
}
