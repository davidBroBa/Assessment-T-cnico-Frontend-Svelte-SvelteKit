import { describe, expect, it } from 'vitest';
import { parseCustomers } from '#lib/customers/schema.js';
import { buildCustomersResponse } from '#lib/server/customers-endpoint.js';

function url(query = ''): URL {
	return new URL(`http://localhost/api/customers${query}`);
}

describe('GET /api/customers', () => {
	it('returns a valid customer list', async () => {
		const response = await buildCustomersResponse(url(), { delayMs: 0 });
		expect(response.status).toBe(200);
		expect(parseCustomers(await response.json()).length).toBeGreaterThan(0);
	});

	it('can simulate a server error', async () => {
		const response = await buildCustomersResponse(url('?simulate=error'), { delayMs: 0 });
		expect(response.status).toBe(500);
	});

	it('can simulate an empty list', async () => {
		const response = await buildCustomersResponse(url('?simulate=empty'), { delayMs: 0 });
		expect(await response.json()).toEqual([]);
	});
});
