<script lang="ts">
	import { CUSTOMER_STATUSES, STATUS_LABELS, type StatusFilter } from '#lib/customers/types.js';

	let {
		value = $bindable('ALL'),
		counts
	}: { value?: StatusFilter; counts: Record<StatusFilter, number> } = $props();

	const options: { value: StatusFilter; label: string }[] = [
		{ value: 'ALL', label: 'Todos' },
		...CUSTOMER_STATUSES.map((status) => ({ value: status, label: STATUS_LABELS[status].plural }))
	];
</script>

<fieldset class="filter">
	<legend class="visually-hidden">Filtrar por estado</legend>
	{#each options as option (option.value)}
		<label class="option">
			<input type="radio" name="status-filter" value={option.value} bind:group={value} />
			<span>{option.label}</span>
			<span class="count">{counts[option.value]}</span>
		</label>
	{/each}
</fieldset>

<style>
	.filter {
		display: flex;
		flex-wrap: wrap;
		gap: 0.25rem;
		margin: 0;
		padding: 0.25rem;
		border: 1px solid var(--color-border);
		border-radius: var(--radius);
		background: var(--color-surface-2);
	}
	.option {
		position: relative;
		display: inline-flex;
		flex: 1 1 auto;
		justify-content: center;
		align-items: center;
		gap: 0.4rem;
		min-height: 2.25rem;
		padding: 0 0.75rem;
		border-radius: calc(var(--radius) - 2px);
		color: var(--color-muted);
		font-size: 0.875rem;
		font-weight: 500;
		cursor: pointer;
		user-select: none;
	}
	.option:hover {
		color: var(--color-text);
	}
	.option input {
		position: absolute;
		opacity: 0;
		pointer-events: none;
	}
	.option:has(input:checked) {
		background: var(--color-surface);
		color: var(--color-text);
		box-shadow: var(--shadow-sm);
	}
	.option:has(input:focus-visible) {
		outline: 2px solid var(--color-focus);
		outline-offset: 1px;
	}
	@media (max-width: 639px) {
		.filter {
			display: grid;
			grid-template-columns: 1fr 1fr;
			width: 100%;
		}
	}
	.count {
		min-width: 1.5rem;
		padding: 0 0.35rem;
		border-radius: 999px;
		background: var(--color-surface-2);
		font-size: 0.75rem;
		font-variant-numeric: tabular-nums;
		text-align: center;
	}
</style>
