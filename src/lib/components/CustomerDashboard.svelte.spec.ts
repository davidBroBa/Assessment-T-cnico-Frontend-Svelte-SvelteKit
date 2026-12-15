import { page } from 'vitest/browser';
import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import CustomerDashboard from './CustomerDashboard.svelte';
import { CustomerApiError } from '#lib/customers/api.js';
import type { Customer } from '#lib/customers/types.js';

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

const resolved = (data: Customer[]) => () => Promise.resolve(data);

describe('CustomerDashboard', () => {
	it('shows a loading state while the request is pending', async () => {
		await render(CustomerDashboard, { loader: () => new Promise<Customer[]>(() => {}) });

		await expect.element(page.getByText('Cargando clientes…')).toBeInTheDocument();
	});

	it('lists customers once loaded', async () => {
		await render(CustomerDashboard, { loader: resolved(customers) });

		await expect.element(page.getByRole('rowheader', { name: 'Juan Pérez' })).toBeVisible();
		await expect.element(page.getByText('Mostrando 3 de 3 clientes')).toBeInTheDocument();
	});

	it('shows the API error and recovers on retry', async () => {
		let calls = 0;
		const loader = () => {
			calls += 1;
			return calls === 1
				? Promise.reject(new CustomerApiError('http', 'boom', { status: 500 }))
				: Promise.resolve(customers);
		};
		await render(CustomerDashboard, { loader });

		await expect.element(page.getByRole('alert')).toMatchTextContent(/\(500\)/);
		await page.getByRole('button', { name: 'Reintentar' }).click();
		await expect.element(page.getByRole('rowheader', { name: 'Ana López' })).toBeVisible();
	});

	it('shows an empty state when there are no customers', async () => {
		await render(CustomerDashboard, { loader: resolved([]) });

		await expect.element(page.getByText('Todavía no hay clientes')).toBeInTheDocument();
	});

	it('filters by status', async () => {
		await render(CustomerDashboard, { loader: resolved(customers) });

		await page.getByText('Bloqueados').click();

		await expect.element(page.getByRole('rowheader', { name: 'Luis Gómez' })).toBeVisible();
		await expect
			.element(page.getByRole('rowheader', { name: 'Juan Pérez' }))
			.not.toBeInTheDocument();
	});

	it('searches by email and offers to clear when nothing matches', async () => {
		await render(CustomerDashboard, { loader: resolved(customers) });
		const search = page.getByRole('searchbox', { name: 'Buscar por nombre o email' });

		await search.fill('acme');
		await expect.element(page.getByRole('rowheader', { name: 'Ana López' })).toBeVisible();
		await expect.element(page.getByText(/Mostrando 1 de 3 clientes/)).toBeInTheDocument();

		await search.fill('nadie');
		await expect.element(page.getByText('Sin resultados')).toBeInTheDocument();
		await page.getByRole('button', { name: 'Limpiar filtros' }).click();
		await expect.element(page.getByText('Mostrando 3 de 3 clientes')).toBeInTheDocument();
	});

	it('opens and closes the detail dialog', async () => {
		await render(CustomerDashboard, { loader: resolved(customers) });

		await page.getByRole('button', { name: 'Ver detalle de Ana López' }).click();
		const dialog = page.getByRole('dialog', { name: 'Ana López' });
		await expect.element(dialog).toBeVisible();
		await expect.element(dialog).toMatchTextContent(/ana@acme\.io/);

		await page.getByRole('button', { name: 'Cerrar' }).click();
		await expect.element(dialog).not.toBeInTheDocument();
	});
});
