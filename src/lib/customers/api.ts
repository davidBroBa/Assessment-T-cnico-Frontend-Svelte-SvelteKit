import { parseCustomers } from './schema.js';
import type { Customer } from './types.js';

export type CustomerApiErrorKind = 'network' | 'http' | 'invalid-response';

export class CustomerApiError extends Error {
	readonly kind: CustomerApiErrorKind;
	readonly status: number | undefined;

	constructor(
		kind: CustomerApiErrorKind,
		message: string,
		options?: { status?: number; cause?: unknown }
	) {
		super(message, { cause: options?.cause });
		this.name = 'CustomerApiError';
		this.kind = kind;
		this.status = options?.status;
	}

	get userMessage(): string {
		switch (this.kind) {
			case 'network':
				return 'No pudimos conectar con el servidor. Revisa tu conexión.';
			case 'http':
				return `El servidor respondió con un error (${this.status ?? 'desconocido'}).`;
			case 'invalid-response':
				return 'El servidor devolvió datos con un formato inesperado.';
		}
	}
}

export const CUSTOMERS_ENDPOINT = '/api/customers';

interface FetchCustomersOptions {
	fetchFn?: typeof fetch;
	signal?: AbortSignal;
	params?: URLSearchParams;
}

export async function fetchCustomers(options: FetchCustomersOptions = {}): Promise<Customer[]> {
	const { fetchFn = fetch, signal, params } = options;
	const query = params && params.size > 0 ? `?${params.toString()}` : '';

	let response: Response;
	try {
		response = await fetchFn(`${CUSTOMERS_ENDPOINT}${query}`, {
			signal,
			headers: { Accept: 'application/json' }
		});
	} catch (cause) {
		if (cause instanceof DOMException && cause.name === 'AbortError') throw cause;
		throw new CustomerApiError('network', 'Network request failed', { cause });
	}

	if (!response.ok) {
		throw new CustomerApiError('http', `Unexpected HTTP ${response.status}`, {
			status: response.status
		});
	}

	try {
		return parseCustomers(await response.json());
	} catch (cause) {
		throw new CustomerApiError('invalid-response', 'Invalid customers payload', { cause });
	}
}
