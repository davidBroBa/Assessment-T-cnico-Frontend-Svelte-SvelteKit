<script lang="ts">
	import { onMount } from 'svelte';
	import CustomerDetailDialog from './CustomerDetailDialog.svelte';
	import CustomerTable from './CustomerTable.svelte';
	import LoadingRows from './LoadingRows.svelte';
	import SearchField from './SearchField.svelte';
	import StateMessage from './StateMessage.svelte';
	import StatusFilter from './StatusFilter.svelte';
	import {
		CustomersResource,
		type CustomersLoader
	} from '#lib/customers/customers-resource.svelte.js';
	import { countByStatus, filterCustomers } from '#lib/customers/filter.js';
	import type { Customer, StatusFilter as StatusFilterValue } from '#lib/customers/types.js';

	let { loader }: { loader: CustomersLoader } = $props();

	const resource = new CustomersResource((signal) => loader(signal));

	let statusFilter = $state<StatusFilterValue>('ALL');
	let query = $state('');
	let selectedCustomer = $state<Customer | null>(null);

	const allCustomers = $derived(
		resource.state.status === 'success' ? resource.state.customers : []
	);
	const counts = $derived(countByStatus(allCustomers));
	const visibleCustomers = $derived(filterCustomers(allCustomers, { status: statusFilter, query }));
	const hasActiveFilters = $derived(statusFilter !== 'ALL' || query.trim() !== '');

	function selectCustomer(customer: Customer) {
		selectedCustomer = customer;
	}

	function clearFilters() {
		statusFilter = 'ALL';
		query = '';
	}

	onMount(() => {
		void resource.load();
		return () => resource.abort();
	});
</script>

<main class="dashboard">
	<header class="page-header">
		<div>
			<h1>Customer Dashboard</h1>
			<p class="subtitle">Consulta y filtra los clientes registrados en la plataforma.</p>
		</div>
		<button
			type="button"
			class="button-secondary"
			onclick={() => resource.load()}
			disabled={resource.state.status === 'loading'}
		>
			Actualizar
		</button>
	</header>

	<section class="toolbar" aria-label="Filtros">
		<SearchField bind:value={query} />
		<StatusFilter bind:value={statusFilter} {counts} />
	</section>

	<section
		class="card"
		aria-labelledby="results-heading"
		aria-busy={resource.state.status === 'loading'}
	>
		<h2 id="results-heading" class="visually-hidden">Resultados</h2>

		{#if resource.state.status === 'loading'}
			<LoadingRows />
		{:else if resource.state.status === 'error'}
			<StateMessage
				title="No se pudieron cargar los clientes"
				description={resource.state.message}
				tone="error"
			>
				{#snippet action()}
					<button type="button" class="button-primary" onclick={() => resource.load()}>
						Reintentar
					</button>
				{/snippet}
			</StateMessage>
		{:else if allCustomers.length === 0}
			<StateMessage
				title="Todavía no hay clientes"
				description="Cuando se registre el primer cliente aparecerá en esta lista."
			/>
		{:else if visibleCustomers.length === 0}
			<StateMessage
				title="Sin resultados"
				description="Ningún cliente coincide con la búsqueda o el filtro seleccionado."
			>
				{#snippet action()}
					<button type="button" class="button-secondary" onclick={clearFilters}>
						Limpiar filtros
					</button>
				{/snippet}
			</StateMessage>
		{:else}
			<CustomerTable customers={visibleCustomers} onSelect={selectCustomer} />
		{/if}
	</section>

	{#if resource.state.status === 'success' && visibleCustomers.length > 0}
		<p class="summary" aria-live="polite">
			Mostrando {visibleCustomers.length} de {allCustomers.length} clientes
			{#if hasActiveFilters}
				· <button type="button" class="link-button" onclick={clearFilters}>Limpiar filtros</button>
			{/if}
		</p>
	{/if}
</main>

<CustomerDetailDialog customer={selectedCustomer} onClose={() => (selectedCustomer = null)} />

<style>
	.dashboard {
		width: min(72rem, 100%);
		margin: 0 auto;
		padding: clamp(1rem, 4vw, 2.5rem);
	}
	.page-header {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		justify-content: space-between;
		gap: 1rem;
		margin-bottom: 1.5rem;
	}
	h1 {
		margin: 0;
		font-size: clamp(1.5rem, 3vw, 2rem);
		letter-spacing: -0.02em;
	}
	.subtitle {
		margin: 0.25rem 0 0;
		color: var(--color-muted);
	}
	.toolbar {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
		margin-bottom: 1rem;
	}
	.card {
		overflow: hidden;
		border: 1px solid var(--color-border);
		border-radius: calc(var(--radius) * 1.5);
		background: var(--color-surface);
		box-shadow: var(--shadow-sm);
	}
	.summary {
		margin: 0.75rem 0 0;
		color: var(--color-muted);
		font-size: 0.875rem;
	}
	@media (max-width: 639px) {
		.page-header button {
			width: 100%;
		}
	}
</style>
