import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { forwardedApiHeaders } from '@/lib/forward-client-ip';

// Next 16 renamed middleware.ts to proxy.ts
// (node_modules/next/dist/docs/01-app/02-guides/upgrading/version-16.md, "middleware to proxy").
// For /admin it only checks that the session cookie exists; the API validates the token on every call.
export function proxy(request: NextRequest) {
	const { pathname } = request.nextUrl;

	// /api is rewritten to the backend (next.config.mjs); pass the visitor's IP along
	if (pathname.startsWith('/api/')) {
		return NextResponse.next({
			request: { headers: forwardedApiHeaders(request.headers, process.env.PROXY_SECRET) },
		});
	}

	const token = request.cookies.get('token');

	// Permite acesso livre à página de login
	if (pathname === '/admin/login') {
		return NextResponse.next();
	}

	// Redireciona para login se não houver cookie de autenticação
	if (!token && pathname.startsWith('/admin')) {
		const loginUrl = new URL('/admin/login', request.url);
		return NextResponse.redirect(loginUrl);
	}

	return NextResponse.next();
}

export const config = {
	matcher: ['/admin/:path*', '/api/:path*'],
};
