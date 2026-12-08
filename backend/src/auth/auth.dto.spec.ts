import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { LoginDto } from './auth.dto.js';

async function errorsFor(body: Record<string, unknown>) {
	const errors = await validate(plainToInstance(LoginDto, body));
	return errors.map((error) => error.property);
}

describe('LoginDto', () => {
	it('accepts a valid email and password', async () => {
		expect(await errorsFor({ email: 'admin@soberana.com', password: 'S3nha-forte' })).toEqual([]);
	});

	it('rejects a missing email', async () => {
		expect(await errorsFor({ password: 'S3nha-forte' })).toContain('email');
	});

	it('rejects a non-string password', async () => {
		expect(await errorsFor({ email: 'a@b.com', password: 12345 })).toContain('password');
	});

	it('rejects a password longer than 128 chars', async () => {
		expect(await errorsFor({ email: 'a@b.com', password: 'x'.repeat(129) })).toContain('password');
	});
});
