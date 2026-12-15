import { CustomerApiError } from './api.js';
import type { Customer } from './types.js';

export type CustomersLoader = (signal: AbortSignal) => Promise<Customer[]>;

export type CustomersState =
	| { status: 'loading' }
	| { status: 'error'; message: string }
	| { status: 'success'; customers: Customer[] };

export class CustomersResource {
	state = $state<CustomersState>({ status: 'loading' });
	#loader: CustomersLoader;
	#controller: AbortController | null = null;

	constructor(loader: CustomersLoader) {
		this.#loader = loader;
	}

	async load(): Promise<void> {
		this.#controller?.abort();
		const controller = new AbortController();
		this.#controller = controller;
		this.state = { status: 'loading' };

		try {
			const customers = await this.#loader(controller.signal);
			if (!controller.signal.aborted) this.state = { status: 'success', customers };
		} catch (error) {
			if (controller.signal.aborted) return;
			this.state = {
				status: 'error',
				message:
					error instanceof CustomerApiError
						? error.userMessage
						: 'Ocurrió un error inesperado al cargar los clientes.'
			};
		}
	}

	abort(): void {
		this.#controller?.abort();
	}
}
