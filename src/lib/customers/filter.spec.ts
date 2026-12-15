import { describe, expect, it } from 'vitest';
import { countByStatus, filterCustomers } from './filter.js';
import type { Customer } from './types.js';

const customers: Customer[] = [
	{
		id: '1',
		name: 'Juan Pérez',
		email: 'juan@example.com',
		status: 'ACTIVE',
		created_at: '2026-01-10T10:00:00Z'
	},
	{
		id: '2',
		name: 'Ana López',
		email: 'ana@acme.io',
		status: 'PENDING',
		created_at: '2026-02-10T10:00:00Z'
	},
	{
		id: '3',
		name: 'Luis Gómez',
		email: 'luis@example.com',
		status: 'BLOCKED',
		created_at: '2026-03-10T10:00:00Z'
	}
];

describe('filterCustomers', () => {
	it('returns everyone for ALL and an empty query', () => {
		expect(filterCustomers(customers, { status: 'ALL', query: '' })).toHaveLength(3);
	});

	it('filters by status', () => {
		const result = filterCustomers(customers, { status: 'PENDING', query: '' });
		expect(result.map((c) => c.id)).toEqual(['2']);
	});

	it('searches name and email, ignoring case, accents and surrounding spaces', () => {
		expect(
			filterCustomers(customers, { status: 'ALL', query: '  PEREZ ' }).map((c) => c.id)
		).toEqual(['1']);
		expect(filterCustomers(customers, { status: 'ALL', query: 'acme' }).map((c) => c.id)).toEqual([
			'2'
		]);
		expect(filterCustomers(customers, { status: 'ALL', query: 'gómez' }).map((c) => c.id)).toEqual([
			'3'
		]);
	});

	it('combines status and query', () => {
		expect(filterCustomers(customers, { status: 'ACTIVE', query: 'luis' })).toEqual([]);
	});
});

describe('countByStatus', () => {
	it('counts each status and the total', () => {
		expect(countByStatus(customers)).toEqual({ ALL: 3, ACTIVE: 1, PENDING: 1, BLOCKED: 1 });
	});
});
