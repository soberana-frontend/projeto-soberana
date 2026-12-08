import { getApiBase } from './api-base';

/**
 * fetch for the admin panel: sends the session cookie and, when the session
 * is missing or expired (401), takes the user back to the login page.
 */
export async function adminFetch(path: string, init?: RequestInit): Promise<Response> {
	const res = await fetch(`${getApiBase()}${path}`, {
		credentials: 'include',
		...init,
		headers: { 'Content-Type': 'application/json', ...init?.headers },
	});
	if (res.status === 401) {
		window.location.assign('/admin/login');
		throw new Error('Unauthorized');
	}
	return res;
}

/** Ends the session on the server (the cookie is HttpOnly) and goes to the login page. */
export async function logout(): Promise<void> {
	try {
		await adminFetch('/auth/logout', { method: 'POST' });
	} catch {
		// Go to the login page even if the server could not be reached
	}
	window.location.assign('/admin/login');
}
