<script lang="ts">
	import StatusBadge from './StatusBadge.svelte';
	import { formatDateTime } from '#lib/customers/format.js';
	import type { Customer } from '#lib/customers/types.js';

	let { customer, onClose }: { customer: Customer | null; onClose: () => void } = $props();

	let dialog: HTMLDialogElement | undefined = $state();

	$effect(() => {
		if (!dialog) return;
		if (customer && !dialog.open) dialog.showModal();
		if (!customer && dialog.open) dialog.close();
	});

	function closeOnBackdrop(event: MouseEvent) {
		if (event.target === dialog) dialog.close();
	}
</script>

<dialog
	bind:this={dialog}
	aria-labelledby="customer-detail-title"
	onclose={onClose}
	onclick={closeOnBackdrop}
>
	{#if customer}
		<div class="panel">
			<header>
				<h2 id="customer-detail-title">{customer.name}</h2>
				<button type="button" class="close" aria-label="Cerrar" onclick={() => dialog?.close()}>
					<svg viewBox="0 0 20 20" aria-hidden="true">
						<path
							fill="currentColor"
							d="M5.28 4.22a.75.75 0 0 0-1.06 1.06L8.94 10l-4.72 4.72a.75.75 0 1 0 1.06 1.06L10 11.06l4.72 4.72a.75.75 0 1 0 1.06-1.06L11.06 10l4.72-4.72a.75.75 0 0 0-1.06-1.06L10 8.94 5.28 4.22Z"
						/>
					</svg>
				</button>
			</header>
			<dl>
				<div>
					<dt>Estado</dt>
					<dd><StatusBadge status={customer.status} /></dd>
				</div>
				<div>
					<dt>Email</dt>
					<dd><a href={`mailto:${customer.email}`}>{customer.email}</a></dd>
				</div>
				<div>
					<dt>Fecha de registro</dt>
					<dd><time datetime={customer.created_at}>{formatDateTime(customer.created_at)}</time></dd>
				</div>
				<div>
					<dt>ID</dt>
					<dd class="id">{customer.id}</dd>
				</div>
			</dl>
		</div>
	{/if}
</dialog>

<style>
	dialog {
		width: min(32rem, calc(100vw - 2rem));
		padding: 0;
		border: 0;
		border-radius: calc(var(--radius) * 1.5);
		background: var(--color-surface);
		color: var(--color-text);
		box-shadow: var(--shadow-lg);
	}
	dialog::backdrop {
		background: rgb(15 23 42 / 0.45);
	}
	.panel {
		padding: 1.5rem;
	}
	header {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: 1rem;
		margin-bottom: 1.25rem;
	}
	h2 {
		margin: 0;
		font-size: 1.25rem;
	}
	.close {
		display: grid;
		place-items: center;
		width: 2.25rem;
		height: 2.25rem;
		flex: none;
		border: 0;
		border-radius: var(--radius);
		background: transparent;
		color: var(--color-muted);
		cursor: pointer;
	}
	.close:hover {
		background: var(--color-surface-2);
		color: var(--color-text);
	}
	.close svg {
		width: 1.25rem;
		height: 1.25rem;
	}
	dl {
		display: grid;
		gap: 1rem;
		margin: 0;
	}
	dl > div {
		display: grid;
		gap: 0.25rem;
	}
	dt {
		color: var(--color-muted);
		font-size: 0.75rem;
		font-weight: 600;
		letter-spacing: 0.04em;
		text-transform: uppercase;
	}
	dd {
		margin: 0;
		word-break: break-all;
	}
	.id {
		font-family: var(--font-mono);
		font-size: 0.875rem;
	}
	a {
		color: var(--color-link);
	}
</style>
