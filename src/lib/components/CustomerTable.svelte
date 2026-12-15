<script lang="ts">
	import StatusBadge from './StatusBadge.svelte';
	import { formatDate } from '#lib/customers/format.js';
	import type { Customer } from '#lib/customers/types.js';

	let {
		customers,
		onSelect
	}: { customers: readonly Customer[]; onSelect: (customer: Customer) => void } = $props();
</script>

<table class="customers">
	<caption class="visually-hidden">Clientes</caption>
	<thead>
		<tr>
			<th scope="col">Nombre</th>
			<th scope="col" class="email-heading">Email</th>
			<th scope="col">Estado</th>
			<th scope="col">Fecha de registro</th>
			<th scope="col"><span class="visually-hidden">Acciones</span></th>
		</tr>
	</thead>
	<tbody>
		{#each customers as customer (customer.id)}
			<tr>
				<th scope="row" class="name">
					{customer.name}
					<span class="email-inline">{customer.email}</span>
				</th>
				<td class="email" data-label="Email">{customer.email}</td>
				<td class="status" data-label="Estado"><StatusBadge status={customer.status} /></td>
				<td class="date" data-label="Registro">
					<time datetime={customer.created_at}>{formatDate(customer.created_at)}</time>
				</td>
				<td class="actions">
					<button
						type="button"
						class="button-secondary"
						aria-label={`Ver detalle de ${customer.name}`}
						onclick={() => onSelect(customer)}
					>
						Ver detalle
					</button>
				</td>
			</tr>
		{/each}
	</tbody>
</table>

<style>
	.customers {
		width: 100%;
		border-collapse: collapse;
		font-size: 0.9375rem;
	}
	th,
	td {
		padding: 0.875rem 1rem;
		border-bottom: 1px solid var(--color-border);
		text-align: left;
		vertical-align: middle;
	}
	thead th {
		background: var(--color-surface-2);
		color: var(--color-muted);
		font-size: 0.75rem;
		font-weight: 600;
		letter-spacing: 0.04em;
		text-transform: uppercase;
	}
	tbody tr:last-child > * {
		border-bottom: 0;
	}
	tbody tr:hover {
		background: var(--color-surface-2);
	}
	.name {
		font-weight: 600;
	}
	.email {
		color: var(--color-muted);
		overflow-wrap: anywhere;
	}
	.date {
		white-space: nowrap;
		font-variant-numeric: tabular-nums;
	}
	.actions {
		text-align: right;
	}

	.email-inline {
		display: none;
	}

	@media (max-width: 1023px) and (min-width: 640px) {
		.email-heading,
		.email {
			display: none;
		}
		.email-inline {
			display: block;
			color: var(--color-muted);
			font-size: 0.875rem;
			font-weight: 400;
			overflow-wrap: anywhere;
		}
	}

	@media (max-width: 639px) {
		thead {
			display: none;
		}
		.customers,
		tbody {
			display: block;
		}
		tbody tr {
			display: grid;
			grid-template-columns: 1fr auto;
			gap: 0.25rem 0.75rem;
			padding: 1rem;
			border-bottom: 1px solid var(--color-border);
		}
		tbody tr:last-child {
			border-bottom: 0;
		}
		th,
		td {
			padding: 0;
			border: 0;
		}
		.name {
			grid-column: 1;
		}
		.status {
			grid-column: 2;
			grid-row: 1;
			justify-self: end;
		}
		.email,
		.date {
			grid-column: 1 / -1;
			font-size: 0.875rem;
		}
		.date {
			color: var(--color-muted);
		}
		.date::before {
			content: 'Registro: ';
		}
		.actions {
			grid-column: 1 / -1;
			margin-top: 0.5rem;
		}
		.actions button {
			width: 100%;
		}
	}
</style>
