import { resolveClientIp } from './client-ip.js';

const SECRET = 'test-proxy-secret';

describe('resolveClientIp', () => {
	it('uses x-client-ip when the proxy secret matches', () => {
		const req = { headers: { 'x-client-ip': '203.0.113.7', 'x-proxy-secret': SECRET }, ip: '10.0.0.1' };
		expect(resolveClientIp(req, SECRET)).toBe('203.0.113.7');
	});

	it('ignores x-client-ip when the proxy secret is wrong', () => {
		const req = { headers: { 'x-client-ip': '203.0.113.7', 'x-proxy-secret': 'guess' }, ip: '10.0.0.1' };
		expect(resolveClientIp(req, SECRET)).toBe('10.0.0.1');
	});

	it('ignores x-client-ip when no secret is configured', () => {
		const req = { headers: { 'x-client-ip': '203.0.113.7', 'x-proxy-secret': '' }, ip: '10.0.0.1' };
		expect(resolveClientIp(req, undefined)).toBe('10.0.0.1');
	});

	it('never trusts x-forwarded-for sent by the caller', () => {
		const req = { headers: { 'x-forwarded-for': '198.51.100.2' }, ip: '10.0.0.1' };
		expect(resolveClientIp(req, SECRET)).toBe('10.0.0.1');
	});

	it('falls back to req.ip without proxy headers', () => {
		expect(resolveClientIp({ headers: {}, ip: '127.0.0.1' }, SECRET)).toBe('127.0.0.1');
	});

	it("returns 'unknown' when nothing is available", () => {
		expect(resolveClientIp({ headers: {} }, SECRET)).toBe('unknown');
	});
});
