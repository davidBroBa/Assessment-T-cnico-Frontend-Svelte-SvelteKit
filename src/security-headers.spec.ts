import { describe, expect, it } from 'vitest';
import { SECURITY_HEADERS } from './security-headers.js';

describe('SECURITY_HEADERS', () => {
	it('sets the defensive headers', () => {
		expect(SECURITY_HEADERS).toMatchObject({
			'X-Content-Type-Options': 'nosniff',
			'Referrer-Policy': 'no-referrer',
			'X-Frame-Options': 'DENY'
		});
		expect(SECURITY_HEADERS['Permissions-Policy']).toContain('camera=()');
	});
});
