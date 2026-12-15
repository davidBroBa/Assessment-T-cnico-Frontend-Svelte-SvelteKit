import { page } from 'vitest/browser';
import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import StatusBadge from './StatusBadge.svelte';

describe('StatusBadge', () => {
	it.each([
		['ACTIVE', 'Activo'],
		['PENDING', 'Pendiente'],
		['BLOCKED', 'Bloqueado']
	] as const)('renders %s as "%s"', async (status, label) => {
		await render(StatusBadge, { status });

		const badge = page.getByText(label);
		await expect.element(badge).toBeInTheDocument();
		await expect.element(badge).toHaveAttribute('data-status', status);
	});
});
