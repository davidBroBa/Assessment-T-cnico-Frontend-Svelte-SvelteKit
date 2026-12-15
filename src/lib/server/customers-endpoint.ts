import { json } from '@sveltejs/kit';
import { MOCK_CUSTOMERS } from './mock-customers.js';

export const DEFAULT_DELAY_MS = 600;

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export async function buildCustomersResponse(
	url: URL,
	options: { delayMs?: number } = {}
): Promise<Response> {
	await wait(options.delayMs ?? DEFAULT_DELAY_MS);

	const simulate = url.searchParams.get('simulate');
	if (simulate === 'error') {
		return json({ detail: 'Simulated server error' }, { status: 500 });
	}
	if (simulate === 'empty') {
		return json([]);
	}
	return json(MOCK_CUSTOMERS);
}
