import { describe, expect, it } from 'vitest';
import { CustomerApiError, fetchCustomers } from './api.js';

const customer = {
	id: 'a1',
	name: 'Juan',
	email: 'juan@example.com',
	status: 'PENDING',
	created_at: '2026-01-10T10:00:00Z'
};

function fakeFetch(response: Response | Error): typeof fetch {
	return () => (response instanceof Error ? Promise.reject(response) : Promise.resolve(response));
}

describe('fetchCustomers', () => {
	it('returns the parsed customers', async () => {
		const result = await fetchCustomers({ fetchFn: fakeFetch(Response.json([customer])) });
		expect(result).toEqual([customer]);
	});

	it('throws an http error on a non-2xx response', async () => {
		const promise = fetchCustomers({ fetchFn: fakeFetch(new Response('boom', { status: 500 })) });
		await expect(promise).rejects.toMatchObject({ kind: 'http', status: 500 });
		await expect(promise).rejects.toBeInstanceOf(CustomerApiError);
	});

	it('throws a network error when fetch rejects', async () => {
		const promise = fetchCustomers({ fetchFn: fakeFetch(new TypeError('Failed to fetch')) });
		await expect(promise).rejects.toMatchObject({ kind: 'network' });
	});

	it('throws an invalid-response error when the payload has the wrong shape', async () => {
		const promise = fetchCustomers({ fetchFn: fakeFetch(Response.json([{ id: 1 }])) });
		await expect(promise).rejects.toMatchObject({ kind: 'invalid-response' });
	});
});
