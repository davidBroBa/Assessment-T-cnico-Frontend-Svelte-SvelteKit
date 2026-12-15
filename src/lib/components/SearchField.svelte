<script lang="ts">
	let { value = $bindable('') }: { value?: string } = $props();
</script>

<div class="search">
	<label for="customer-search" class="visually-hidden">Buscar por nombre o email</label>
	<svg class="icon" viewBox="0 0 20 20" aria-hidden="true">
		<path
			fill="currentColor"
			d="M8.5 3a5.5 5.5 0 0 1 4.38 8.82l3.65 3.65a.75.75 0 1 1-1.06 1.06l-3.65-3.65A5.5 5.5 0 1 1 8.5 3Zm0 1.5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z"
		/>
	</svg>
	<input
		id="customer-search"
		type="search"
		placeholder="Buscar por nombre o email"
		autocomplete="off"
		spellcheck="false"
		bind:value
	/>
</div>

<style>
	.search {
		position: relative;
		flex: 1 1 16rem;
	}
	.icon {
		position: absolute;
		top: 50%;
		left: 0.75rem;
		width: 1.1rem;
		height: 1.1rem;
		color: var(--color-muted);
		transform: translateY(-50%);
		pointer-events: none;
	}
	input {
		width: 100%;
		min-height: 2.75rem;
		padding: 0 0.875rem 0 2.5rem;
		border: 1px solid var(--color-border);
		border-radius: var(--radius);
		background: var(--color-surface);
		color: var(--color-text);
		font: inherit;
	}
	input::placeholder {
		color: var(--color-muted);
	}
	input:focus-visible {
		outline: 2px solid var(--color-focus);
		outline-offset: 1px;
		border-color: transparent;
	}
</style>
