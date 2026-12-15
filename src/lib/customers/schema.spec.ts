import { describe, expect, it } from 'vitest';
import { parseCustomers } from './schema.js';

const valid = {
	id: 'a1',
	name: 'Juan',
	email: 'juan@example.com',
	status: 'ACTIVE',
	created_at: '2026-01-10T10:00:00Z'
};

describe('parseCustomers', () => {
	it('accepts a valid list', () => {
		expect(parseCustomers([valid])).toEqual([valid]);
	});

	it('rejects a non-array payload', () => {
		expect(() => parseCustomers({ items: [] })).toThrow();
	});

	it('rejects an unknown status', () => {
		expect(() => parseCustomers([{ ...valid, status: 'DELETED' }])).toThrow(/status/);
	});

	it('rejects an invalid date', () => {
		expect(() => parseCustomers([{ ...valid, created_at: 'yesterday' }])).toThrow(/created_at/);
	});

	it('rejects a missing field', () => {
		const withoutEmail: Record<string, unknown> = { ...valid };
		delete withoutEmail.email;
		expect(() => parseCustomers([withoutEmail])).toThrow(/email/);
	});

	it.each(['not-an-email', 'a@b.com?cc=evil@x.com', 'javascript:alert(1)//@x.com'])(
		'rejects an unsafe or malformed email: %s',
		(email) => {
			expect(() => parseCustomers([{ ...valid, email }])).toThrow(/email/);
		}
	);
});
